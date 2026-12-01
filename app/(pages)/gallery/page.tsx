"use client";

import React, { useMemo, useState } from "react";
import { ChevronDown } from "lucide-react";
import { galleryItems } from "@/app/features/mock/GalleryData";
import { GalleryCard } from "@/app/components/card/GalleryCard";

const mediumFilters = [
  "All Artworks",
  "Oil Painting",
  "Sketching & Charcoal",
  "Watercolor",
  "Acrylic",
];

const additionalFilters = ["1-Week Intensive", "Salon Selects"];

export default function GalleryPage() {
  const [selectedMedium, setSelectedMedium] = useState("All Artworks");
  const [showMoreFilters, setShowMoreFilters] = useState(false);

  return (
    <main className="min-h-screen bg-[#FAF7F2] text-stone-900">
      {" "}
      <div className="mx-auto max-w-[1800px] px-4 py-8 sm:px-8 sm:py-10 lg:px-12 xl:px-16">
        {/* Header */}{" "}
        <header className="mb-8">
          {" "}
          <div className="mb-3 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-amber-900/80">
            {" "}
            <span className="h-1.5 w-1.5 rounded-full bg-amber-800" />
            TSOM Atelier · Art Archive{" "}
          </div>
          <div className="flex flex-col justify-between gap-6 border-b border-stone-200 pb-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <h1 className="font-serif text-4xl font-normal tracking-tight sm:text-5xl lg:text-6xl">
                The Art Gallery
              </h1>

              <p className="mt-4 max-w-xl text-sm leading-7 text-stone-600 sm:text-base">
                A collection of ideas, experiments, and finished works created
                by our artistic community. Explore the unique perspectives and
                creative journeys of our students.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-6">
              <div>
                <p className="font-serif text-2xl">412</p>
                <p className="text-xs text-stone-500">Artworks</p>
              </div>

              <div className="h-10 w-px bg-stone-200" />

              <div>
                <p className="font-serif text-2xl">3</p>
                <p className="text-xs text-stone-500">Annual Salons</p>
              </div>
            </div>
          </div>
        </header>
        {/* Filters */}
        <section className="relative z-20 mb-8">
          <div className="flex flex-col justify-between gap-4 xl:flex-row xl:items-center">
            <div className="flex flex-wrap items-center gap-2">
              {mediumFilters.map((filter) => {
                const isActive = selectedMedium === filter;

                return (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setSelectedMedium(filter)}
                    className={`rounded-full border px-4 py-2.5 text-xs font-medium transition-all duration-200 ${
                      isActive
                        ? "border-stone-900 bg-stone-900 text-white"
                        : "border-stone-200 bg-white/70 text-stone-700 hover:border-stone-400 hover:bg-white"
                    }`}
                  >
                    {filter}
                  </button>
                );
              })}

              {/* More Filters */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setShowMoreFilters((prev) => !prev)}
                  aria-expanded={showMoreFilters}
                  className={`flex items-center gap-2 rounded-full border px-4 py-2.5 text-xs font-medium transition-colors ${
                    additionalFilters.includes(selectedMedium)
                      ? "border-stone-900 bg-stone-900 text-white"
                      : "border-stone-200 bg-white/70 text-stone-700 hover:bg-white"
                  }`}
                >
                  More
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform ${
                      showMoreFilters ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {showMoreFilters && (
                  <div className="absolute left-0 top-full mt-2 min-w-48 overflow-hidden rounded-2xl border border-stone-200 bg-white p-1.5 shadow-xl">
                    {additionalFilters.map((filter) => (
                      <button
                        key={filter}
                        type="button"
                        onClick={() => {
                          setSelectedMedium(filter);
                          setShowMoreFilters(false);
                        }}
                        className={`block w-full rounded-xl px-3 py-2.5 text-left text-xs transition-colors ${
                          selectedMedium === filter
                            ? "bg-stone-100 font-semibold text-stone-900"
                            : "text-stone-600 hover:bg-stone-50"
                        }`}
                      >
                        {filter}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Cohort Filter Placeholder */}
            <button
              type="button"
              className="flex w-fit items-center gap-2 rounded-full border border-stone-200 bg-white/70 px-4 py-2.5 text-xs font-medium text-stone-700 transition-colors hover:bg-white"
            >
              All Cohorts
              <ChevronDown className="h-3.5 w-3.5" />
            </button>
          </div>
        </section>
        {/* Pinterest Masonry Gallery */}
        {galleryItems.length > 0 ? (
          <div className="columns-1 gap-5 sm:columns-2 lg:columns-3 xl:columns-4 2xl:columns-5">
            {galleryItems.map((item) => (
              <div key={item.id} className="mb-5 break-inside-avoid">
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
          <div className="flex min-h-64 flex-col items-center justify-center rounded-3xl border border-dashed border-stone-300 text-center">
            <h2 className="font-serif text-2xl">No artworks found</h2>

            <p className="mt-2 text-sm text-stone-500">
              Try selecting a different category.
            </p>

            <button
              type="button"
              onClick={() => setSelectedMedium("All Artworks")}
              className="mt-4 rounded-full bg-stone-900 px-5 py-2.5 text-xs font-medium text-white transition-colors hover:bg-stone-700"
            >
              View all artworks
            </button>
          </div>
        )}
        {/* Footer */}
        <footer className="mt-12 border-t border-stone-200 pt-6 text-center">
          <p className="text-xs tracking-wide text-stone-500">
            Celebrating creativity, one artwork at a time.
          </p>
        </footer>
      </div>
    </main>
  );
}
