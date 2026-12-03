"use client";

import React, { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Flame,
  Clock,
  Sparkles,
  Award,
  RotateCcw,
  X,
} from "lucide-react";
import CourseCaseStudy from "@/app/components/card/CourseCaseStudy";
import ProgramCard from "@/app/components/card/ProgramCard";
import { FeaturedWorkshop } from "@/app/features/Workshop/FeaturedWorkshop";
import BookModal from "@/app/components/modal/BookModal";
import { programsData } from "@/app/features/mock/ProgramCardData";

const filterCategories = [
  { label: "All Workshops", match: "All" },
  { label: "Classical Oil", match: "Oil" },
  { label: "Watercolor & Gouache", match: "Watercolor" },
  { label: "Traditional Gilding", match: "Gilding" },
  { label: "Youth Intensive (12–16)", match: "Youth" },
];

export default function Workshop() {
  const [activeFilter, setActiveFilter] = useState<string>("All");
  const [showBooking, setShowBooking] = useState<boolean>(false);

  // Close booking modal on Escape & lock background scroll
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setShowBooking(false);
    };

    if (showBooking) {
      document.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [showBooking]);

  const filteredPrograms = useMemo(() => {
    if (activeFilter === "All") return programsData;
    const term = activeFilter.toLowerCase();
    return programsData.filter(
      (program) =>
        program.category?.toLowerCase().includes(term) ||
        program.title?.toLowerCase().includes(term) ||
        program.ageRange?.toLowerCase().includes(term),
    );
  }, [activeFilter]);

  return (
    <section className="relative overflow-hidden bg-[#fcf9f5] text-[#2c221e] py-12 sm:py-20 px-4 sm:px-8 lg:px-12 antialiased selection:bg-[#a83d1c] selection:text-white">
      {/* Subtle Ambient Glow */}
      <div className="absolute -top-24 left-1/3 w-[28rem] h-[28rem] bg-[#f2e2d2] rounded-full blur-3xl opacity-50 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto space-y-14 sm:space-y-16">
        {/* Editorial Split Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end border-b border-[#e6ddd0] pb-10">
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#f5ece2] border border-[#e6d7c6] text-[11px] font-bold uppercase tracking-[0.12em] text-[#a83d1c]">
              <Flame className="w-3.5 h-3.5" />
              <span>Short-Course Intensives</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#1c1512] font-normal tracking-tight leading-[1.08]">
              Immersive <span className="italic text-[#a83d1c]">1-Week</span>{" "}
              Art Workshops
            </h1>

            <p className="text-[#594a40] text-sm sm:text-base lg:text-lg leading-relaxed max-w-2xl font-normal">
              Focused single-day and five-day studio intensives built for rapid
              breakthroughs in alla prima oil portraiture, egg tempera gilding,
              plein air gouache, and classical draftsmanship.
            </p>
          </div>

          {/* Right Format Summary Box */}
          <div className="lg:col-span-5">
            <div className="bg-[#f7f2eb] border border-[#e6ddd0] rounded-2xl p-5 sm:p-6 space-y-3.5 shadow-2xs">
              <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#8a796c]">
                The Intensive Experience
              </p>
              <div className="space-y-3 text-xs sm:text-sm text-[#3d312a]">
                <div className="flex items-center gap-2.5">
                  <span className="p-1.5 rounded-lg bg-[#fffdfa] border border-[#e6ddd0] text-[#a83d1c] shrink-0">
                    <Clock className="w-4 h-4" />
                  </span>
                  <span>30–35 hours of guided studio practice</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="p-1.5 rounded-lg bg-[#fffdfa] border border-[#e6ddd0] text-[#a83d1c] shrink-0">
                    <Sparkles className="w-4 h-4" />
                  </span>
                  <span>Raw mineral pigments, panels &amp; tools supplied</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="p-1.5 rounded-lg bg-[#fffdfa] border border-[#e6ddd0] text-[#a83d1c] shrink-0">
                    <Award className="w-4 h-4" />
                  </span>
                  <span>Visiting master faculty &amp; studio critique</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Flagship Featured Workshop */}
        <div className="space-y-5">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#a83d1c]">
              Flagship Master Intensive
            </span>
            <span className="text-xs text-[#736356]">
              Limited cohort • North-lit main atelier
            </span>
          </div>

          <FeaturedWorkshop
            badgeText="Registration Open • Only 2 Seats Left"
            category="FLAGSHIP MASTER INTENSIVE"
            dateRange="May 19 – May 23, 2025"
            title="Venetian Alla Prima & Light Scumbling Intensive"
            description="A rigorous week-long program modeled after 16th-century Venetian master methods. Students explore pigment grinding, mid-tone wet-on-wet construction, and luminous scumbling under warm north-studio light."
            imageSrc="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRq_fKM_Z8qF_UVCpkM8OnS5Jz5IW_qaziFrbk1OIm2nA&s=10"
            faculty="Dr. Beatrice Castiglione"
            intensity="35 Hours Hands-On"
            materials="All Materials Included"
            tuition="$890 (All-Inclusive)"
            handleRegister={() => setShowBooking(true)}
          />
        </div>

        {/* Previous Workshop Case Study Section */}
        <div className="pt-8 border-t border-[#e6ddd0]">
          <CourseCaseStudy />
        </div>
      </div>

      {/* Registration Modal */}
      {showBooking && (
        <div
          onClick={() => setShowBooking(false)}
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1c1512]/55 backdrop-blur-sm p-4 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-[1.75rem] bg-[#fffdfa] border border-[#e6ddd0] p-6 sm:p-8 shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setShowBooking(false)}
              aria-label="Close registration modal"
              className="absolute top-5 right-5 p-2 rounded-full text-[#736356] hover:text-[#1c1512] hover:bg-[#f5ede2] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <BookModal handleOnClose={() => setShowBooking(false)} />
          </div>
        </div>
      )}
    </section>
  );
}
