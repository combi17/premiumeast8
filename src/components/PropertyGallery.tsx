"use client";

import { useState, useEffect, useRef } from "react";
import { ContentImage as Image } from "./ContentImage";
import { ChevronLeft, ChevronRight, Images, X } from "lucide-react";

interface PropertyGalleryProps {
  images: string[];
  title: string;
  statusLabel?: string | null;
}

/**
 * Engel & Völkers-style 1+2 asymmetric photo bento grid with full-screen keyboard lightbox.
 */
export function PropertyGallery({
  images,
  title,
  statusLabel,
}: PropertyGalleryProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [lightboxVisible, setLightboxVisible] = useState<boolean>(false);
  const touchStartX = useRef<number | null>(null);

  function openLightbox(index: number) {
    setLightboxIndex(index);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => setLightboxVisible(true));
    });
  }

  function closeLightbox() {
    setLightboxVisible(false);
    setTimeout(() => setLightboxIndex(null), 160);
  }

  useEffect(() => {
    if (lightboxIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % images.length
        );
      }
      if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + images.length) % images.length
        );
      }
    }
    document.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", handleKey);
    };
  }, [lightboxIndex, images.length]);

  const primary = images[0];
  const secondary = images.slice(1, 3);

  return (
    <>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
        {/* Primary large plate (8 cols) */}
        <button
          type="button"
          onClick={() => openLightbox(0)}
          className={`group relative aspect-[16/10] w-full overflow-hidden rounded-[2px] border border-rule bg-surface-subtle text-left md:aspect-auto md:min-h-[440px] ${secondary.length ? "md:col-span-8" : "md:col-span-12"}`}
        >
          <Image
            src={primary}
            alt={`${title} — primary view`}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 66vw"
            className="object-cover transition-transform duration-700 dossier-ease group-hover:scale-[1.02]"
          />
          {statusLabel && (
            <span className="pointer-events-none absolute left-4 top-4 rounded-[2px] border border-rule/80 bg-surface/95 px-3 py-1 text-[0.68rem] font-medium tracking-[0.1em] uppercase text-ink">
              {statusLabel}
            </span>
          )}
        </button>

        {/* Two stacked secondary plates (4 cols) */}
        {secondary.length > 0 && (
          <div className="grid grid-cols-2 gap-3 md:col-span-4 md:grid-cols-1">
            {secondary.map((src, idx) => {
              const actualIndex = idx + 1;
              const isLast = idx === secondary.length - 1;
              return (
                <button
                  key={`${src}-${actualIndex}`}
                  type="button"
                  onClick={() => openLightbox(actualIndex)}
                  className="group relative aspect-[16/10] w-full overflow-hidden rounded-[2px] border border-rule bg-surface-subtle text-left md:aspect-auto md:min-h-[214px]"
                >
                  <Image
                    src={src}
                    alt={`${title} — interior and perspective ${actualIndex + 1}`}
                    fill
                    sizes="(max-width: 768px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 dossier-ease group-hover:scale-[1.02]"
                  />
                  {isLast && (
                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-[2px] border border-rule bg-surface/95 px-3 py-1.5 text-xs font-medium text-ink">
                      <Images className="h-3.5 w-3.5 text-ink-secondary" strokeWidth={1.6} />
                      <span className="tabular-dossier">
                        All photos ({images.length})
                      </span>
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Lightbox Modal (Clean Gallery White frame with smooth fade enter/exit) */}
      {lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${title} photo gallery`}
          className={`fixed inset-0 z-50 flex flex-col bg-surface transition-opacity ${
            lightboxVisible
              ? "opacity-100 duration-200 dossier-ease"
              : "opacity-0 duration-150 ease-in"
          }`}
        >
          <div className="flex items-center justify-between border-b border-rule px-5 py-4 sm:px-8">
            <p className="tabular-dossier text-xs font-medium text-ink-muted">
              {title} — {lightboxIndex + 1} / {images.length}
            </p>
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close photo gallery"
              className="inline-flex h-10 w-10 items-center justify-center rounded-[2px] border border-rule-strong bg-surface text-ink transition-colors hover:border-ink"
            >
              <X className="h-4 w-4" strokeWidth={1.6} />
            </button>
          </div>

          <div
            onTouchStart={(e) => {
              touchStartX.current = e.changedTouches[0]?.clientX ?? null;
            }}
            onTouchEnd={(e) => {
              if (touchStartX.current === null || images.length < 2) return;
              const deltaX = (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
              touchStartX.current = null;
              if (Math.abs(deltaX) < 40) return;
              setLightboxIndex((prev) =>
                prev === null
                  ? null
                  : deltaX < 0
                    ? (prev + 1) % images.length
                    : (prev - 1 + images.length) % images.length
              );
            }}
            className="relative flex flex-1 items-center justify-center bg-canvas px-4 py-6 sm:px-14"
          >
            <button
              type="button"
              onClick={() =>
                setLightboxIndex(
                  (lightboxIndex - 1 + images.length) % images.length
                )
              }
              aria-label="Previous photo"
              className="absolute left-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-[2px] border border-rule-strong bg-surface text-ink transition-colors hover:border-ink"
            >
              <ChevronLeft className="h-5 w-5" strokeWidth={1.6} />
            </button>

            <div
              key={lightboxIndex}
              className="animate-image-crossfade relative h-full max-h-[72vh] w-full max-w-5xl overflow-hidden rounded-[2px] border border-rule bg-surface"
            >
              <Image
                src={images[lightboxIndex]}
                alt={`${title} — photo ${lightboxIndex + 1}`}
                fill
                sizes="90vw"
                className="object-contain"
              />
            </div>

            <button
              type="button"
              onClick={() =>
                setLightboxIndex((lightboxIndex + 1) % images.length)
              }
              aria-label="Next photo"
              className="absolute right-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-[2px] border border-rule-strong bg-surface text-ink transition-colors hover:border-ink"
            >
              <ChevronRight className="h-5 w-5" strokeWidth={1.6} />
            </button>
          </div>

          <div className="no-scrollbar flex items-center justify-start gap-3 overflow-x-auto border-t border-rule bg-surface px-5 py-4 sm:justify-center">
            {images.map((src, idx) => (
              <button
                key={`thumb-${idx}`}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                aria-label={`View photo ${idx + 1}`}
                className={`relative h-14 w-20 shrink-0 overflow-hidden rounded-[2px] border transition-colors ${
                  idx === lightboxIndex
                    ? "border-accent ring-1 ring-accent"
                    : "border-rule opacity-70 hover:opacity-100"
                }`}
              >
                <Image
                  src={src}
                  alt=""
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              </button>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
