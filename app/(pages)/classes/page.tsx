"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  Sparkles,
  RotateCcw,
  Search,
  X,
  Users,
  Palette,
  CalendarCheck,
  ArrowRight,
} from "lucide-react";
import ProgramCard from "@/app/components/card/ProgramCard";
import { programsData } from "@/app/features/mock/ProgramCardData";

const Classes = () => {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const categories = ["All", "Oil Painting", "Drawing", "Watercolor"];

  // Count classes per category for badge display
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: programsData.length };
    categories.slice(1).forEach((cat) => {
      counts[cat] = programsData.filter((p) =>
        p.category?.toLowerCase().includes(cat.toLowerCase()),
      ).length;
    });
    return counts;
  }, []);

  const filteredPrograms = useMemo(() => {
    return programsData.filter((program) => {
      const matchesCategory =
        activeCategory === "All" ||
        program.category?.toLowerCase().includes(activeCategory.toLowerCase());

      const query = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !query ||
        program.title?.toLowerCase().includes(query) ||
        program.description?.toLowerCase().includes(query) ||
        program.instructor?.toLowerCase().includes(query) ||
        program.category?.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const resetFilters = () => {
    setActiveCategory("All");
    setSearchQuery("");
  };

  return (
    <section className="relative overflow-hidden bg-[#fcf9f5] text-[#2c221e] py-12 sm:py-20 px-4 sm:px-8 lg:px-12 antialiased selection:bg-[#a83d1c] selection:text-white">
      {/* Subtle Ambient Background Glow */}
      <div className="absolute -top-24 right-1/4 w-96 h-96 bg-[#f2e2d2] rounded-full blur-3xl opacity-50 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto space-y-12">
        {/* Editorial Split Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end border-b border-[#e6ddd0] pb-10">
          {/* Left Title & Intro */}
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#f5ece2] border border-[#e6d7c6] text-[11px] font-bold uppercase tracking-[0.12em] text-[#a83d1c]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Studio Classes • Open Enrollment</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#1c1512] font-normal tracking-tight leading-[1.08]">
              Step-by-Step{" "}
              <span className="italic text-[#a83d1c]">Fine Art</span> Classes
            </h1>

            <p className="text-[#594a40] text-sm sm:text-base lg:text-lg leading-relaxed max-w-2xl font-normal">
              Learn at your own pace with hands-on studio guidance. Start with
              simple drawing skills and grow into oil painting, watercolor, and
              portrait work.
            </p>
          </div>

          {/* Right Studio Highlights Card */}
          <div className="lg:col-span-5">
            <div className="bg-[#f7f2eb] border border-[#e6ddd0] rounded-2xl p-5 sm:p-6 space-y-3.5 shadow-2xs">
              <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#8a796c]">
                Included With Every Class
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-3 text-xs sm:text-sm text-[#3d312a]">
                <div className="flex items-center gap-2.5">
                  <span className="p-1.5 rounded-lg bg-[#fffdfa] border border-[#e6ddd0] text-[#a83d1c] shrink-0">
                    <Users className="w-4 h-4" />
                  </span>
                  <span>Small groups (max 8 students)</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="p-1.5 rounded-lg bg-[#fffdfa] border border-[#e6ddd0] text-[#a83d1c] shrink-0">
                    <Palette className="w-4 h-4" />
                  </span>
                  <span>Easels, brushes &amp; studio supplies ready</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="p-1.5 rounded-lg bg-[#fffdfa] border border-[#e6ddd0] text-[#a83d1c] shrink-0">
                    <CalendarCheck className="w-4 h-4" />
                  </span>
                  <span>Beginner-friendly, join any month</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Filter & Search Toolbar */}
        <div className="space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            {/* Subject Pills */}
            <div
              role="tablist"
              aria-label="Filter classes by subject"
              className="inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl sm:rounded-full bg-[#f4ece2] border border-[#e6d7c6] w-fit"
            >
              {categories.map((category) => {
                const isSelected = activeCategory === category;
                const count = categoryCounts[category] ?? 0;

                return (
                  <button
                    key={category}
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveCategory(category)}
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer ${
                      isSelected
                        ? "bg-[#1c1512] text-[#fffdfa] shadow-xs"
                        : "text-[#5e4e42] hover:text-[#1c1512] hover:bg-[#fffdfa]/70"
                    }`}
                  >
                    <span>{category}</span>
                    <span
                      className={`text-[11px] px-1.5 py-0.2 rounded-full ${
                        isSelected
                          ? "bg-white/15 text-[#f5ece2]"
                          : "bg-[#e7dccf] text-[#6e5d52]"
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Search Input */}
            <div className="relative w-full lg:w-72">
              <Search className="w-4 h-4 text-[#8a796c] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search class or teacher..."
                aria-label="Search classes"
                className="w-full pl-10 pr-9 py-2.5 rounded-full bg-[#fffdfa] border border-[#e2d6c7] text-xs sm:text-sm text-[#1c1512] placeholder:text-[#9c897a] focus:outline-none focus:border-[#a83d1c] focus:ring-2 focus:ring-[#a83d1c]/15 transition-all"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8a796c] hover:text-[#1c1512] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Active Results Status Bar */}
          <div className="flex items-center justify-between text-xs sm:text-sm text-[#736356]">
            <p>
              Showing{" "}
              <span className="font-semibold text-[#1c1512]">
                {filteredPrograms.length}
              </span>{" "}
              {filteredPrograms.length === 1 ? "class" : "classes"}
              {activeCategory !== "All" && (
                <>
                  {" "}
                  in{" "}
                  <span className="font-semibold text-[#a83d1c]">
                    {activeCategory}
                  </span>
                </>
              )}
            </p>

            {(activeCategory !== "All" || searchQuery) && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#a83d1c] hover:text-[#862d12] transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset filters</span>
              </button>
            )}
          </div>
        </div>

        {/* Classes Grid */}
        {filteredPrograms.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8">
            {filteredPrograms.map((program) => (
              <ProgramCard key={program.id} {...program} />
            ))}
          </div>
        ) : (
          <div className="bg-[#f7f2eb] border border-[#e6ddd0] rounded-3xl p-12 sm:p-16 text-center space-y-4">
            <p className="font-serif text-2xl sm:text-3xl text-[#1c1512]">
              No matching classes found
            </p>
            <p className="text-sm text-[#6e5d52] max-w-md mx-auto leading-relaxed">
              Try another keyword or switch back to all subjects to view our
              full studio schedule.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#a83d1c] hover:bg-[#8c3014] text-white text-xs sm:text-sm font-medium transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Show All Classes</span>
            </button>
          </div>
        )}

        {/* Helpful Studio Guidance Strip */}
        <div className="bg-[#f4ece2] border border-[#e3d5c5] rounded-[1.75rem] p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-xl">
            <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#a83d1c]">
              Not Sure Where to Begin?
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl text-[#1c1512] font-normal">
              Visit the studio for a free 30-minute chat
            </h2>
            <p className="text-xs sm:text-sm text-[#594a40] leading-relaxed">
              Meet our teachers, see student work in person, and find the right
              starting class for your skill level.
            </p>
          </div>

          <Link
            href="/workshop"
            className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#1c1512] hover:bg-[#332722] text-[#fffdfa] text-xs sm:text-sm font-medium transition-colors shrink-0"
          >
            <span>Try a 1-Week Workshop</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Classes;
