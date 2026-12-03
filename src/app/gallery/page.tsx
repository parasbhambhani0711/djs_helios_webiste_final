"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight, Film, Expand } from "lucide-react";
import SubpageHeader from "../components/SubpageHeader";
import {
  GALLERY_ITEMS,
  GALLERY_YEAR_GROUPS,
  type GalleryMediaItem,
  type GalleryYearKey,
} from "@/data/gallery";

export default function GalleryPage() {
  const [selectedYear, setSelectedYear] = useState<GalleryYearKey>("all");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  const visibleItems =
    selectedYear === "all"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.yearKey === selectedYear);

  const visibleYearGroups =
    selectedYear === "all"
      ? GALLERY_YEAR_GROUPS.filter((g) => g.key !== "all")
      : GALLERY_YEAR_GROUPS.filter((g) => g.key === selectedYear);

  const activeItem: GalleryMediaItem | null =
    activeIndex !== null && visibleItems[activeIndex]
      ? visibleItems[activeIndex]
      : null;

  const openModal = (itemId: string, buttonEl: HTMLButtonElement) => {
    const idx = visibleItems.findIndex((item) => item.id === itemId);
    if (idx === -1) return;
    triggerRef.current = buttonEl;
    setActiveIndex(idx);
  };

  const closeModal = () => {
    setActiveIndex(null);
    requestAnimationFrame(() => {
      triggerRef.current?.focus();
    });
  };

  useEffect(() => {
    if (activeIndex === null) return;
    closeButtonRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeModal();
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
  }, [activeIndex, visibleItems.length]);

  return (
    <div className="min-h-screen bg-black text-white">
      <SubpageHeader
        label="Year-Wise Archive"
        title="Gallery across every DJS Helios season."
        description="Track runs, workshop fabrication, technical inspection clearances, podium finishes, and news coverage arranged chronologically from 2017–18 through 2026–27."
      />

      {/* Year Filter Bar */}
      <section
        aria-label="Filter gallery by academic year"
        className="w-full bg-black/95 backdrop-blur-md border-b border-white/15 sticky top-20 z-30"
      >
        <div className="max-w-[1160px] mx-auto px-5 sm:px-7 py-4">
          <div
            role="tablist"
            aria-label="Academic season tabs"
            className="flex flex-wrap items-center gap-2"
          >
            {GALLERY_YEAR_GROUPS.map((group) => {
              const selected = selectedYear === group.key;
              return (
                <button
                  key={group.key}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => {
                    setActiveIndex(null);
                    setSelectedYear(group.key);
                  }}
                  className={`px-4 py-2 text-[12px] font-bold uppercase tracking-[0.12em] transition-colors cursor-pointer ${
                    selected
                      ? "bg-[#FACC15] text-black"
                      : "bg-black text-zinc-300 border border-white/20 hover:border-[#FACC15] hover:text-white"
                  }`}
                >
                  {group.shortLabel}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Year-Wise Sections */}
      <section className="w-full py-16 lg:py-24">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-7 space-y-20">
          {visibleYearGroups.map((group) => {
            const seasonItems = GALLERY_ITEMS.filter(
              (item) => item.yearKey === group.key
            );
            if (seasonItems.length === 0) return null;

            return (
              <div key={group.key} className="space-y-8">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/15 pb-5">
                  <div className="text-left">
                    <span className="section-eyebrow text-[#FACC15] block mb-1">
                      Academic Season
                    </span>
                    <h2 className="font-display text-[28px] sm:text-[34px] font-bold text-white">
                      {group.label}
                    </h2>
                    <p className="mt-1.5 text-[15px] text-zinc-400 max-w-2xl">
                      {group.description}
                    </p>
                  </div>
                  <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#FACC15] shrink-0">
                    {seasonItems.length}{" "}
                    {seasonItems.length === 1 ? "Entry" : "Entries"}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {seasonItems.map((item, idx) => (
                    <article
                      key={item.id}
                      className={`group flex flex-col text-left ${
                        idx === 0 && seasonItems.length >= 4
                          ? "sm:col-span-2 lg:col-span-2"
                          : ""
                      }`}
                    >
                      <button
                        type="button"
                        onClick={(e) => openModal(item.id, e.currentTarget)}
                        aria-label={`Open ${item.title} (${item.yearLabel}) in enlarged viewer`}
                        className="relative w-full aspect-[16/10] bg-zinc-950 overflow-hidden cursor-pointer block text-left"
                      >
                        {item.type === "video" ? (
                          <>
                            <video
                              src={item.src}
                              poster={item.poster}
                              muted
                              loop
                              playsInline
                              autoPlay
                              aria-label={item.title}
                              className="h-full w-full object-cover"
                            />
                            <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 bg-black/85 border border-white/15 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#FACC15]">
                              <Film className="h-3.5 w-3.5" aria-hidden="true" />
                              Video
                            </span>
                          </>
                        ) : (
                          <Image
                            src={item.src}
                            alt={`${item.title} — ${item.caption}`}
                            fill
                            sizes={
                              idx === 0 && seasonItems.length >= 4
                                ? "(max-width: 1024px) 100vw, 66vw"
                                : "(max-width: 768px) 100vw, 33vw"
                            }
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        )}
                        <span
                          aria-hidden="true"
                          className="absolute bottom-3 right-3 inline-flex h-9 w-9 items-center justify-center bg-black/85 border border-white/20 text-white group-hover:bg-[#FACC15] group-hover:text-black transition-colors"
                        >
                          <Expand className="h-4 w-4" />
                        </span>
                      </button>

                      <div className="pt-4">
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#FACC15]">
                            {item.category}
                          </span>
                          <span className="text-[12px] font-medium text-zinc-500">
                            {item.yearLabel}
                          </span>
                        </div>
                        <h3 className="font-display text-[18px] font-bold text-white">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-[14px] leading-[1.6] text-zinc-400">
                          {item.caption}
                        </p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Accessible Lightbox Modal */}
      {activeItem && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="gallery-modal-title"
          className="fixed inset-0 z-[95] bg-black/92 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          onClick={closeModal}
        >
          <div
            className="relative w-full max-w-4xl bg-black border border-white/20 overflow-hidden text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-white/15">
              <div className="text-left">
                <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#FACC15]">
                  {activeItem.yearLabel} · {activeItem.category}
                </span>
                <h2
                  id="gallery-modal-title"
                  className="font-display text-[18px] font-bold text-white"
                >
                  {activeItem.title}
                </h2>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeModal}
                aria-label="Close media viewer"
                className="flex h-10 w-10 items-center justify-center border border-white/25 text-white hover:border-[#FACC15] hover:text-[#FACC15] cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative bg-black aspect-[16/10] w-full flex items-center justify-center">
              {activeItem.type === "video" ? (
                <video
                  src={activeItem.src}
                  poster={activeItem.poster}
                  controls
                  autoPlay
                  playsInline
                  className="h-full w-full object-contain"
                />
              ) : (
                <Image
                  src={activeItem.src}
                  alt={activeItem.title}
                  fill
                  sizes="100vw"
                  className="object-contain"
                />
              )}
            </div>

            <div className="px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/15">
              <p className="text-[14px] text-zinc-300 text-left">
                {activeItem.caption}
              </p>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex(
                      (activeIndex - 1 + visibleItems.length) %
                        visibleItems.length
                    )
                  }
                  aria-label="Previous gallery item"
                  className="flex h-10 w-10 items-center justify-center border border-white/25 text-white hover:border-[#FACC15] cursor-pointer"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <span className="text-[12px] text-zinc-400 px-2">
                  {activeIndex + 1} / {visibleItems.length}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((activeIndex + 1) % visibleItems.length)
                  }
                  aria-label="Next gallery item"
                  className="flex h-10 w-10 items-center justify-center border border-white/25 text-white hover:border-[#FACC15] cursor-pointer"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
