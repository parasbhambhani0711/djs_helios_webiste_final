"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Expand, Play } from "lucide-react";
import SubpageHeader from "../components/SubpageHeader";
import {
  GALLERY_ITEMS,
  GALLERY_YEAR_GROUPS,
  type GalleryMediaItem,
  type GalleryYearKey,
} from "@/data/gallery";

const EASE = [0.22, 1, 0.36, 1] as const;

// In-memory cache of captured video initial-frame JPEG data URLs
const frameCache = new Map<string, string>();
const frameSubscribers = new Map<string, Set<() => void>>();
const captureQueue: string[] = [];
const queuedSet = new Set<string>();
let activeCaptures = 0;
const MAX_CONCURRENT_CAPTURES = 2;

function saveVideoFrame(src: string, dataUrl: string) {
  frameCache.set(src, dataUrl);
  const subs = frameSubscribers.get(src);
  if (subs) {
    for (const cb of subs) {
      cb();
    }
    frameSubscribers.delete(src);
  }
}

function drawVideoFrameToDataUrl(video: HTMLVideoElement): string | null {
  if (!video.videoWidth || !video.videoHeight) return null;
  try {
    const maxDim = 240;
    const scale = Math.min(
      1,
      maxDim / Math.max(video.videoWidth, video.videoHeight)
    );
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(video.videoWidth * scale));
    canvas.height = Math.max(1, Math.round(video.videoHeight * scale));
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    const dataUrl = canvas.toDataURL("image/jpeg", 0.78);
    return dataUrl.length > 32 ? dataUrl : null;
  } catch {
    return null;
  }
}

function captureFromLiveVideo(video: HTMLVideoElement, src: string) {
  if (frameCache.has(src)) return;
  const dataUrl = drawVideoFrameToDataUrl(video);
  if (dataUrl) {
    saveVideoFrame(src, dataUrl);
  }
}

function drainCaptureQueue() {
  while (
    activeCaptures < MAX_CONCURRENT_CAPTURES &&
    captureQueue.length > 0
  ) {
    const src = captureQueue.shift();
    if (!src) continue;
    queuedSet.delete(src);

    if (frameCache.has(src) || !frameSubscribers.has(src)) continue;

    activeCaptures += 1;
    const video = document.createElement("video");
    video.muted = true;
    video.playsInline = true;
    video.preload = "auto";

    let finished = false;
    let fallbackUrl: string | null = null;
    const timers: { seek?: number; overall?: number } = {};

    const finish = (finalUrl: string | null) => {
      if (finished) return;
      finished = true;
      if (timers.seek !== undefined) window.clearTimeout(timers.seek);
      if (timers.overall !== undefined) window.clearTimeout(timers.overall);
      video.removeEventListener("loadeddata", onLoadedData);
      video.removeEventListener("seeked", onSeeked);
      video.removeEventListener("error", onError);
      video.pause();
      video.removeAttribute("src");
      video.load();
      if (finalUrl && !frameCache.has(src)) {
        saveVideoFrame(src, finalUrl);
      }
      activeCaptures -= 1;
      drainCaptureQueue();
    };

    const onSeeked = () => {
      const url = drawVideoFrameToDataUrl(video);
      finish(url ?? fallbackUrl);
    };

    const onLoadedData = () => {
      if (frameCache.has(src)) {
        finish(null);
        return;
      }
      fallbackUrl = drawVideoFrameToDataUrl(video);
      const dur = video.duration;
      if (Number.isFinite(dur) && dur > 0.3) {
        timers.seek = window.setTimeout(() => finish(fallbackUrl), 1200);
        try {
          video.currentTime = Math.min(0.15, dur * 0.05);
          return;
        } catch {
          // Fall through to frame-0 snapshot
        }
      }
      finish(fallbackUrl);
    };

    const onError = () => {
      finish(fallbackUrl);
    };

    video.addEventListener("loadeddata", onLoadedData);
    video.addEventListener("seeked", onSeeked);
    video.addEventListener("error", onError);
    timers.overall = window.setTimeout(() => finish(fallbackUrl), 8000);
    video.src = src;
    video.load();
  }
}

function subscribeVideoFrame(src: string, onStoreChange: () => void) {
  if (frameCache.has(src)) {
    return () => {};
  }

  let subs = frameSubscribers.get(src);
  if (!subs) {
    subs = new Set();
    frameSubscribers.set(src, subs);
  }
  subs.add(onStoreChange);

  if (!queuedSet.has(src)) {
    queuedSet.add(src);
    captureQueue.push(src);
    drainCaptureQueue();
  }

  return () => {
    const current = frameSubscribers.get(src);
    if (current) {
      current.delete(onStoreChange);
      if (current.size === 0) {
        frameSubscribers.delete(src);
      }
    }
  };
}

function VideoFrameThumb({
  src,
  className,
}: {
  src: string;
  className: string;
}) {
  const subscribe = useCallback(
    (onStoreChange: () => void) => subscribeVideoFrame(src, onStoreChange),
    [src]
  );

  const frameUrl = useSyncExternalStore(
    subscribe,
    () => frameCache.get(src) ?? null,
    () => null
  );

  if (!frameUrl) {
    return <span aria-hidden="true" className="block h-full w-full bg-zinc-900" />;
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={frameUrl} alt="" className={className} />
  );
}

function getGridContainerClass(total: number): string {
  if (total === 1) {
    return "grid grid-cols-1 gap-4";
  }
  if (total === 2) {
    return "grid grid-cols-1 sm:grid-cols-2 gap-4 sm:auto-rows-[300px]";
  }
  if (total === 4) {
    return "grid grid-cols-1 sm:grid-cols-2 gap-4 sm:auto-rows-[280px]";
  }
  return "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:auto-rows-[235px] lg:auto-rows-[250px]";
}

function getTileSpanClass(index: number, total: number): string {
  if (total === 1) {
    return "aspect-[16/9]";
  }
  if (total === 2 || total === 4) {
    return "aspect-[16/10] sm:aspect-auto sm:h-full";
  }

  const rem2 = total % 2;
  const rem3 = total % 3;

  const smSpan =
    rem2 === 1 && index === total - 1 ? "sm:col-span-2" : "sm:col-span-1";

  let lgSpan = "lg:col-span-1 lg:row-span-1";
  if (index === 0) {
    lgSpan = "lg:col-span-2 lg:row-span-2";
  } else if (rem3 === 2 && index === total - 1) {
    lgSpan = "lg:col-span-2 lg:row-span-1";
  } else if (rem3 === 1 && (index === total - 3 || index === total - 1)) {
    lgSpan = "lg:col-span-2 lg:row-span-1";
  }

  return `aspect-[16/10] sm:aspect-auto sm:h-full ${smSpan} ${lgSpan}`;
}

function isWideLgTile(index: number, total: number): boolean {
  if (total < 3 || total === 4) return false;
  const rem3 = total % 3;
  if (index === 0) return true;
  if (rem3 === 2 && index === total - 1) return true;
  if (rem3 === 1 && (index === total - 3 || index === total - 1)) return true;
  return false;
}

function getRotateWrapperClass(rotate?: GalleryMediaItem["rotate"]): string {
  if (rotate === 90) {
    return "absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[100cqh] h-[100cqw] rotate-90";
  }
  if (rotate === -90) {
    return "absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[100cqh] h-[100cqw] -rotate-90";
  }
  if (rotate === 180) {
    return "relative h-full w-full rotate-180";
  }
  return "relative h-full w-full";
}

function getEnhanceClass(enhance?: boolean): string {
  return enhance ? "contrast-[1.08] saturate-[1.08] brightness-[1.03]" : "";
}

export default function GalleryPage() {
  const [selectedYear, setSelectedYear] = useState<GalleryYearKey>("all");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const gallerySectionRef = useRef<HTMLElement | null>(null);
  const thumbRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const visibleItems = useMemo(
    () =>
      selectedYear === "all"
        ? GALLERY_ITEMS
        : GALLERY_ITEMS.filter((item) => item.yearKey === selectedYear),
    [selectedYear]
  );

  const visibleYearGroups = useMemo(
    () =>
      selectedYear === "all"
        ? GALLERY_YEAR_GROUPS.filter((g) => g.key !== "all")
        : GALLERY_YEAR_GROUPS.filter((g) => g.key === selectedYear),
    [selectedYear]
  );

  // Allow video poster images only if unique and not reused from a photo entry
  const uniqueVideoPosters = useMemo(() => {
    const imageSrcs = new Set<string>();
    const posterCounts = new Map<string, number>();

    for (const item of GALLERY_ITEMS) {
      if (item.type === "image") {
        imageSrcs.add(item.src);
      } else if (item.poster) {
        posterCounts.set(item.poster, (posterCounts.get(item.poster) ?? 0) + 1);
      }
    }

    const valid = new Set<string>();
    for (const [poster, count] of posterCounts) {
      if (count === 1 && !imageSrcs.has(poster)) {
        valid.add(poster);
      }
    }
    return valid;
  }, []);

  const activeItem: GalleryMediaItem | null =
    activeIndex !== null && visibleItems[activeIndex]
      ? visibleItems[activeIndex]
      : null;

  const isModalOpen = activeIndex !== null && activeItem !== null;

  const handleSelectYear = (yearKey: GalleryYearKey) => {
    if (yearKey === selectedYear) return;
    setActiveIndex(null);
    setSelectedYear(yearKey);

    if (gallerySectionRef.current) {
      const rect = gallerySectionRef.current.getBoundingClientRect();
      if (rect.top < 120) {
        const targetY = window.scrollY + rect.top - 136;
        window.scrollTo({ top: Math.max(0, targetY), behavior: "smooth" });
      }
    }
  };

  const openModal = (itemId: string, buttonEl: HTMLButtonElement) => {
    const idx = visibleItems.findIndex((item) => item.id === itemId);
    if (idx === -1) return;
    triggerRef.current = buttonEl;
    setActiveIndex(idx);
  };

  const closeModal = useCallback(() => {
    setActiveIndex(null);
    requestAnimationFrame(() => {
      triggerRef.current?.focus();
    });
  }, []);

  // Lock page scroll and focus close button only when opening/closing the modal
  useEffect(() => {
    if (!isModalOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isModalOpen]);

  // Keyboard navigation while lightbox is open
  useEffect(() => {
    if (!isModalOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeModal();
      } else if (visibleItems.length === 0) {
        return;
      } else if (e.key === "ArrowRight") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleItems.length
        );
      } else if (e.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + visibleItems.length) % visibleItems.length
        );
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isModalOpen, visibleItems.length, closeModal]);

  // Keep active thumbnail scrolled into view inside the bottom strip
  useEffect(() => {
    if (!activeItem) return;
    thumbRefs.current[activeItem.id]?.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "center",
    });
  }, [activeItem]);

  return (
    <div className="min-h-screen text-white">
      <SubpageHeader
        label="Year-Wise Archive"
        title="Gallery across every DJS Helios season."
        description="Track runs, workshop fabrication, technical inspection clearances, and podium finishes arranged chronologically from 2016–17 through 2026–27."
      />

      {/* Minimal Editorial Season Bar */}
      <section
        aria-label="Filter gallery by academic year"
        className="sticky top-20 z-30 w-full bg-black/85 backdrop-blur-md border-y border-white/10"
      >
        <div className="max-w-[1160px] mx-auto px-5 sm:px-7">
          <div
            role="tablist"
            aria-label="Academic season tabs"
            className="flex items-center gap-1 sm:gap-2 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden -mb-px"
          >
            {GALLERY_YEAR_GROUPS.map((group) => {
              const selected = selectedYear === group.key;
              const isAll = group.key === "all";

              return (
                <div key={group.key} className="flex items-center shrink-0">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => handleSelectYear(group.key)}
                    className={`relative px-2.5 sm:px-3 py-4 whitespace-nowrap font-display text-[12px] font-semibold uppercase tracking-[0.1em] tabular-nums transition-colors duration-200 cursor-pointer ${
                      selected
                        ? "text-white"
                        : "text-zinc-500 hover:text-zinc-200"
                    }`}
                  >
                    <span>{group.shortLabel}</span>

                    {selected && (
                      <motion.span
                        layoutId="gallery-season-underline"
                        transition={{ duration: 0.25, ease: EASE }}
                        aria-hidden="true"
                        className="absolute inset-x-2.5 sm:inset-x-3 bottom-0 h-[2px] bg-[#F2B84B]"
                      />
                    )}
                  </button>

                  {isAll && (
                    <span
                      aria-hidden="true"
                      className="mx-1.5 sm:mx-2 h-3.5 w-px bg-white/15 shrink-0"
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Dynamic Year-Wise Archive Content (Zero Empty Grid Spaces) */}
      <section ref={gallerySectionRef} className="w-full py-14 lg:py-20">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-7">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedYear}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28, ease: EASE }}
              className="space-y-20"
            >
              {visibleYearGroups.map((group) => {
                const seasonItems = GALLERY_ITEMS.filter(
                  (item) => item.yearKey === group.key
                );
                if (seasonItems.length === 0) return null;

                return (
                  <div key={group.key} className="space-y-8">
                    <div className="border-b border-white/15 pb-5 text-left">
                      <span className="section-eyebrow text-[#F2B84B] block mb-1">
                        Academic Season
                      </span>
                      <h2 className="font-display text-[28px] sm:text-[34px] font-bold text-white">
                        {group.label}
                      </h2>
                      <p className="mt-1.5 text-[15px] text-zinc-400 max-w-2xl">
                        {group.description}
                      </p>
                    </div>

                    <div className={getGridContainerClass(seasonItems.length)}>
                      {seasonItems.map((item, idx) => {
                        const isSideways =
                          item.rotate === 90 || item.rotate === -90;
                        const mediaFitClass = isSideways
                          ? "object-contain"
                          : "object-cover";

                        return (
                          <article
                            key={item.id}
                            className={`group text-left ${getTileSpanClass(
                              idx,
                              seasonItems.length
                            )}`}
                          >
                            <button
                              type="button"
                              onClick={(e) => openModal(item.id, e.currentTarget)}
                              aria-label={`Open ${item.title} (${item.yearLabel}) in enlarged viewer`}
                              className="relative w-full h-full bg-zinc-950 overflow-hidden cursor-pointer block border border-white/10 hover:border-[#F2B84B]/80 transition-colors"
                            >
                              <div
                                className={
                                  item.rotate
                                    ? "absolute inset-0 overflow-hidden bg-black [container-type:size]"
                                    : "relative w-full h-full"
                                }
                              >
                                <div
                                  className={getRotateWrapperClass(item.rotate)}
                                >
                                  {item.type === "video" ? (
                                    <video
                                      src={item.src}
                                      poster={item.poster}
                                      muted
                                      loop
                                      playsInline
                                      autoPlay
                                      preload="metadata"
                                      onLoadedData={(e) =>
                                        captureFromLiveVideo(
                                          e.currentTarget,
                                          item.src
                                        )
                                      }
                                      aria-label={item.title}
                                      className={`h-full w-full ${mediaFitClass} transition-transform duration-500 group-hover:scale-105 ${getEnhanceClass(
                                        item.enhance
                                      )}`}
                                    />
                                  ) : (
                                    <Image
                                      src={item.src}
                                      alt={`${item.title} — ${item.caption}`}
                                      fill
                                      sizes={
                                        isWideLgTile(idx, seasonItems.length)
                                          ? "(max-width: 1024px) 100vw, 66vw"
                                          : "(max-width: 768px) 100vw, 33vw"
                                      }
                                      className={`${mediaFitClass} transition-transform duration-500 group-hover:scale-105 ${getEnhanceClass(
                                        item.enhance
                                      )}`}
                                    />
                                  )}
                                </div>
                              </div>

                              {/* Compact Enlarge Trigger */}
                              <span
                                aria-hidden="true"
                                className="absolute bottom-2.5 right-2.5 inline-flex h-7 w-7 items-center justify-center rounded-md bg-black/75 backdrop-blur-sm border border-white/15 text-zinc-200 opacity-85 group-hover:opacity-100 group-hover:bg-[#F2B84B] group-hover:border-[#F2B84B] group-hover:text-black transition-all duration-200"
                              >
                                <Expand className="h-3.5 w-3.5" />
                              </span>
                            </button>
                          </article>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Enlarged Lightbox Viewer */}
      <AnimatePresence>
        {isModalOpen && activeItem && activeIndex !== null && (
          <motion.div
            key="gallery-lightbox-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="gallery-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24, ease: EASE }}
            className="fixed inset-0 z-[95] bg-black/92 backdrop-blur-xl flex items-center justify-center p-3 sm:p-6"
            onClick={closeModal}
          >
            <motion.div
              key="gallery-lightbox-frame"
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.3, ease: EASE }}
              className="relative w-full max-w-5xl rounded-2xl bg-[#0B0D12] border border-white/15 overflow-hidden text-white shadow-[0_24px_80px_rgba(0,0,0,0.85)]"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Top Header Bar */}
              <div className="flex items-center justify-between gap-4 px-5 sm:px-6 py-4 bg-white/[0.02] border-b border-white/10">
                <div className="text-left min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span className="rounded-full bg-[#F2B84B]/15 border border-[#F2B84B]/35 px-2.5 py-0.5 font-display text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#F2B84B]">
                      {activeItem.yearLabel}
                    </span>
                    <span className="text-[11px] font-display font-semibold uppercase tracking-[0.12em] text-zinc-400">
                      {activeItem.category}
                    </span>
                  </div>
                  <h2
                    id="gallery-modal-title"
                    className="font-display text-[17px] sm:text-[20px] font-bold text-white truncate"
                  >
                    {activeItem.title}
                  </h2>
                </div>

                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={closeModal}
                  aria-label="Close media viewer"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/[0.05] border border-white/15 text-zinc-200 hover:border-[#F2B84B] hover:bg-[#F2B84B] hover:text-black transition-all cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              {/* Media Viewport with Floating Prev / Next Controls */}
              <div className="relative bg-black aspect-[16/10] max-h-[66vh] w-full flex items-center justify-center overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeItem.id}
                    initial={{ opacity: 0.4, scale: 0.99 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.4 }}
                    transition={{ duration: 0.22, ease: EASE }}
                    className="relative w-full h-full flex items-center justify-center"
                  >
                    <div
                      className={
                        activeItem.rotate
                          ? "absolute inset-0 overflow-hidden bg-black [container-type:size]"
                          : "relative w-full h-full"
                      }
                    >
                      <div className={getRotateWrapperClass(activeItem.rotate)}>
                        {activeItem.type === "video" ? (
                          <video
                            src={activeItem.src}
                            poster={activeItem.poster}
                            controls
                            autoPlay
                            playsInline
                            preload="auto"
                            onLoadedData={(e) =>
                              captureFromLiveVideo(
                                e.currentTarget,
                                activeItem.src
                              )
                            }
                            className={`h-full w-full object-contain ${getEnhanceClass(
                              activeItem.enhance
                            )}`}
                          />
                        ) : (
                          <Image
                            src={activeItem.src}
                            alt={activeItem.title}
                            fill
                            sizes="(max-width: 1024px) 100vw, 1024px"
                            className={`object-contain ${getEnhanceClass(
                              activeItem.enhance
                            )}`}
                          />
                        )}
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>

                {visibleItems.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveIndex(
                          (activeIndex - 1 + visibleItems.length) %
                            visibleItems.length
                        )
                      }
                      aria-label="Previous gallery item"
                      className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-black/75 hover:bg-[#F2B84B] backdrop-blur-md border border-white/20 hover:border-[#F2B84B] text-white hover:text-black transition-all cursor-pointer shadow-lg"
                    >
                      <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        setActiveIndex((activeIndex + 1) % visibleItems.length)
                      }
                      aria-label="Next gallery item"
                      className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-black/75 hover:bg-[#F2B84B] backdrop-blur-md border border-white/20 hover:border-[#F2B84B] text-white hover:text-black transition-all cursor-pointer shadow-lg"
                    >
                      <ChevronRight className="h-5 w-5" aria-hidden="true" />
                    </button>
                  </>
                )}
              </div>

              {/* Footer Caption & Quick Thumbnail Strip (Static Images & Cached Initial Video Frames) */}
              <div className="px-5 sm:px-6 py-4 bg-white/[0.02] border-t border-white/10 space-y-3">
                <p className="text-[13.5px] sm:text-[14px] text-zinc-300 text-left leading-relaxed">
                  {activeItem.caption}
                </p>

                {visibleItems.length > 1 && (
                  <div className="flex items-center gap-2 overflow-x-auto pt-1 pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                    {visibleItems.map((thumb, idx) => {
                      const isCurrent = idx === activeIndex;
                      const isThumbSideways =
                        thumb.rotate === 90 || thumb.rotate === -90;
                      const thumbFitClass = isThumbSideways
                        ? "object-contain"
                        : "object-cover";
                      const uniquePoster =
                        thumb.type === "video" &&
                        thumb.poster &&
                        uniqueVideoPosters.has(thumb.poster)
                          ? thumb.poster
                          : null;
                      const thumbImageSrc =
                        thumb.type === "image" ? thumb.src : uniquePoster;

                      return (
                        <button
                          key={thumb.id}
                          ref={(el) => {
                            thumbRefs.current[thumb.id] = el;
                          }}
                          type="button"
                          title={thumb.title}
                          onClick={() => setActiveIndex(idx)}
                          aria-label={`Jump to ${thumb.title}`}
                          aria-current={isCurrent ? "true" : undefined}
                          className={`relative h-11 w-16 shrink-0 rounded-md overflow-hidden border transition-all cursor-pointer bg-zinc-900 ${
                            isCurrent
                              ? "border-[#F2B84B] ring-2 ring-[#F2B84B]/40 opacity-100"
                              : "border-white/15 opacity-55 hover:opacity-90"
                          }`}
                        >
                          <div
                            className={
                              thumb.rotate
                                ? "absolute inset-0 overflow-hidden bg-black [container-type:size]"
                                : "relative h-full w-full"
                            }
                          >
                            <div
                              className={getRotateWrapperClass(thumb.rotate)}
                            >
                              {thumbImageSrc ? (
                                <Image
                                  src={thumbImageSrc}
                                  alt=""
                                  fill
                                  sizes="64px"
                                  className={`${thumbFitClass} ${getEnhanceClass(
                                    thumb.enhance
                                  )}`}
                                />
                              ) : (
                                <VideoFrameThumb
                                  src={thumb.src}
                                  className={`h-full w-full ${thumbFitClass} ${getEnhanceClass(
                                    thumb.enhance
                                  )}`}
                                />
                              )}
                            </div>
                          </div>

                          {thumb.type === "video" && (
                            <span
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/25"
                            >
                              <Play className="h-3.5 w-3.5 fill-white text-white drop-shadow" />
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}