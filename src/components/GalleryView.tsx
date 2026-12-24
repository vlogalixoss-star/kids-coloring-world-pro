import React, { useEffect, useMemo, useState } from 'react';
import { Brush, Download, Eye, Image as ImageIcon, Share2, Trash2 } from 'lucide-react';
import { CATEGORY_LABELS, UI_TEXT, t } from '../i18n/translations';
import { CategoryId, Language, SavedArtwork } from '../types/app';
import { deleteGalleryArtwork, listGalleryArtworks } from '../utils/storage';

interface GalleryViewProps {
  lang: Language;
  onReopenArtwork: (artwork: SavedArtwork) => void;
}

export const GalleryView: React.FC<GalleryViewProps> = ({ lang, onReopenArtwork }) => {
  const [artworks, setArtworks] = useState<SavedArtwork[]>([]);
  const [loading, setLoading] = useState(true);
  const [categoryFilter, setCategoryFilter] = useState<'all' | CategoryId | 'freedraw'>('all');
  const [sortOrder, setSortOrder] = useState<'newest' | 'oldest'>('newest');
  const [showingOriginalIds, setShowingOriginalIds] = useState<Record<string, boolean>>({});

  useEffect(() => {
    let active = true;
    listGalleryArtworks().then((items) => {
      if (active) {
        setArtworks(items);
        setLoading(false);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const filtered = useMemo(() => {
    return artworks
      .filter((a) => (categoryFilter === 'all' ? true : a.category === categoryFilter))
      .sort((a, b) => (sortOrder === 'newest' ? b.updatedAt - a.updatedAt : a.updatedAt - b.updatedAt));
  }, [artworks, categoryFilter, sortOrder]);

  const handleDelete = async (id: string) => {
    await deleteGalleryArtwork(id);
    setArtworks((prev) => prev.filter((a) => a.id !== id));
  };

  const handleDownload = (art: SavedArtwork) => {
    const a = document.createElement('a');
    a.href = art.compositeDataUrl;
    a.download = `${art.pageId}_${art.id}.png`;
    a.click();
  };

  const handleShare = async (art: SavedArtwork) => {
    try {
      const res = await fetch(art.compositeDataUrl);
      const blob = await res.blob();
      const file = new File([blob], `${art.pageId}.png`, { type: 'image/png' });
      if (navigator.share && navigator.canShare?.({ files: [file] })) {
        await navigator.share({
          title: t(art.title, lang),
          files: [file],
        });
        return;
      }
    } catch {
      // fallback
    }
    handleDownload(art);
  };

  const usedCategories = useMemo(() => {
    const set = new Set(artworks.map((a) => a.category));
    return Array.from(set);
  }, [artworks]);

  return (
    <div className="flex flex-col gap-6 pb-8">
      <div className="bg-white rounded-3xl border border-slate-200 p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900 mb-1">
            {t(UI_TEXT.gallery.title, lang)}
          </h1>
          <p className="text-sm text-slate-600">{t(UI_TEXT.gallery.subtitle, lang)}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value as 'all' | CategoryId | 'freedraw')}
            className="min-h-[44px] px-3.5 rounded-xl bg-slate-50 border border-slate-200 text-sm font-semibold text-slate-800"
          >
            <option value="all">{t(UI_TEXT.library.allCategories, lang)}</option>
            {usedCategories.map((cat) => (
              <option key={cat} value={cat}>
                {cat === 'freedraw' ? t(UI_TEXT.nav.freedraw, lang) : t(CATEGORY_LABELS[cat], lang)}
              </option>
            ))}
          </select>

          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value as 'newest' | 'oldest')}
            className="min-h-[44px] px-3.5 rounded-xl bg-slate-50 border border-slate-200 text-sm font-semibold text-slate-800"
          >
            <option value="newest">{t(UI_TEXT.gallery.newest, lang)}</option>
            <option value="oldest">{t(UI_TEXT.gallery.oldest, lang)}</option>
          </select>
        </div>
      </div>

      {loading ? (
        <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center text-slate-500">
          {lang === 'ar' ? 'جاري تحميل لوحاتك...' : lang === 'fr' ? 'Chargement...' : 'Loading your gallery...'}
        </div>
      ) : filtered.length === 0 ? (
        <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center flex flex-col items-center gap-3">
          <div className="w-16 h-16 rounded-2xl bg-orange-50 text-[#FF6B4A] flex items-center justify-center">
            <ImageIcon className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-bold text-slate-900">{t(UI_TEXT.gallery.emptyTitle, lang)}</h3>
          <p className="text-sm text-slate-600 max-w-md">{t(UI_TEXT.gallery.emptySub, lang)}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filtered.map((art) => {
            const showOriginal = !!showingOriginalIds[art.id];
            const dateStr = new Date(art.updatedAt).toLocaleDateString(
              lang === 'ar' ? 'ar-EG' : lang === 'fr' ? 'fr-FR' : 'en-US'
            );
            return (
              <article
                key={art.id}
                className="bg-white rounded-3xl border border-slate-200 p-4 flex flex-col gap-3"
              >
                <div className="aspect-square rounded-2xl bg-white border border-slate-100 overflow-hidden relative">
                  {showOriginal && art.originalSvg ? (
                    <img
                      src={`data:image/svg+xml;utf8,${encodeURIComponent(art.originalSvg)}`}
                      alt={t(art.title, lang)}
                      className="w-full h-full object-contain"
                    />
                  ) : (
                    <img
                      src={art.compositeDataUrl}
                      alt={t(art.title, lang)}
                      className="w-full h-full object-contain"
                    />
                  )}
                </div>

                <div>
                  <h3 className="text-base font-bold text-slate-900">{t(art.title, lang)}</h3>
                  <div className="text-xs text-slate-500 flex items-center gap-1.5 mt-0.5">
                    <span>
                      {art.category === 'freedraw'
                        ? t(UI_TEXT.nav.freedraw, lang)
                        : t(CATEGORY_LABELS[art.category], lang)}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{dateStr}</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mt-auto pt-1">
                  <button
                    onClick={() => onReopenArtwork(art)}
                    className="flex-1 min-h-[42px] px-3 py-2 rounded-xl bg-[#FF6B4A] hover:bg-[#ef5635] text-white text-xs font-bold flex items-center justify-center gap-1.5 whitespace-nowrap"
                  >
                    <Brush className="w-3.5 h-3.5" />
                    <span>{t(UI_TEXT.gallery.reopen, lang)}</span>
                  </button>

                  {art.originalSvg && (
                    <button
                      onClick={() =>
                        setShowingOriginalIds((prev) => ({ ...prev, [art.id]: !prev[art.id] }))
                      }
                      className={`min-h-[42px] min-w-[42px] px-2.5 rounded-xl flex items-center justify-center transition-colors ${
                        showOriginal
                          ? 'bg-amber-500 text-white'
                          : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                      }`}
                      title={
                        showOriginal
                          ? t(UI_TEXT.gallery.viewColored, lang)
                          : t(UI_TEXT.gallery.viewOriginal, lang)
                      }
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                  )}

                  <button
                    onClick={() => handleDownload(art)}
                    className="min-h-[42px] min-w-[42px] rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center"
                    title={t(UI_TEXT.studio.actions.exportPng, lang)}
                  >
                    <Download className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => handleShare(art)}
                    className="min-h-[42px] min-w-[42px] rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center"
                    title={t(UI_TEXT.studio.actions.share, lang)}
                  >
                    <Share2 className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => handleDelete(art.id)}
                    className="min-h-[42px] min-w-[42px] rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-600 flex items-center justify-center"
                    title={t(UI_TEXT.gallery.delete, lang)}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
