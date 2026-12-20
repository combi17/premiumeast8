"use client";

import { useState, useEffect, useRef, useCallback, useMemo } from "react";
import { createPortal } from "react-dom";
import { ContentImage as Image } from "./ContentImage";
import {
  ChevronLeft,
  ChevronRight,
  Images,
  Play,
  RotateCcw,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { useLocale } from "./PreferencesProvider";
import { MESSAGES } from "@/lib/i18n";
import { gsap, useGSAP } from "@/lib/gsap";

interface PropertyGalleryProps {
  images: string[];
  videos?: string[];
  title: string;
  statusLabel?: string | null;
}

type GalleryMediaItem = {
  kind: "image" | "video";
  src: string;
};

const MIN_ZOOM = 1;
const MAX_ZOOM = 3;
const ZOOM_STEP = 0.5;

export function PropertyGallery({
  images,
  videos,
  title,
  statusLabel,
}: PropertyGalleryProps) {
  const locale = useLocale();
  const t = MESSAGES[locale].propertyDetail;
  const media = useMemo<GalleryMediaItem[]>(
    () => [
      ...images.map((src) => ({ kind: "image" as const, src })),
      ...(videos ?? []).map((src) => ({ kind: "video" as const, src })),
    ],
    [images, videos]
  );
  const hasVideos = (videos?.length ?? 0) > 0;

  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [zoom, setZoom] = useState<number>(MIN_ZOOM);
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [dragging, setDragging] = useState<boolean>(false);

  const touchStartX = useRef<number | null>(null);
  const dragOrigin = useRef<{
    pointerId: number;
    startX: number;
    startY: number;
    panX: number;
    panY: number;
    moved: boolean;
  } | null>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const lightboxBackdropRef = useRef<HTMLDivElement>(null);
  const lightboxSlideRef = useRef<HTMLDivElement>(null);
  const slideDirectionRef = useRef<-1 | 0 | 1>(0);
  const isClosingRef = useRef<boolean>(false);
  const prevLightboxIndexRef = useRef<number | null>(null);

  const { contextSafe } = useGSAP();

  const currentItem = lightboxIndex !== null ? media[lightboxIndex] : null;
  const isCurrentVideo = currentItem?.kind === "video";

  const resetZoom = useCallback(() => {
    setZoom(MIN_ZOOM);
    setPan({ x: 0, y: 0 });
    setDragging(false);
    dragOrigin.current = null;
  }, []);

  const clampPan = useCallback(
    (nextX: number, nextY: number, nextZoom: number) => {
      if (nextZoom <= 1) return { x: 0, y: 0 };
      const stage = stageRef.current;
      const maxX = stage ? ((stage.clientWidth * (nextZoom - 1)) / 2) : 360;
      const maxY = stage ? ((stage.clientHeight * (nextZoom - 1)) / 2) : 260;
      return {
        x: Math.max(-maxX, Math.min(maxX, nextX)),
        y: Math.max(-maxY, Math.min(maxY, nextY)),
      };
    },
    []
  );

  const applyZoom = useCallback(
    (updater: (current: number) => number) => {
      setZoom((prev) => {
        const next = Math.max(
          MIN_ZOOM,
          Math.min(MAX_ZOOM, Number(updater(prev).toFixed(2)))
        );
        if (next <= MIN_ZOOM) {
          setPan({ x: 0, y: 0 });
        } else {
          setPan((currentPan) => clampPan(currentPan.x, currentPan.y, next));
        }
        return next;
      });
    },
    [clampPan]
  );

  const navigateMedia = useCallback(
    (delta: number) => {
      slideDirectionRef.current = delta > 0 ? 1 : -1;
      resetZoom();
      setLightboxIndex((prev) =>
        prev === null ? null : (prev + delta + media.length) % media.length
      );
    },
    [media.length, resetZoom]
  );

  function openLightbox(index: number) {
    isClosingRef.current = false;
    slideDirectionRef.current = 0;
    resetZoom();
    setLightboxIndex(index);
  }

  const closeLightbox = useCallback(() => {
    if (isClosingRef.current) return;
    isClosingRef.current = true;

    const finalizeClose = () => {
      isClosingRef.current = false;
      setLightboxIndex(null);
      resetZoom();
    };

    contextSafe(() => {
      const backdrop = lightboxBackdropRef.current;
      const slide = lightboxSlideRef.current;
      if (!backdrop) {
        finalizeClose();
        return;
      }

      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (prefersReduced) {
        gsap.to(backdrop, {
          autoAlpha: 0,
          duration: 0.12,
          ease: "power1.in",
          onComplete: finalizeClose,
        });
        return;
      }

      const tl = gsap.timeline({ onComplete: finalizeClose });
      if (slide) {
        tl.to(
          slide,
          {
            autoAlpha: 0,
            scale: 0.985,
            duration: 0.18,
            ease: "power2.in",
          },
          0
        );
      }
      tl.to(
        backdrop,
        {
          autoAlpha: 0,
          duration: 0.22,
          ease: "power2.in",
        },
        0.03
      );
    })();
  }, [contextSafe, resetZoom]);

  useGSAP(
    () => {
      const prevIndex = prevLightboxIndexRef.current;
      prevLightboxIndexRef.current = lightboxIndex;

      if (lightboxIndex === null) return;

      const backdrop = lightboxBackdropRef.current;
      const slide = lightboxSlideRef.current;
      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (prevIndex === null) {
        if (prefersReduced) {
          if (backdrop) {
            gsap.fromTo(
              backdrop,
              { autoAlpha: 0 },
              { autoAlpha: 1, duration: 0.12, ease: "power1.out" }
            );
          }
          return;
        }

        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
        if (backdrop) {
          tl.fromTo(
            backdrop,
            { autoAlpha: 0 },
            { autoAlpha: 1, duration: 0.26 },
            0
          );
        }
        if (slide) {
          tl.fromTo(
            slide,
            { autoAlpha: 0, scale: 0.985, y: 8 },
            {
              autoAlpha: 1,
              scale: 1,
              y: 0,
              duration: 0.34,
              clearProps: "transform",
            },
            0.04
          );
        }
        return;
      }

      if (prevIndex !== lightboxIndex && slide) {
        const dir = slideDirectionRef.current;
        if (prefersReduced || dir === 0) {
          gsap.fromTo(
            slide,
            { opacity: 0.25 },
            { opacity: 1, duration: 0.14, ease: "power2.out", overwrite: "auto" }
          );
        } else {
          gsap.fromTo(
            slide,
            { opacity: 0, x: dir * 24 },
            {
              opacity: 1,
              x: 0,
              duration: 0.32,
              ease: "power3.out",
              overwrite: "auto",
              clearProps: "transform",
            }
          );
        }
      }
    },
    { dependencies: [lightboxIndex] }
  );

  useEffect(() => {
    if (lightboxIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight" && media.length > 1) navigateMedia(1);
      if (e.key === "ArrowLeft" && media.length > 1) navigateMedia(-1);
      if (!isCurrentVideo) {
        if (e.key === "+" || e.key === "=") {
          e.preventDefault();
          applyZoom((z) => z + ZOOM_STEP);
        }
        if (e.key === "-") {
          e.preventDefault();
          applyZoom((z) => z - ZOOM_STEP);
        }
        if (e.key === "0") {
          e.preventDefault();
          resetZoom();
        }
      }
    }
    document.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", handleKey);
    };
  }, [lightboxIndex, media.length, isCurrentVideo, closeLightbox, navigateMedia, applyZoom, resetZoom]);

  const primary = media[0];
  const secondary = media.slice(1, 3);
  const allMediaLabel = hasVideos ? t.allMedia(media.length) : t.allPhotos(media.length);

  const lightboxNode =
    lightboxIndex !== null && currentItem && typeof document !== "undefined"
      ? createPortal(
          <div
            ref={lightboxBackdropRef}
            role="dialog"
            aria-modal="true"
            aria-label={t.photoGalleryAria(title)}
            className="fixed inset-0 z-[100] flex flex-col bg-surface"
          >
            {/* Top Bar: Counter left + Zoom Controls & Close X right */}
            <div className="flex items-center justify-between gap-4 border-b border-rule bg-surface px-4 py-3.5 sm:px-8">
              <p className="tabular-dossier min-w-0 truncate text-xs font-medium text-ink-muted">
                <span className="text-ink">{title}</span> — {lightboxIndex + 1} /{" "}
                {media.length}
                {isCurrentVideo ? ` · ${t.videoLabel}` : ""}
              </p>

              <div className="flex shrink-0 items-center gap-2">
                {!isCurrentVideo && (
                  <div className="inline-flex items-center overflow-hidden rounded-[2px] border border-rule-strong bg-surface">
                    <button
                      type="button"
                      onClick={() => applyZoom((z) => z - ZOOM_STEP)}
                      disabled={zoom <= MIN_ZOOM}
                      aria-label={t.zoomOut}
                      title={t.zoomOut}
                      className="inline-flex h-9 w-9 items-center justify-center border-r border-rule text-ink transition-colors hover:bg-canvas hover:text-accent disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <ZoomOut className="h-4 w-4" strokeWidth={1.6} />
                    </button>
                    <button
                      type="button"
                      onClick={resetZoom}
                      disabled={zoom <= MIN_ZOOM}
                      aria-label={t.resetZoom}
                      title={t.resetZoom}
                      className="tabular-dossier inline-flex h-9 min-w-[3.5rem] items-center justify-center gap-1 border-r border-rule px-2 text-xs font-medium text-ink transition-colors hover:bg-canvas hover:text-accent disabled:cursor-default disabled:hover:bg-transparent disabled:hover:text-ink"
                    >
                      <span>{Math.round(zoom * 100)}%</span>
                      {zoom > MIN_ZOOM && (
                        <RotateCcw className="h-3 w-3 text-ink-muted" strokeWidth={1.6} />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => applyZoom((z) => z + ZOOM_STEP)}
                      disabled={zoom >= MAX_ZOOM}
                      aria-label={t.zoomIn}
                      title={t.zoomIn}
                      className="inline-flex h-9 w-9 items-center justify-center text-ink transition-colors hover:bg-canvas hover:text-accent disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <ZoomIn className="h-4 w-4" strokeWidth={1.6} />
                    </button>
                  </div>
                )}

                {/* Close X button */}
                <button
                  type="button"
                  onClick={closeLightbox}
                  aria-label={t.closeGallery}
                  title={t.closeGallery}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-[2px] border border-rule-strong bg-surface text-ink transition-colors hover:border-accent hover:text-accent"
                >
                  <X className="h-4 w-4" strokeWidth={1.75} />
                </button>
              </div>
            </div>

            {/* Interactive Stage: clicking outside the media frame closes the gallery */}
            <div
              onClick={(e) => {
                if (e.target === e.currentTarget) {
                  closeLightbox();
                }
              }}
              onWheel={(e) => {
                if (isCurrentVideo) return;
                e.preventDefault();
                applyZoom((z) => z + (e.deltaY < 0 ? 0.25 : -0.25));
              }}
              onTouchStart={(e) => {
                if (zoom > 1 || e.changedTouches.length !== 1) return;
                touchStartX.current = e.changedTouches[0]?.clientX ?? null;
              }}
              onTouchEnd={(e) => {
                if (zoom > 1 || touchStartX.current === null || media.length < 2) {
                  touchStartX.current = null;
                  return;
                }
                const deltaX =
                  (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
                touchStartX.current = null;
                if (Math.abs(deltaX) < 40) return;
                navigateMedia(deltaX < 0 ? 1 : -1);
              }}
              className="relative flex flex-1 items-center justify-center overflow-hidden bg-canvas px-4 py-6 sm:px-14"
            >
              {media.length > 1 && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    navigateMedia(-1);
                  }}
                  aria-label={t.prevPhoto}
                  className="absolute left-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-[2px] border border-rule-strong bg-surface/95 text-ink transition-colors hover:border-accent hover:text-accent"
                >
                  <ChevronLeft className="h-5 w-5" strokeWidth={1.6} />
                </button>
              )}

              {isCurrentVideo ? (
                <div
                  ref={lightboxSlideRef}
                  key={currentItem.src}
                  onClick={(e) => e.stopPropagation()}
                  className="relative flex h-full max-h-[76vh] w-full max-w-5xl items-center justify-center overflow-hidden rounded-[2px] border border-rule bg-black"
                >
                  <video
                    src={currentItem.src}
                    controls
                    playsInline
                    preload="metadata"
                    className="h-full w-full object-contain"
                  />
                </div>
              ) : (
                <div
                  ref={(node) => {
                    stageRef.current = node;
                    lightboxSlideRef.current = node;
                  }}
                  key={lightboxIndex}
                  onClick={(e) => e.stopPropagation()}
                  onDoubleClick={() =>
                    applyZoom((z) => (z > MIN_ZOOM ? MIN_ZOOM : 2))
                  }
                  onPointerDown={(e) => {
                    if (zoom <= MIN_ZOOM) return;
                    e.currentTarget.setPointerCapture(e.pointerId);
                    setDragging(true);
                    dragOrigin.current = {
                      pointerId: e.pointerId,
                      startX: e.clientX,
                      startY: e.clientY,
                      panX: pan.x,
                      panY: pan.y,
                      moved: false,
                    };
                  }}
                  onPointerMove={(e) => {
                    const origin = dragOrigin.current;
                    if (!origin || origin.pointerId !== e.pointerId) return;
                    const dx = e.clientX - origin.startX;
                    const dy = e.clientY - origin.startY;
                    if (Math.abs(dx) > 3 || Math.abs(dy) > 3) {
                      origin.moved = true;
                    }
                    setPan(clampPan(origin.panX + dx, origin.panY + dy, zoom));
                  }}
                  onPointerUp={(e) => {
                    if (dragOrigin.current?.pointerId === e.pointerId) {
                      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
                        e.currentTarget.releasePointerCapture(e.pointerId);
                      }
                      dragOrigin.current = null;
                      setDragging(false);
                    }
                  }}
                  onPointerCancel={() => {
                    dragOrigin.current = null;
                    setDragging(false);
                  }}
                  className={`relative h-full max-h-[76vh] w-full max-w-5xl select-none overflow-hidden rounded-[2px] border border-rule bg-surface ${
                    zoom > MIN_ZOOM
                      ? dragging
                        ? "cursor-grabbing"
                        : "cursor-grab"
                      : "cursor-zoom-in"
                  }`}
                  style={{ touchAction: zoom > MIN_ZOOM ? "none" : "pan-y" }}
                >
                  <div
                    className={`relative h-full w-full ${
                      dragging
                        ? ""
                        : "transition-transform duration-200 dossier-ease"
                    }`}
                    style={{
                      transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})`,
                    }}
                  >
                    <Image
                      src={currentItem.src}
                      alt={`${title} — ${lightboxIndex + 1}`}
                      fill
                      sizes="90vw"
                      draggable={false}
                      className="pointer-events-none object-contain"
                    />
                  </div>
                </div>
              )}

              {media.length > 1 && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    navigateMedia(1);
                  }}
                  aria-label={t.nextPhoto}
                  className="absolute right-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-[2px] border border-rule-strong bg-surface/95 text-ink transition-colors hover:border-accent hover:text-accent"
                >
                  <ChevronRight className="h-5 w-5" strokeWidth={1.6} />
                </button>
              )}
            </div>

            {/* Thumbnail Strip: photos first, videos always last */}
            {media.length > 1 && (
              <div className="no-scrollbar flex items-center justify-start gap-3 overflow-x-auto border-t border-rule bg-surface px-5 py-3.5 sm:justify-center">
                {media.map((item, idx) => (
                  <button
                    key={`thumb-${item.kind}-${idx}`}
                    type="button"
                    onClick={() => {
                      slideDirectionRef.current =
                        lightboxIndex === null
                          ? 0
                          : idx > lightboxIndex
                            ? 1
                            : idx < lightboxIndex
                              ? -1
                              : 0;
                      resetZoom();
                      setLightboxIndex(idx);
                    }}
                    aria-label={
                      item.kind === "video"
                        ? t.viewVideo(idx - images.length + 1)
                        : t.viewPhoto(idx + 1)
                    }
                    className={`relative h-14 w-20 shrink-0 overflow-hidden rounded-[2px] border transition-colors ${
                      idx === lightboxIndex
                        ? "border-accent ring-1 ring-accent"
                        : "border-rule opacity-70 hover:opacity-100"
                    }`}
                  >
                    {item.kind === "video" ? (
                      <>
                        <video
                          src={item.src}
                          muted
                          playsInline
                          preload="metadata"
                          className="h-full w-full bg-black object-cover"
                        />
                        <span className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/35 text-white">
                          <Play className="h-4 w-4 fill-current" strokeWidth={1.5} />
                        </span>
                      </>
                    ) : (
                      <Image
                        src={item.src}
                        alt=""
                        fill
                        sizes="80px"
                        className="object-cover"
                      />
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>,
          document.body
        )
      : null;

  return (
    <>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
        <button
          type="button"
          onClick={() => openLightbox(0)}
          className={`group relative aspect-[16/10] w-full overflow-hidden rounded-[2px] border border-rule bg-surface-subtle text-left md:aspect-auto md:min-h-[440px] ${
            secondary.length ? "md:col-span-8" : "md:col-span-12"
          }`}
        >
          {primary?.kind === "video" ? (
            <>
              <video
                src={primary.src}
                muted
                playsInline
                preload="metadata"
                className="h-full w-full bg-black object-cover"
              />
              <span className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/25">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-[2px] border border-white/30 bg-black/60 text-white">
                  <Play className="h-5 w-5 fill-current" strokeWidth={1.5} />
                </span>
              </span>
            </>
          ) : (
            <Image
              src={primary?.src}
              alt={title}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 66vw"
              className="object-cover transition-transform duration-700 dossier-ease group-hover:scale-[1.02]"
            />
          )}
          {statusLabel && (
            <span className="pointer-events-none absolute left-4 top-4 rounded-[2px] border border-rule/80 bg-surface/95 px-3 py-1 text-[0.68rem] font-medium tracking-[0.1em] uppercase text-ink">
              {statusLabel}
            </span>
          )}
          {!secondary.length && media.length > 0 && (
            <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-[2px] border border-rule bg-surface/95 px-3 py-1.5 text-xs font-medium text-ink">
              <Images className="h-3.5 w-3.5 text-ink-secondary" strokeWidth={1.6} />
              <span className="tabular-dossier">{allMediaLabel}</span>
            </span>
          )}
        </button>

        {secondary.length > 0 && (
          <div className="grid grid-cols-2 gap-3 md:col-span-4 md:grid-cols-1">
            {secondary.map((item, idx) => {
              const actualIndex = idx + 1;
              const isLast = idx === secondary.length - 1;
              return (
                <button
                  key={`${item.kind}-${item.src}-${actualIndex}`}
                  data-gsap="gallery-secondary"
                  type="button"
                  onClick={() => openLightbox(actualIndex)}
                  className="group relative aspect-[16/10] w-full overflow-hidden rounded-[2px] border border-rule bg-surface-subtle text-left md:aspect-auto md:min-h-[214px]"
                >
                  {item.kind === "video" ? (
                    <>
                      <video
                        src={item.src}
                        muted
                        playsInline
                        preload="metadata"
                        className="h-full w-full bg-black object-cover"
                      />
                      <span className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/25">
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-[2px] border border-white/30 bg-black/60 text-white">
                          <Play className="h-4 w-4 fill-current" strokeWidth={1.5} />
                        </span>
                      </span>
                    </>
                  ) : (
                    <Image
                      src={item.src}
                      alt={`${title} — ${actualIndex + 1}`}
                      fill
                      sizes="(max-width: 768px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 dossier-ease group-hover:scale-[1.02]"
                    />
                  )}
                  {isLast && (
                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-[2px] border border-rule bg-surface/95 px-3 py-1.5 text-xs font-medium text-ink">
                      <Images
                        className="h-3.5 w-3.5 text-ink-secondary"
                        strokeWidth={1.6}
                      />
                      <span className="tabular-dossier">{allMediaLabel}</span>
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {lightboxNode}
    </>
  );
}
