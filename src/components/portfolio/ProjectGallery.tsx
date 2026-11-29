import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { ProjectScreenshot } from '../../data/projects';
import { Reveal } from '../ui/Reveal';

interface ProjectGalleryProps {
  screenshots: ProjectScreenshot[];
  projectTitle: string;
  cardSurface?: 'white' | 'alt';
}

export const ProjectGallery: React.FC<ProjectGalleryProps> = ({
  screenshots,
  projectTitle,
  cardSurface = 'alt',
}) => {
  const [activeFilter, setActiveFilter] = useState<string>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const availableGroups = useMemo(() => {
    const groups: string[] = [];
    for (const item of screenshots) {
      if (!groups.includes(item.group)) {
        groups.push(item.group);
      }
    }
    return groups;
  }, [screenshots]);

  const filteredScreenshots = useMemo(() => {
    if (activeFilter === 'All') return screenshots;
    return screenshots.filter((item) => item.group === activeFilter);
  }, [screenshots, activeFilter]);

  const activeItem =
    lightboxIndex !== null && filteredScreenshots[lightboxIndex]
      ? filteredScreenshots[lightboxIndex]
      : null;

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || filteredScreenshots.length === 0) return null;
      return (prev - 1 + filteredScreenshots.length) % filteredScreenshots.length;
    });
  }, [filteredScreenshots.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || filteredScreenshots.length === 0) return null;
      return (prev + 1) % filteredScreenshots.length;
    });
  }, [filteredScreenshots.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      else if (e.key === 'ArrowLeft') showPrev();
      else if (e.key === 'ArrowRight') showNext();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  const handleFilterChange = (next: string) => {
    setActiveFilter(next);
    setLightboxIndex(null);
  };

  const cardBgClass = cardSurface === 'white' ? 'bg-white' : 'bg-[#f5f5f7]';
  const inactiveTabBgClass =
    cardSurface === 'white'
      ? 'bg-white text-[#1d1d1f] border border-black/[0.08] hover:bg-[#e8e8ed]'
      : 'bg-[#f5f5f7] text-[#1d1d1f] border border-black/[0.08] hover:bg-[#e8e8ed]';

  return (
    <div>
      {/* Filter Tabs */}
      {availableGroups.length > 1 && (
        <Reveal direction="up">
          <div
            role="tablist"
            aria-label={`${projectTitle} screenshot categories`}
            className="flex flex-wrap items-center gap-2.5 mb-8"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeFilter === 'All'}
              onClick={() => handleFilterChange('All')}
              className={`px-4 py-2 rounded-full text-[13px] font-medium transition-all duration-200 active:scale-[0.97] cursor-pointer ${
                activeFilter === 'All'
                  ? 'bg-[#1d1d1f] text-white shadow-[0_4px_12px_rgba(0,0,0,0.12)]'
                  : inactiveTabBgClass
              }`}
            >
              All Screens ({screenshots.length})
            </button>

            {availableGroups.map((group) => {
              const count = screenshots.filter((s) => s.group === group).length;
              const isSelected = activeFilter === group;
              return (
                <button
                  key={group}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleFilterChange(group)}
                  className={`px-4 py-2 rounded-full text-[13px] font-medium transition-all duration-200 active:scale-[0.97] cursor-pointer ${
                    isSelected
                      ? 'bg-[#1d1d1f] text-white shadow-[0_4px_12px_rgba(0,0,0,0.12)]'
                      : inactiveTabBgClass
                  }`}
                >
                  {group} ({count})
                </button>
              );
            })}
          </div>
        </Reveal>
      )}

      {/* Responsive Gallery Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredScreenshots.map((shot, idx) => {
          const isFeaturedLead =
            filteredScreenshots.length % 2 === 1 && idx === 0;
          const direction = isFeaturedLead
            ? 'scale'
            : idx % 2 === 0
              ? 'left'
              : 'right';

          return (
            <Reveal
              key={`${activeFilter}-${shot.id}`}
              direction={direction}
              delay={(idx % 4) * 0.05}
              className={isFeaturedLead ? 'md:col-span-2' : ''}
            >
              <article
                className={`group rounded-[24px] ${cardBgClass} border border-black/[0.08] hover:border-black/[0.16] overflow-hidden flex flex-col justify-between h-full transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_14px_38px_rgba(0,0,0,0.07)]`}
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`View ${shot.title} in full screen`}
                  className="relative block w-full bg-white border-b border-black/[0.06] overflow-hidden cursor-zoom-in text-left focus-visible:outline-2 focus-visible:outline-[#0071e3]"
                >
                  <div
                    className="w-full bg-[#f8f6f2] overflow-hidden"
                    style={{ aspectRatio: `${shot.width} / ${shot.height}` }}
                  >
                    <img
                      src={shot.src}
                      alt={shot.alt}
                      width={shot.width}
                      height={shot.height}
                      loading={idx < 2 ? 'eager' : 'lazy'}
                      decoding="async"
                      className="w-full h-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.022]"
                    />
                  </div>
                  <span
                    aria-hidden="true"
                    className="absolute top-3.5 right-3.5 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/90 backdrop-blur-sm border border-black/[0.08] text-[12px] font-medium text-[#1d1d1f] shadow-sm opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-200"
                  >
                    <Maximize2 className="w-3.5 h-3.5 stroke-[1.75]" />
                    <span>Expand</span>
                  </span>
                </button>

                <div className="p-6 sm:p-7 flex flex-col gap-2">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[12px] font-medium text-[#0066cc]">
                      {shot.group}
                    </span>
                    <span className="text-[12px] text-[#6e6e73] tabular-nums">
                      {String(idx + 1).padStart(2, '0')} /{' '}
                      {String(filteredScreenshots.length).padStart(2, '0')}
                    </span>
                  </div>
                  <h3 className="text-[18px] sm:text-[19px] font-semibold tracking-[-0.015em] text-[#1d1d1f]">
                    {shot.title}
                  </h3>
                  <p className="text-[14.5px] leading-[1.55] text-[#6e6e73]">
                    {shot.caption}
                  </p>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>

      {/* Animated Lightbox Modal */}
      <AnimatePresence>
        {activeItem && lightboxIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${activeItem.title} preview`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex flex-col justify-between p-4 sm:p-6 md:p-8"
          >
            {/* Top Bar */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-[1280px] w-full mx-auto flex items-center justify-between gap-4 text-white"
            >
              <div className="min-w-0">
                <p className="text-[12px] font-medium text-[#a1a1a6]">
                  {projectTitle} · {activeItem.group} · {lightboxIndex + 1} of{' '}
                  {filteredScreenshots.length}
                </p>
                <h4 className="text-[16px] sm:text-[18px] font-semibold truncate">
                  {activeItem.title}
                </h4>
              </div>

              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close image preview"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 active:scale-95 text-white flex items-center justify-center transition-all shrink-0 cursor-pointer"
              >
                <X className="w-5 h-5 stroke-[1.75]" aria-hidden="true" />
              </button>
            </motion.div>

            {/* Center Image + Side Navigation */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-[1280px] w-full mx-auto flex-1 flex items-center justify-center my-4 min-h-0"
            >
              {filteredScreenshots.length > 1 && (
                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="Previous screenshot"
                  className="hidden sm:flex absolute left-0 md:-left-2 z-10 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 hover:scale-105 active:scale-95 text-white items-center justify-center transition-all cursor-pointer"
                >
                  <ChevronLeft className="w-6 h-6 stroke-[1.75]" aria-hidden="true" />
                </button>
              )}

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeItem.id}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  className="max-h-full max-w-full flex items-center justify-center px-0 sm:px-14"
                >
                  <img
                    src={activeItem.src}
                    alt={activeItem.alt}
                    width={activeItem.width}
                    height={activeItem.height}
                    className="max-h-[72vh] w-auto max-w-full rounded-[16px] border border-white/15 shadow-2xl object-contain bg-[#f8f6f2]"
                  />
                </motion.div>
              </AnimatePresence>

              {filteredScreenshots.length > 1 && (
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next screenshot"
                  className="hidden sm:flex absolute right-0 md:-right-2 z-10 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 hover:scale-105 active:scale-95 text-white items-center justify-center transition-all cursor-pointer"
                >
                  <ChevronRight className="w-6 h-6 stroke-[1.75]" aria-hidden="true" />
                </button>
              )}
            </div>

            {/* Bottom Caption & Mobile Controls */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-[900px] w-full mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left"
            >
              <p className="text-[13.5px] sm:text-[14px] leading-[1.5] text-[#d2d2d7]">
                {activeItem.caption}
              </p>

              {filteredScreenshots.length > 1 && (
                <div className="flex sm:hidden items-center gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Previous screenshot"
                    className="px-4 py-2 rounded-full bg-white/15 hover:bg-white/25 text-white text-[13px] font-medium inline-flex items-center gap-1 cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                    <span>Prev</span>
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next screenshot"
                    className="px-4 py-2 rounded-full bg-white/15 hover:bg-white/25 text-white text-[13px] font-medium inline-flex items-center gap-1 cursor-pointer"
                  >
                    <span>Next</span>
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
