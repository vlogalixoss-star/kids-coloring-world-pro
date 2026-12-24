import React, { useEffect, useRef, useState } from 'react';
import { Check, X } from 'lucide-react';
import { Language } from '../types/app';
import { UI_TEXT, t } from '../i18n/translations';

interface ColorWheelModalProps {
  initialColor: string;
  lang: Language;
  onSelect: (hex: string) => void;
  onClose: () => void;
}

function hslToHex(h: number, s: number, l: number): string {
  const sNorm = s / 100;
  const lNorm = l / 100;
  const a = sNorm * Math.min(lNorm, 1 - lNorm);
  const f = (n: number) => {
    const k = (n + h / 30) % 12;
    const color = lNorm - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
    return Math.round(255 * color)
      .toString(16)
      .padStart(2, '0');
  };
  return `#${f(0)}${f(8)}${f(4)}`.toUpperCase();
}

export const ColorWheelModal: React.FC<ColorWheelModalProps> = ({
  initialColor,
  lang,
  onSelect,
  onClose,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [hue, setHue] = useState(18);
  const [sat, setSat] = useState(90);
  const [light, setLight] = useState(55);
  const [previewHex, setPreviewHex] = useState(initialColor);
  const draggingRef = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const size = 240;
    const radius = size / 2;
    const img = ctx.createImageData(size, size);

    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const dx = x - radius;
        const dy = y - radius;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const idx = (y * size + x) * 4;
        if (dist <= radius) {
          const angle = ((Math.atan2(dy, dx) * 180) / Math.PI + 360) % 360;
          const s = (dist / radius) * 100;
          const hex = hslToHex(angle, s, light);
          img.data[idx] = parseInt(hex.slice(1, 3), 16);
          img.data[idx + 1] = parseInt(hex.slice(3, 5), 16);
          img.data[idx + 2] = parseInt(hex.slice(5, 7), 16);
          img.data[idx + 3] = 255;
        } else {
          img.data[idx + 3] = 0;
        }
      }
    }
    ctx.putImageData(img, 0, 0);
  }, [light]);

  useEffect(() => {
    setPreviewHex(hslToHex(hue, sat, light));
  }, [hue, sat, light]);

  const pickAtEvent = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * 240;
    const y = ((clientY - rect.top) / rect.height) * 240;
    const dx = x - 120;
    const dy = y - 120;
    const dist = Math.min(120, Math.sqrt(dx * dx + dy * dy));
    const angle = ((Math.atan2(dy, dx) * 180) / Math.PI + 360) % 360;
    setHue(Math.round(angle));
    setSat(Math.round((dist / 120) * 100));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4">
      <div className="w-full max-w-sm rounded-3xl bg-white p-6 shadow-xl border border-slate-200">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-slate-900">
            {t(UI_TEXT.studio.actions.colorWheel, lang)}
          </h3>
          <button
            onClick={onClose}
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100"
            aria-label={t(UI_TEXT.studio.cancel, lang)}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex flex-col items-center gap-4">
          <div className="relative w-60 h-60">
            <canvas
              ref={canvasRef}
              width={240}
              height={240}
              onPointerDown={(e) => {
                draggingRef.current = true;
                pickAtEvent(e.clientX, e.clientY);
              }}
              onPointerMove={(e) => {
                if (draggingRef.current) pickAtEvent(e.clientX, e.clientY);
              }}
              onPointerUp={() => {
                draggingRef.current = false;
              }}
              onPointerLeave={() => {
                draggingRef.current = false;
              }}
              className="w-60 h-60 rounded-full cursor-crosshair touch-none shadow-inner"
            />
          </div>

          <div className="w-full">
            <div className="flex items-center justify-between text-xs font-medium text-slate-600 mb-1">
              <span>{lang === 'ar' ? 'الإضاءة' : lang === 'fr' ? 'Luminosité' : 'Brightness'}</span>
              <span className="tabular-nums">{light}%</span>
            </div>
            <input
              type="range"
              min={15}
              max={85}
              value={light}
              onChange={(e) => setLight(Number(e.target.value))}
              className="w-full accent-orange-500 cursor-pointer h-3"
            />
          </div>

          <div className="w-full flex items-center justify-between gap-3 pt-2">
            <div className="flex items-center gap-3">
              <div
                className="w-12 h-12 rounded-2xl border border-slate-300 shadow-sm shrink-0"
                style={{ backgroundColor: previewHex }}
              />
              <div>
                <div className="text-xs text-slate-500">Hex</div>
                <div className="font-mono text-sm font-semibold text-slate-800">{previewHex}</div>
              </div>
            </div>
            <button
              onClick={() => {
                onSelect(previewHex);
                onClose();
              }}
              className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#FF6B4A] hover:bg-[#f25836] text-white font-semibold text-sm flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
            >
              <Check className="w-4 h-4" />
              <span>{lang === 'ar' ? 'اختيار' : lang === 'fr' ? 'Choisir' : 'Apply'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
