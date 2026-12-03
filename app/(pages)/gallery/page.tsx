"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { ChevronDown, RotateCcw, Sparkles } from "lucide-react";
import { galleryItems } from "@/app/features/mock/GalleryData";
import { GalleryCard } from "@/app/components/card/GalleryCard";

const MEDIUM_FILTERS = [
  "All Artworks",
  "Oil Painting",
  "Sketching & Charcoal",
  "Watercolor",
  "Acrylic",
] as const;

const ADDITIONAL_FILTERS = ["1-Week Intensive", "Salon Selects"] as const;

type FilterOption =
  | (typeof MEDIUM_FILTERS)[number]
  | (typeof ADDITIONAL_FILTERS)[number];

export default function GalleryPage() {
  const [selectedFilter, setSelectedFilter] =
    useState<FilterOption>("All Artworks");
  const [showMoreFilters, setShowMoreFilters] = useState(false);
  const moreMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!showMoreFilters) return;

    const handlePointerDown = (event: MouseEvent) => {
      if (
        moreMenuRef.current &&
        !moreMenuRef.current.contains(event.target as Node)
      ) {
        setShowMoreFilters(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setShowMoreFilters(false);
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [showMoreFilters]);

  const filteredItems = useMemo(() => {
    if (selectedFilter === "All Artworks") {
      return galleryItems;
    }

    return galleryItems.filter((item) => {
      const mediumMatch =
        item.medium?.toLowerCase() === selectedFilter.toLowerCase();
      const workshopMatch =
        item.workshop?.toLowerCase() === selectedFilter.toLowerCase();
      const salonMatch =
        selectedFilter === "Salon Selects" &&
        Boolean((item as { isSalonSelect?: boolean }).isSalonSelect);

      return mediumMatch || workshopMatch || salonMatch;
    });
  }, [selectedFilter]);

  const isAdditionalFilterActive = ADDITIONAL_FILTERS.includes(
    selectedFilter as (typeof ADDITIONAL_FILTERS)[number],
  );

  const activeAdditionalLabel = isAdditionalFilterActive
    ? selectedFilter
    : "More";

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,#FFFDF9_0%,#FAF7F2_48%,#F3EDE2_100%)] text-stone-900 selection:bg-amber-900/15 selection:text-stone-950">
      <div className="mx-auto max-w-[1800px] px-4 py-8 sm:px-8 sm:py-12 lg:px-12 xl:px-16">
        {/* Header */}
        <header className="mb-10">
          <div className="mb-4 inline-flex items-center gap-2.5 rounded-full border border-amber-900/15 bg-amber-950/[0.03] px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-amber-900/85">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-800 ring-4 ring-amber-800/15" />
            TSOM Atelier · Art Archive
          </div>

          <div className="flex flex-col justify-between gap-8 border-b border-stone-200/90 pb-9 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <h1 className="font-serif text-4xl font-normal tracking-tight text-stone-900 sm:text-5xl lg:text-6xl">
                The Art Gallery
              </h1>

              <p className="mt-4 max-w-xl text-sm leading-relaxed text-stone-600 sm:text-base sm:leading-7">
                A collection of ideas, experiments, and finished works created
                by our artistic community. Explore the unique perspectives and
                creative journeys of our students.
              </p>
            </div>

            <div className="flex items-center gap-7 self-start rounded-2xl border border-stone-200/80 bg-white/75 px-6 py-4 shadow-xs backdrop-blur-xs lg:self-auto">
              <div>
                <p className="font-serif text-2xl tabular-nums text-stone-900 sm:text-3xl">
                  {filteredItems.length}
                </p>
                <p className="mt-0.5 text-[11px] font-medium uppercase tracking-wider text-stone-500">
                  {selectedFilter === "All Artworks"
                    ? "Total Works"
                    : "Showing"}
                </p>
              </div>

              <div className="h-10 w-px bg-stone-200" />

              <div>
                <p className="font-serif text-2xl tabular-nums text-stone-900 sm:text-3xl">
                  3
                </p>
                <p className="mt-0.5 text-[11px] font-medium uppercase tracking-wider text-stone-500">
                  Annual Salons
                </p>
              </div>
            </div>
          </div>
        </header>

        {/* Filters */}
        <section aria-label="Gallery filters" className="relative z-20 mb-9">
          <div className="flex flex-col justify-between gap-4 xl:flex-row xl:items-center">
            <div className="flex flex-wrap items-center gap-2">
              {MEDIUM_FILTERS.map((filter) => {
                const isActive = selectedFilter === filter;

                return (
                  <button
                    key={filter}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setSelectedFilter(filter)}
                    className={`cursor-pointer rounded-full border px-4 py-2.5 text-xs font-medium transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-900 ${
                      isActive
                        ? "border-stone-900 bg-stone-900 text-stone-50 shadow-sm"
                        : "border-stone-200/90 bg-white/75 text-stone-700 shadow-2xs backdrop-blur-xs hover:border-stone-400 hover:bg-white hover:text-stone-950"
                    }`}
                  >
                    {filter}
                  </button>
                );
              })}

              {/* More Filters */}
              <div ref={moreMenuRef} className="relative">
                <button
                  type="button"
                  aria-expanded={showMoreFilters}
                  aria-haspopup="menu"
                  onClick={() => setShowMoreFilters((prev) => !prev)}
                  className={`flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2.5 text-xs font-medium transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-900 ${
                    isAdditionalFilterActive
                      ? "border-stone-900 bg-stone-900 text-stone-50 shadow-sm"
                      : "border-stone-200/90 bg-white/75 text-stone-700 shadow-2xs backdrop-blur-xs hover:border-stone-400 hover:bg-white hover:text-stone-950"
                  }`}
                >
                  <span>{activeAdditionalLabel}</span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-200 ${
                      showMoreFilters ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {showMoreFilters && (
                  <div
                    role="menu"
                    className="absolute left-0 top-full z-30 mt-2 min-w-52 overflow-hidden rounded-2xl border border-stone-200/90 bg-white/95 p-1.5 shadow-xl ring-1 ring-black/5 backdrop-blur-md"
                  >
                    {ADDITIONAL_FILTERS.map((filter) => {
                      const isSelected = selectedFilter === filter;

                      return (
                        <button
                          key={filter}
                          type="button"
                          role="menuitemradio"
                          aria-checked={isSelected}
                          onClick={() => {
                            setSelectedFilter(filter);
                            setShowMoreFilters(false);
                          }}
                          className={`flex w-full cursor-pointer items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-xs transition-colors ${
                            isSelected
                              ? "bg-stone-900 font-medium text-stone-50"
                              : "text-stone-700 hover:bg-stone-100 hover:text-stone-950"
                          }`}
                        >
                          <span>{filter}</span>
                          {isSelected && (
                            <span className="h-1.5 w-1.5 rounded-full bg-amber-300" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {selectedFilter !== "All Artworks" && (
                <button
                  type="button"
                  onClick={() => setSelectedFilter("All Artworks")}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-2 text-xs font-medium text-amber-900/80 transition-colors hover:bg-amber-950/5 hover:text-amber-950"
                >
                  <RotateCcw className="h-3 w-3" />
                  Reset
                </button>
              )}
            </div>

            {/* Cohort Filter Placeholder */}
            <button
              type="button"
              className="flex w-fit cursor-pointer items-center gap-2 rounded-full border border-stone-200/90 bg-white/75 px-4 py-2.5 text-xs font-medium text-stone-700 shadow-2xs backdrop-blur-xs transition-all duration-200 hover:border-stone-400 hover:bg-white hover:text-stone-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-900"
            >
              <span>All Cohorts</span>
              <ChevronDown className="h-3.5 w-3.5 text-stone-500" />
            </button>
          </div>
        </section>

        {/* Pinterest Masonry Gallery */}
        {filteredItems.length > 0 ? (
          <div className="columns-1 gap-5 sm:columns-2 sm:gap-6 lg:columns-3 xl:columns-4 2xl:columns-5">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                className="mb-5 break-inside-avoid transition-transform duration-300 hover:-translate-y-0.5 sm:mb-6"
              >
                <GalleryCard
                  title={item.title}
                  artist={item.artist}
                  medium={item.medium}
                  workshop={item.workshop}
                  imageUrl={item.imageUrl}
                  className="w-full"
                />
              </div>
            ))}
          </div>
        ) : (
          <div className="flex min-h-72 flex-col items-center justify-center rounded-3xl border border-dashed border-stone-300/90 bg-white/50 px-6 py-12 text-center backdrop-blur-xs">
            <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-full border border-stone-200 bg-white text-stone-600 shadow-2xs">
              <Sparkles className="h-4 w-4" />
            </div>

            <h2 className="font-serif text-2xl text-stone-900">
              No artworks in {selectedFilter}
            </h2>

            <p className="mt-2 max-w-sm text-sm text-stone-500">
              There aren&apos;t any pieces matching that selection right now.
              Try another medium or view the full archive.
            </p>

            <button
              type="button"
              onClick={() => setSelectedFilter("All Artworks")}
              className="mt-5 cursor-pointer rounded-full bg-stone-900 px-5 py-2.5 text-xs font-medium text-stone-50 shadow-sm transition-all duration-200 hover:bg-stone-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-900"
            >
              View all artworks
            </button>
          </div>
        )}

        {/* Footer */}
        <footer className="mt-16 border-t border-stone-200/80 pt-7 text-center">
          <p className="font-serif text-sm italic text-stone-500">
            Celebrating creativity, one artwork at a time.
          </p>
        </footer>
      </div>
    </main>
  );
}
