import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Brush,
  Download,
  Eraser,
  Eye,
  Hand,
  Hash,
  PaintBucket,
  Palette,
  Pencil,
  Redo2,
  RotateCcw,
  Save,
  Sparkles,
  Trash2,
  Undo2,
  Volume2,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { buildFullSvg } from '../data/coloringPages';
import { COLOR_PALETTES, NUMBER_MODE_PALETTE } from '../data/palettes';
import { CATEGORY_LABELS, UI_TEXT, t } from '../i18n/translations';
import {
  ColoringPage,
  Language,
  ParentalSettings,
  SavedArtwork,
  StudioMode,
  ToolType,
} from '../types/app';
import { playTone, speakWord } from '../utils/audio';
import { smartFloodFill } from '../utils/floodFill';
import { analyzeCompletion } from '../utils/completion';
import {
  deleteAutoDrafts,
  loadAutoDraftRecord,
  saveArtworkToGallery,
  saveAutoDraft,
} from '../utils/storage';
import { ColorWheelModal } from './ColorWheelModal';

interface ColoringStudioProps {
  page: ColoringPage | null; // null = Free Draw
  initialMode: StudioMode;
  existingArtwork?: SavedArtwork | null;
  settings: ParentalSettings;
  onBack: () => void;
  onSavedSuccess: (
    pageId: string,
    category: ColoringPage['category'] | 'freedraw',
    eligibleForStar: boolean
  ) => boolean;
  /** Called once when the picture becomes fully colored: locks the page
   *  and awards its single star if not earned yet. */
  onPageFullyCompleted?: (
    pageId: string,
    category: ColoringPage['category']
  ) => { starEarned: boolean };
  /** Opens the next unlocked, not-yet-completed picture.
   *  Returns false when no such picture is left. */
  onNextPicture?: () => boolean;
}

const CANVAS_SIZE = 800;
const MAX_HISTORY = 25;

export const ColoringStudio: React.FC<ColoringStudioProps> = ({
  page,
  initialMode,
  existingArtwork,
  settings,
  onBack,
  onSavedSuccess,
  onPageFullyCompleted,
  onNextPicture,
}) => {
  const lang: Language = settings.language;
  const isRtl = lang === 'ar';

  const colorCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const lineCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const lineMaskRef = useRef<Uint8Array | null>(null);

  const historyRef = useRef<ImageData[]>([]);
  const historyIdxRef = useRef<number>(-1);
  const isDrawingRef = useRef(false);
  const lastPtRef = useRef<{ x: number; y: number } | null>(null);
  const panStartRef = useRef<{ x: number; y: number; panX: number; panY: number } | null>(null);

  const [tool, setTool] = useState<ToolType>(page && initialMode === 'numbers' ? 'bucket' : page ? 'bucket' : 'brush');
  const [studioMode, setStudioMode] = useState<StudioMode>(page ? initialMode : 'freedraw');
  const [brushSize, setBrushSize] = useState<number>(18);
  const [activeColor, setActiveColor] = useState<string>('#FF3B30');
  const [gradientEndColor, setGradientEndColor] = useState<string>('#FFCC00');
  const [paletteTab, setPaletteTab] = useState<keyof typeof COLOR_PALETTES>('vibrant');
  const [showColorWheel, setShowColorWheel] = useState(false);
  const [showCompareOriginal, setShowCompareOriginal] = useState(false);
  const [showClearConfirm, setShowClearConfirm] = useState(false);
  const [zoom, setZoom] = useState<number>(1);
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [canUndo, setCanUndo] = useState(false);
  const [canRedo, setCanRedo] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const isSavingRef = useRef(false);
  const [selectedNumberIdx, setSelectedNumberIdx] = useState<number>(1);
  const [celebration, setCelebration] = useState<{
    sloganIdx: number;
    starEarned: boolean;
    hasNext: boolean | null;
  } | null>(null);
  const completionFiredRef = useRef(false);
  const draftTimerRef = useRef<number | null>(null);
  const draftDirtyRef = useRef(false);
  const interactedRef = useRef(false);
  const completionTimerRef = useRef<number | null>(null);

  const pageId = page ? page.id : existingArtwork?.pageId || 'freedraw';
  const titleObj = page
    ? page.name
    : existingArtwork?.title || UI_TEXT.studio.freeDrawTitle;
  const factObj = page
    ? page.fact
    : UI_TEXT.studio.freeDrawFact;

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2800);
  }, []);

  const pushHistory = useCallback(() => {
    const canvas = colorCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;
    const snap = ctx.getImageData(0, 0, CANVAS_SIZE, CANVAS_SIZE);
    const trimmed = historyRef.current.slice(0, historyIdxRef.current + 1);
    trimmed.push(snap);
    if (trimmed.length > MAX_HISTORY) {
      trimmed.shift();
    }
    historyRef.current = trimmed;
    historyIdxRef.current = trimmed.length - 1;
    setCanUndo(historyIdxRef.current > 0);
    setCanRedo(false);
  }, []);

  // Preserve the in-progress picture across leaving/closing the app:
  // debounced autosave while coloring, flushed immediately when the
  // app is hidden/closed or the studio unmounts. Drafts are encoded
  // as compressed WebP (PNG fallback) to keep storage small.
  const flushAutoSave = useCallback(() => {
    if (draftTimerRef.current !== null) {
      window.clearTimeout(draftTimerRef.current);
      draftTimerRef.current = null;
    }
    const canvas = colorCanvasRef.current;
    if (!canvas || !draftDirtyRef.current) return;
    draftDirtyRef.current = false;
    let dataUrl = canvas.toDataURL('image/webp', 0.92);
    if (!dataUrl.startsWith('data:image/webp')) {
      dataUrl = canvas.toDataURL('image/png');
    }
    void saveAutoDraft(pageId, dataUrl);
  }, [pageId]);

  const triggerAutoSave = useCallback(() => {
    if (completionFiredRef.current) return; // completed page stays locked
    draftDirtyRef.current = true;
    if (draftTimerRef.current !== null) {
      window.clearTimeout(draftTimerRef.current);
    }
    draftTimerRef.current = window.setTimeout(() => {
      draftTimerRef.current = null;
      flushAutoSave();
    }, 600);
  }, [flushAutoSave]);

  useEffect(() => {
    const onVisibility = () => {
      if (document.visibilityState === 'hidden') flushAutoSave();
    };
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('pagehide', flushAutoSave);
    window.addEventListener('beforeunload', flushAutoSave);
    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('pagehide', flushAutoSave);
      window.removeEventListener('beforeunload', flushAutoSave);
      flushAutoSave();
    };
  }, [flushAutoSave]);

  // Initialize Color Canvas + Rasterize Line Art Overlay
  useEffect(() => {
    let cancelled = false;
    const colorCanvas = colorCanvasRef.current;
    const lineCanvas = lineCanvasRef.current;
    if (!colorCanvas || !lineCanvas) return;

    const cCtx = colorCanvas.getContext('2d', { willReadFrequently: true });
    const lCtx = lineCanvas.getContext('2d', { willReadFrequently: true });
    if (!cCtx || !lCtx) return;

    // 1. Reset color layer to crisp white, then restore existing artwork or draft
    cCtx.fillStyle = '#FFFFFF';
    cCtx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);
    historyRef.current = [];
    historyIdxRef.current = -1;

    const loadInitialPixels = async () => {
      // Restore the newest state: the autosaved draft wins when it is
      // newer than the gallery artwork (child left mid-coloring).
      const draft = await loadAutoDraftRecord(pageId);
      const sourceUrl =
        draft && draft.updatedAt >= (existingArtwork?.updatedAt || 0)
          ? draft.coloredDataUrl
          : existingArtwork?.coloredDataUrl || draft?.coloredDataUrl;
      if (sourceUrl && !cancelled && !interactedRef.current) {
        await new Promise<void>((resolve) => {
          const img = new Image();
          img.onload = () => {
            if (!cancelled) {
              cCtx.drawImage(img, 0, 0, CANVAS_SIZE, CANVAS_SIZE);
            }
            resolve();
          };
          img.onerror = () => resolve();
          img.src = sourceUrl;
        });
      }
      if (!cancelled) {
        pushHistory();
      }
    };

    loadInitialPixels();

    // 2. Rasterize SVG line art on top layer with luminance-to-alpha transparency
    lCtx.clearRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);
    if (!page) {
      lineMaskRef.current = null;
      return;
    }

    const svgStr = buildFullSvg(page.svgInner, true);
    const svgBlob = new Blob([svgStr], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(svgBlob);
    const img = new Image();
    img.onload = () => {
      if (cancelled) {
        URL.revokeObjectURL(url);
        return;
      }
      const off = document.createElement('canvas');
      off.width = CANVAS_SIZE;
      off.height = CANVAS_SIZE;
      const oCtx = off.getContext('2d', { willReadFrequently: true });
      if (oCtx) {
        oCtx.drawImage(img, 0, 0, CANVAS_SIZE, CANVAS_SIZE);
        const imgData = oCtx.getImageData(0, 0, CANVAS_SIZE, CANVAS_SIZE);
        const d = imgData.data;
        const mask = new Uint8Array(CANVAS_SIZE * CANVAS_SIZE);

        for (let i = 0, p = 0; i < d.length; i += 4, p++) {
          const lum = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
          const alpha = Math.max(0, Math.min(255, Math.round((240 - lum) * 1.65)));
          d[i] = 17;
          d[i + 1] = 24;
          d[i + 2] = 39;
          d[i + 3] = alpha;
          mask[p] = alpha;
        }
        lCtx.putImageData(imgData, 0, 0);
        lineMaskRef.current = mask;
      }
      URL.revokeObjectURL(url);
    };
    img.onerror = () => URL.revokeObjectURL(url);
    img.src = url;

    return () => {
      cancelled = true;
    };
  }, [page, pageId, existingArtwork, pushHistory]);

  const handleUndo = () => {
    if (historyIdxRef.current <= 0) return;
    const canvas = colorCanvasRef.current;
    const ctx = canvas?.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;
    historyIdxRef.current -= 1;
    ctx.putImageData(historyRef.current[historyIdxRef.current], 0, 0);
    setCanUndo(historyIdxRef.current > 0);
    setCanRedo(historyIdxRef.current < historyRef.current.length - 1);
    playTone('pop', settings.soundEnabled);
    triggerAutoSave();
  };

  const handleRedo = () => {
    if (historyIdxRef.current >= historyRef.current.length - 1) return;
    const canvas = colorCanvasRef.current;
    const ctx = canvas?.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;
    historyIdxRef.current += 1;
    ctx.putImageData(historyRef.current[historyIdxRef.current], 0, 0);
    setCanUndo(historyIdxRef.current > 0);
    setCanRedo(historyIdxRef.current < historyRef.current.length - 1);
    playTone('pop', settings.soundEnabled);
    triggerAutoSave();
  };

  const handleClearCanvas = () => {
    const canvas = colorCanvasRef.current;
    const ctx = canvas?.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);
    pushHistory();
    triggerAutoSave();
    setShowClearConfirm(false);
    playTone('pop', settings.soundEnabled);
  };

  const getCanvasPoint = (clientX: number, clientY: number) => {
    const canvas = colorCanvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((clientX - rect.left) / rect.width) * CANVAS_SIZE,
      y: ((clientY - rect.top) / rect.height) * CANVAS_SIZE,
    };
  };

  const drawCrayonSegment = (
    ctx: CanvasRenderingContext2D,
    from: { x: number; y: number },
    to: { x: number; y: number },
    color: string,
    size: number
  ) => {
    const dist = Math.hypot(to.x - from.x, to.y - from.y);
    const steps = Math.max(1, Math.ceil(dist / 2));
    ctx.fillStyle = color;
    for (let s = 0; s <= steps; s++) {
      const cx = from.x + ((to.x - from.x) * s) / steps;
      const cy = from.y + ((to.y - from.y) * s) / steps;
      const grains = Math.max(10, Math.round(size * 1.4));
      for (let g = 0; g < grains; g++) {
        const angle = Math.random() * Math.PI * 2;
        const r = Math.sqrt(Math.random()) * (size * 0.55);
        const gx = cx + Math.cos(angle) * r;
        const gy = cy + Math.sin(angle) * r;
        const dotR = 1 + Math.random() * 1.8;
        ctx.globalAlpha = 0.32 + Math.random() * 0.45;
        ctx.beginPath();
        ctx.arc(gx, gy, dotR, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.globalAlpha = 1;
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    interactedRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);

    if (tool === 'pan') {
      panStartRef.current = { x: e.clientX, y: e.clientY, panX: pan.x, panY: pan.y };
      return;
    }

    const canvas = colorCanvasRef.current;
    const ctx = canvas?.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;
    const pt = getCanvasPoint(e.clientX, e.clientY);

    if (tool === 'bucket' || tool === 'gradient') {
      const imgData = ctx.getImageData(0, 0, CANVAS_SIZE, CANVAS_SIZE);
      const changed = smartFloodFill(
        imgData,
        lineMaskRef.current,
        pt.x,
        pt.y,
        activeColor,
        tool === 'gradient' ? gradientEndColor : undefined
      );
      if (changed) {
        ctx.putImageData(imgData, 0, 0);
        pushHistory();
        triggerAutoSave();
        playTone('fill', settings.soundEnabled);
        scheduleCompletionCheck();
      }
      return;
    }

    isDrawingRef.current = true;
    lastPtRef.current = pt;

    const strokeColor = tool === 'eraser' ? '#FFFFFF' : activeColor;
    if (tool === 'crayon') {
      drawCrayonSegment(ctx, pt, pt, strokeColor, brushSize);
    } else {
      ctx.fillStyle = strokeColor;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, brushSize / 2, 0, Math.PI * 2);
      ctx.fill();
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (tool === 'pan' && panStartRef.current) {
      const dx = e.clientX - panStartRef.current.x;
      const dy = e.clientY - panStartRef.current.y;
      setPan({ x: panStartRef.current.panX + dx, y: panStartRef.current.panY + dy });
      return;
    }

    if (!isDrawingRef.current || !lastPtRef.current) return;
    const canvas = colorCanvasRef.current;
    const ctx = canvas?.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    const pt = getCanvasPoint(e.clientX, e.clientY);
    const strokeColor = tool === 'eraser' ? '#FFFFFF' : activeColor;

    if (tool === 'crayon') {
      drawCrayonSegment(ctx, lastPtRef.current, pt, strokeColor, brushSize);
    } else {
      ctx.strokeStyle = strokeColor;
      ctx.lineWidth = brushSize;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(lastPtRef.current.x, lastPtRef.current.y);
      ctx.lineTo(pt.x, pt.y);
      ctx.stroke();
    }

    lastPtRef.current = pt;
    // Keep the draft fresh even during one long stroke.
    triggerAutoSave();
  };

  const handlePointerUp = () => {
    if (tool === 'pan') {
      panStartRef.current = null;
      return;
    }
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    lastPtRef.current = null;
    pushHistory();
    triggerAutoSave();
    scheduleCompletionCheck();
  };

  const buildCompositeDataUrl = (): string => {
    const out = document.createElement('canvas');
    out.width = CANVAS_SIZE;
    out.height = CANVAS_SIZE;
    const ctx = out.getContext('2d');
    if (!ctx) return '';
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);
    if (colorCanvasRef.current) ctx.drawImage(colorCanvasRef.current, 0, 0);
    if (lineCanvasRef.current && page) ctx.drawImage(lineCanvasRef.current, 0, 0);
    return out.toDataURL('image/png', 1.0);
  };

  // Anti-farm: a star needs real coloring on the canvas, not a blank save.
  // Sample the canvas and require a minimum share of non-white pixels.
  const hasEnoughColoring = (): boolean => {
    const canvas = colorCanvasRef.current;
    if (!canvas) return false;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return false;
    const step = 16;
    const data = ctx.getImageData(0, 0, CANVAS_SIZE, CANVAS_SIZE).data;
    let sampled = 0;
    let colored = 0;
    for (let y = 0; y < CANVAS_SIZE; y += step) {
      for (let x = 0; x < CANVAS_SIZE; x += step) {
        const i = (y * CANVAS_SIZE + x) * 4;
        sampled++;
        if (data[i] < 245 || data[i + 1] < 245 || data[i + 2] < 245) colored++;
      }
    }
    return sampled > 0 && colored / sampled >= 0.005;
  };

  const persistArtworkToGallery = async (): Promise<SavedArtwork | null> => {
    if (!colorCanvasRef.current) return null;
    const artwork: SavedArtwork = {
      id: existingArtwork?.id || `art_${pageId}_${Date.now()}`,
      pageId,
      title: titleObj,
      category: page ? page.category : 'freedraw',
      coloredDataUrl: colorCanvasRef.current.toDataURL('image/png'),
      compositeDataUrl: buildCompositeDataUrl(),
      originalSvg: page ? buildFullSvg(page.svgInner, true) : undefined,
      createdAt: existingArtwork?.createdAt || Date.now(),
      updatedAt: Date.now(),
      mode: studioMode,
    };
    // One gallery entry per page: re-saving updates the existing
    // entry (same id) instead of adding a duplicate.
    return saveArtworkToGallery(artwork);
  };

  // Fully colored? Measure the real painted pixels against the line art
  // (see utils/completion.ts). Checked after each fill/stroke, debounced,
  // and fired at most once per studio session. Free draw never locks.
  const scheduleCompletionCheck = () => {
    if (!page || completionFiredRef.current) return;
    if (completionTimerRef.current !== null) {
      window.clearTimeout(completionTimerRef.current);
    }
    completionTimerRef.current = window.setTimeout(() => {
      completionTimerRef.current = null;
      if (completionFiredRef.current || !page) return;
      const canvas = colorCanvasRef.current;
      const ctx = canvas?.getContext('2d', { willReadFrequently: true });
      if (!canvas || !ctx || !lineMaskRef.current) return;
      const data = ctx.getImageData(0, 0, CANVAS_SIZE, CANVAS_SIZE).data;
      const analysis = analyzeCompletion(data, lineMaskRef.current, CANVAS_SIZE);
      if (!analysis.complete) return;
      completionFiredRef.current = true;
      void (async () => {
        try {
          await persistArtworkToGallery();
          // Final picture lives in the gallery now; the draft is
          // cleared so the locked page can never be restored into
          // editing, and a parent reset starts from a blank page.
          draftDirtyRef.current = false;
          await deleteAutoDrafts([pageId]);
        } catch {
          // Gallery save failure must not block the celebration/lock.
        }
        const result = onPageFullyCompleted?.(pageId, page.category);
        playTone('success', settings.soundEnabled);
        const sloganIdx = Math.floor(Math.random() * UI_TEXT.completion.slogans.length);
        speakWord(t(UI_TEXT.completion.slogans[sloganIdx], lang), lang, settings.voiceEnabled);
        setCelebration({
          sloganIdx,
          starEarned: result?.starEarned ?? false,
          hasNext: null,
        });
      })();
    }, 450);
  };

  const handleSaveToGallery = async () => {
    // Guard against save-button spam: one save at a time.
    if (!colorCanvasRef.current || isSavingRef.current) return;
    isSavingRef.current = true;
    setIsSaving(true);
    try {
    const artwork = await persistArtworkToGallery();
    if (!artwork) return;
    playTone('success', settings.soundEnabled);
    const starEarned = onSavedSuccess(pageId, artwork.category, hasEnoughColoring());
    showToast(
      t(starEarned ? UI_TEXT.studio.savedToast : UI_TEXT.studio.savedToastNoStar, lang)
    );
    } finally {
      isSavingRef.current = false;
      setIsSaving(false);
    }
  };

  const handleExportPng = () => {
    const url = buildCompositeDataUrl();
    if (!url) return;
    const a = document.createElement('a');
    a.href = url;
    a.download = `${pageId}_coloring_world.png`;
    a.click();
    playTone('pop', settings.soundEnabled);
  };


  const currentColors = useMemo(() => COLOR_PALETTES[paletteTab], [paletteTab]);

  return (
    <div className="flex flex-col gap-4 pb-6">
      {/* Toast banner */}
      {toast && (
        <div className="fixed top-16 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-2xl bg-emerald-600 text-white font-semibold text-sm shadow-xl flex items-center gap-2">
          <Sparkles className="w-4 h-4 shrink-0" />
          <span>{toast}</span>
        </div>
      )}

      {/* Top Studio Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white rounded-2xl p-3 border border-slate-200 shadow-sm">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="min-h-[44px] px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-sm flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
          >
            {isRtl ? <ArrowRight className="w-4 h-4" /> : <ArrowLeft className="w-4 h-4" />}
            <span>{t(UI_TEXT.studio.back, lang)}</span>
          </button>

          <div>
            <h2 className="text-lg font-bold text-slate-900 leading-tight">{t(titleObj, lang)}</h2>
            <div className="text-xs text-slate-500 flex items-center gap-1.5">
              <span>{page ? t(CATEGORY_LABELS[page.category], lang) : t(UI_TEXT.nav.freedraw, lang)}</span>
              <span aria-hidden="true">·</span>
              <span>{t(UI_TEXT.studio.autoSaved, lang)}</span>
            </div>
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex flex-wrap items-center gap-2">
          {page && (
            <button
              onClick={() => {
                const next = studioMode === 'numbers' ? 'normal' : 'numbers';
                setStudioMode(next);
                if (next === 'numbers') {
                  const found = NUMBER_MODE_PALETTE.find((n) => n.number === selectedNumberIdx);
                  if (found) setActiveColor(found.hex);
                  setTool('bucket');
                }
                playTone('pop', settings.soundEnabled);
              }}
              className={`min-h-[44px] px-3.5 py-2 rounded-xl text-sm font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 ${
                studioMode === 'numbers'
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              <Hash className="w-4 h-4" />
              <span>{t(UI_TEXT.studio.actions.numbersMode, lang)}</span>
            </button>
          )}

          {page && (
            <button
              onClick={() => setShowCompareOriginal((v) => !v)}
              className={`min-h-[44px] px-3.5 py-2 rounded-xl text-sm font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 ${
                showCompareOriginal
                  ? 'bg-amber-500 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              <Eye className="w-4 h-4" />
              <span>{t(UI_TEXT.studio.actions.compare, lang)}</span>
            </button>
          )}

          <button
            onClick={handleExportPng}
            className="min-h-[44px] px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
          >
            <Download className="w-4 h-4" />
            <span className="hidden sm:inline">{t(UI_TEXT.studio.actions.exportPng, lang)}</span>
          </button>


          <button
            onClick={handleSaveToGallery}
            disabled={isSaving}
            className="min-h-[44px] px-4 py-2 rounded-xl bg-[#FF6B4A] hover:bg-[#ef5635] disabled:opacity-50 text-white text-sm font-bold flex items-center gap-2 shadow-sm transition-colors whitespace-nowrap shrink-0"
          >
            <Save className="w-4 h-4" />
            <span>{t(UI_TEXT.studio.actions.save, lang)}</span>
          </button>
        </div>
      </div>

      {/* Trilingual Educational Fact + Pronunciation Strip */}
      <div className="bg-white rounded-2xl p-3.5 border border-slate-200 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="text-sm text-slate-700 leading-relaxed">
          <span className="font-bold text-slate-900">{t(titleObj, lang)}: </span>
          {t(factObj, lang)}
        </div>
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {(['ar', 'fr', 'en'] as Language[]).map((lCode) => (
            <button
              key={lCode}
              onClick={() => speakWord(titleObj[lCode], lCode, settings.voiceEnabled)}
              className="min-h-[44px] px-3 py-1.5 rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500 text-white text-xs font-bold shadow-md shadow-fuchsia-200 flex items-center gap-1.5 whitespace-nowrap active:scale-95 transition-transform"
            >
              <Volume2 className="w-4 h-4 shrink-0" strokeWidth={2.5} />
              <span>{lCode.toUpperCase()}: {titleObj[lCode]}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Main Studio Workspace: Tools + Canvas + Color Palette */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        {/* Left/Top Tool Deck */}
        <div className="lg:col-span-3 bg-white rounded-2xl p-4 border border-slate-200 flex flex-col gap-4">
          {/* Drawing Tools Grid */}
          <div className="grid grid-cols-3 lg:grid-cols-2 gap-2">
            {(
              [
                { id: 'bucket', icon: PaintBucket, label: UI_TEXT.studio.tools.bucket },
                { id: 'brush', icon: Brush, label: UI_TEXT.studio.tools.brush },
                { id: 'crayon', icon: Pencil, label: UI_TEXT.studio.tools.crayon },
                { id: 'gradient', icon: Sparkles, label: UI_TEXT.studio.tools.gradient },
                { id: 'eraser', icon: Eraser, label: UI_TEXT.studio.tools.eraser },
                { id: 'pan', icon: Hand, label: UI_TEXT.studio.tools.pan },
              ] as const
            ).map((item) => {
              const Icon = item.icon;
              const active = tool === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setTool(item.id);
                    playTone('pop', settings.soundEnabled);
                  }}
                  className={`min-h-[48px] px-2.5 py-2 rounded-xl flex flex-col items-center justify-center gap-1 text-xs font-semibold transition-all ${
                    active
                      ? 'bg-[#FF6B4A] text-white shadow-sm'
                      : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="truncate max-w-full">{t(item.label, lang)}</span>
                </button>
              );
            })}
          </div>

          {/* Brush / Crayon / Eraser Size */}
          {(tool === 'brush' || tool === 'crayon' || tool === 'eraser') && (
            <div className="pt-1 border-t border-slate-100">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-700 mb-2">
                <span>{t(UI_TEXT.studio.size, lang)}</span>
                <span className="tabular-nums">{brushSize}px</span>
              </div>
              <div className="flex items-center gap-2 mb-2">
                {[8, 16, 26, 40].map((sz) => (
                  <button
                    key={sz}
                    onClick={() => setBrushSize(sz)}
                    className={`flex-1 min-h-[40px] rounded-xl flex items-center justify-center border ${
                      brushSize === sz ? 'border-[#FF6B4A] bg-orange-50' : 'border-slate-200 bg-white'
                    }`}
                    aria-label={`${sz}px`}
                  >
                    <span
                      className="rounded-full bg-slate-800 block"
                      style={{ width: Math.max(6, sz * 0.45), height: Math.max(6, sz * 0.45) }}
                    />
                  </button>
                ))}
              </div>
              <input
                type="range"
                min={4}
                max={48}
                value={brushSize}
                onChange={(e) => setBrushSize(Number(e.target.value))}
                className="w-full accent-[#FF6B4A] cursor-pointer"
              />
            </div>
          )}

          {/* Gradient Secondary Color Selector */}
          {tool === 'gradient' && (
            <div className="pt-2 border-t border-slate-100 flex flex-col gap-2">
              <div className="text-xs font-semibold text-slate-700">
                {t(UI_TEXT.studio.tools.gradient, lang)}
              </div>
              <div className="flex items-center gap-2">
                <div className="flex-1 flex items-center gap-2 p-2 rounded-xl bg-slate-50 border border-slate-200">
                  <span className="text-xs text-slate-500">{t(UI_TEXT.studio.gradientFrom, lang)}</span>
                  <input
                    type="color"
                    value={activeColor}
                    onChange={(e) => setActiveColor(e.target.value)}
                    className="w-7 h-7 rounded cursor-pointer border-0 bg-transparent"
                  />
                </div>
                <div className="flex-1 flex items-center gap-2 p-2 rounded-xl bg-slate-50 border border-slate-200">
                  <span className="text-xs text-slate-500">{t(UI_TEXT.studio.gradientTo, lang)}</span>
                  <input
                    type="color"
                    value={gradientEndColor}
                    onChange={(e) => setGradientEndColor(e.target.value)}
                    className="w-7 h-7 rounded cursor-pointer border-0 bg-transparent"
                  />
                </div>
              </div>
              <div
                className="h-4 w-full rounded-lg border border-slate-200"
                style={{ background: `linear-gradient(to bottom, ${activeColor}, ${gradientEndColor})` }}
              />
            </div>
          )}

          {/* History & Zoom Controls */}
          <div className="pt-2 border-t border-slate-100 grid grid-cols-3 gap-2">
            <button
              onClick={handleUndo}
              disabled={!canUndo}
              className="min-h-[44px] rounded-xl bg-slate-100 hover:bg-slate-200 disabled:opacity-40 text-slate-700 flex items-center justify-center gap-1 text-xs font-semibold"
              title={t(UI_TEXT.studio.actions.undo, lang)}
            >
              <Undo2 className="w-4 h-4" />
            </button>
            <button
              onClick={handleRedo}
              disabled={!canRedo}
              className="min-h-[44px] rounded-xl bg-slate-100 hover:bg-slate-200 disabled:opacity-40 text-slate-700 flex items-center justify-center gap-1 text-xs font-semibold"
              title={t(UI_TEXT.studio.actions.redo, lang)}
            >
              <Redo2 className="w-4 h-4" />
            </button>
            <button
              onClick={() => setShowClearConfirm(true)}
              className="min-h-[44px] rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 flex items-center justify-center gap-1 text-xs font-semibold"
              title={t(UI_TEXT.studio.actions.clear, lang)}
            >
              <Trash2 className="w-4 h-4" />
            </button>

            <button
              onClick={() => setZoom((z) => Math.min(3, +(z + 0.35).toFixed(2)))}
              className="min-h-[44px] rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center"
              title={t(UI_TEXT.studio.actions.zoomIn, lang)}
            >
              <ZoomIn className="w-4 h-4" />
            </button>
            <button
              onClick={() => setZoom((z) => Math.max(1, +(z - 0.35).toFixed(2)))}
              className="min-h-[44px] rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center"
              title={t(UI_TEXT.studio.actions.zoomOut, lang)}
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <button
              onClick={() => {
                setZoom(1);
                setPan({ x: 0, y: 0 });
              }}
              className="min-h-[44px] rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center"
              title={t(UI_TEXT.studio.actions.resetView, lang)}
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Center Interactive Coloring Canvas Stage */}
        <div className="lg:col-span-6 flex flex-col items-center gap-3">
          {/* Color by Numbers Banner */}
          {studioMode === 'numbers' && page && (
            <div className="w-full bg-white rounded-2xl p-3 border border-indigo-200 shadow-sm">
              <div className="text-xs font-semibold text-indigo-900 mb-2">
                {t(UI_TEXT.studio.numbersGuide, lang)}
              </div>
              <div className="grid grid-cols-4 sm:grid-cols-8 gap-1.5">
                {NUMBER_MODE_PALETTE.map((item) => {
                  const isSelected = selectedNumberIdx === item.number && activeColor.toUpperCase() === item.hex;
                  return (
                    <button
                      key={item.number}
                      onClick={() => {
                        setSelectedNumberIdx(item.number);
                        setActiveColor(item.hex);
                        setTool('bucket');
                        playTone('pop', settings.soundEnabled);
                      }}
                      className={`min-h-[44px] rounded-xl flex items-center justify-center gap-1 font-bold text-sm border-2 transition-transform ${
                        isSelected ? 'scale-105 border-slate-900 shadow-md' : 'border-transparent opacity-90'
                      }`}
                      style={{
                        backgroundColor: item.hex,
                        color: item.number === 2 ? '#111827' : '#FFFFFF',
                      }}
                      title={t(item.label, lang)}
                    >
                      <span>{item.number}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* 3-Layer Canvas Container */}
          <div className="w-full max-w-[600px] aspect-square bg-white rounded-3xl border-2 border-slate-200 shadow-md overflow-hidden relative flex items-center justify-center">
            <div
              className="relative w-full h-full transition-transform duration-100 ease-out"
              style={{
                transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
                transformOrigin: 'center center',
              }}
            >
              {/* Layer 2: Color Drawing Canvas */}
              <canvas
                ref={colorCanvasRef}
                width={CANVAS_SIZE}
                height={CANVAS_SIZE}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                className={`w-full h-full coloring-canvas block ${
                  tool === 'pan' ? 'cursor-grab active:cursor-grabbing' : 'cursor-crosshair'
                }`}
              />

              {/* Layer 3: Crisp Black Line-Art Overlay (pointer-events-none so clicks hit color canvas) */}
              {page && (
                <canvas
                  ref={lineCanvasRef}
                  width={CANVAS_SIZE}
                  height={CANVAS_SIZE}
                  className="absolute inset-0 w-full h-full pointer-events-none"
                />
              )}

              {/* Compare Original Overlay */}
              {showCompareOriginal && page && (
                <div className="absolute inset-0 bg-white pointer-events-none flex items-center justify-center">
                  <svg viewBox="0 0 400 400" className="w-full h-full">
                    <rect width="400" height="400" fill="#FFFFFF" />
                    <g dangerouslySetInnerHTML={{ __html: page.svgInner }} />
                  </svg>
                </div>
              )}

              {/* Color by Numbers Overlay */}
              {studioMode === 'numbers' && page && !showCompareOriginal && (
                <svg
                  viewBox="0 0 400 400"
                  className="absolute inset-0 w-full h-full pointer-events-none"
                >
                  {page.numberHints.map((hint, idx) => (
                    <g key={idx}>
                      <circle
                        cx={hint.x}
                        cy={hint.y}
                        r="13"
                        fill="#FFFFFF"
                        fillOpacity="0.92"
                        stroke="#111827"
                        strokeWidth="2"
                      />
                      <text
                        x={hint.x}
                        y={hint.y + 5}
                        textAnchor="middle"
                        fontSize="14"
                        fontWeight="800"
                        fill="#111827"
                      >
                        {hint.colorIndex}
                      </text>
                    </g>
                  ))}
                </svg>
              )}
            </div>
          </div>
        </div>

        {/* Right/Bottom 108+ Color Palette & Custom Color Wheel */}
        <div className="lg:col-span-3 bg-white rounded-2xl p-4 border border-slate-200 flex flex-col gap-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div
                className="w-10 h-10 rounded-xl border-2 border-slate-900 shadow-sm shrink-0"
                style={{ backgroundColor: activeColor }}
              />
              <div>
                <div className="text-xs font-semibold text-slate-900">
                  {lang === 'ar' ? 'اللون المختار' : lang === 'fr' ? 'Couleur active' : 'Active Color'}
                </div>
                <div className="text-[11px] font-mono text-slate-500">{activeColor.toUpperCase()}</div>
              </div>
            </div>

            <button
              onClick={() => setShowColorWheel(true)}
              className="min-h-[44px] px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0"
            >
              <Palette className="w-4 h-4 text-[#FF6B4A]" />
              <span>{t(UI_TEXT.studio.actions.colorWheel, lang)}</span>
            </button>
          </div>

          {/* Palette Category Segmented Tabs */}
          <div className="grid grid-cols-4 gap-1 p-1 bg-slate-100 rounded-xl">
            {(['vibrant', 'pastel', 'dark', 'nature'] as const).map((tabKey) => (
              <button
                key={tabKey}
                onClick={() => setPaletteTab(tabKey)}
                className={`py-2 px-1 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap truncate ${
                  paletteTab === tabKey
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {t(UI_TEXT.studio.paletteTabs[tabKey], lang)}
              </button>
            ))}
          </div>

          {/* Color Swatches Grid */}
          <div className="grid grid-cols-8 lg:grid-cols-4 gap-2">
            {currentColors.map((hex) => {
              const selected = activeColor.toUpperCase() === hex.toUpperCase() && tool !== 'eraser';
              return (
                <button
                  key={hex}
                  onClick={() => {
                    setActiveColor(hex);
                    if (tool === 'eraser' || tool === 'pan') setTool('brush');
                    playTone('pop', settings.soundEnabled);
                  }}
                  className={`aspect-square min-h-[36px] rounded-xl transition-transform ${
                    selected
                      ? 'ring-3 ring-slate-900 ring-offset-2 scale-105'
                      : 'border border-slate-200 hover:scale-105'
                  }`}
                  style={{ backgroundColor: hex }}
                  aria-label={hex}
                />
              );
            })}
          </div>
        </div>
      </div>

      {/* Color Wheel Modal */}
      {showColorWheel && (
        <ColorWheelModal
          initialColor={activeColor}
          lang={lang}
          onSelect={(hex) => {
            setActiveColor(hex);
            if (tool === 'eraser' || tool === 'pan') setTool('brush');
          }}
          onClose={() => setShowColorWheel(false)}
        />
      )}

      {/* Completion celebration: slogan, confetti, next picture */}
      {celebration && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4 overflow-hidden">
          <style>{`@keyframes kcw-confetti-fall { 0% { transform: translateY(-10vh) rotate(0deg); opacity: 1; } 100% { transform: translateY(105vh) rotate(720deg); opacity: 0.7; } } @keyframes kcw-pop-in { 0% { transform: scale(0.7); opacity: 0; } 60% { transform: scale(1.06); opacity: 1; } 100% { transform: scale(1); opacity: 1; } }`}</style>
          {Array.from({ length: 40 }).map((_, i) => (
            <span
              key={i}
              aria-hidden="true"
              className="absolute top-0 pointer-events-none"
              style={{
                left: `${(i * 37) % 100}%`,
                width: 8 + ((i * 13) % 8),
                height: 12 + ((i * 7) % 10),
                borderRadius: i % 3 === 0 ? '50%' : 2,
                backgroundColor: ['#FF6B4A', '#FFCC00', '#34C759', '#0A84FF', '#BF5AF2', '#FF375F'][i % 6],
                animation: `kcw-confetti-fall ${2.6 + ((i * 11) % 20) / 10}s linear ${(i % 10) / 6}s infinite`,
              }}
            />
          ))}
          <div
            className="relative w-full max-w-md rounded-3xl bg-white p-6 shadow-xl border border-slate-200 text-center"
            style={{ animation: 'kcw-pop-in 0.45s ease-out' }}
          >
            <div className="text-6xl mb-3" aria-hidden="true">🏆</div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-2">
              {t(UI_TEXT.completion.slogans[celebration.sloganIdx], lang)}
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed mb-3">
              {t(UI_TEXT.completion.subtitle, lang)}
            </p>
            {celebration.starEarned && (
              <p className="text-base font-extrabold text-amber-600 mb-4">
                {t(UI_TEXT.completion.starEarned, lang)}
              </p>
            )}
            {celebration.hasNext === false && (
              <p className="text-sm font-bold text-indigo-700 mb-4">
                {t(UI_TEXT.completion.noNextPicture, lang)}
              </p>
            )}
            <div className="flex flex-col gap-2">
              {celebration.hasNext !== false && (
                <button
                  onClick={() => {
                    const opened = onNextPicture?.() ?? false;
                    if (!opened) {
                      setCelebration((c) => (c ? { ...c, hasNext: false } : c));
                    }
                  }}
                  className="w-full min-h-[52px] px-4 py-3 rounded-2xl bg-[#FF6B4A] hover:bg-[#ef5635] text-white text-base font-extrabold shadow-sm transition-colors"
                >
                  {t(UI_TEXT.completion.nextPicture, lang)}
                </button>
              )}
              <button
                onClick={onBack}
                className="w-full min-h-[48px] px-4 py-2 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-sm font-bold transition-colors"
              >
                {t(UI_TEXT.completion.backToLibrary, lang)}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Clear Confirmation Modal */}
      {showClearConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4">
          <div className="w-full max-w-sm rounded-3xl bg-white p-6 shadow-xl border border-slate-200">
            <h3 className="text-lg font-bold text-slate-900 mb-2">
              {t(UI_TEXT.studio.actions.clear, lang)}
            </h3>
            <p className="text-sm text-slate-600 mb-5">{t(UI_TEXT.studio.clearConfirm, lang)}</p>
            <div className="flex items-center justify-end gap-3">
              <button
                onClick={() => setShowClearConfirm(false)}
                className="min-h-[44px] px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-sm font-semibold"
              >
                {t(UI_TEXT.studio.cancel, lang)}
              </button>
              <button
                onClick={handleClearCanvas}
                className="min-h-[44px] px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-sm font-semibold"
              >
                {t(UI_TEXT.studio.confirmYes, lang)}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
