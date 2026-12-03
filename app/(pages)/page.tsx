"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight, X } from "lucide-react";

import HeroSection from "../features/hero/HeroSection";
import { FeaturedWorkshop } from "../features/Workshop/FeaturedWorkshop";
import ProgramCard from "../components/card/ProgramCard";
import { GalleryCard } from "../components/card/GalleryCard";
import BookModal from "../components/modal/BookModal";
import WorksShops from "../features/Workshop/cards/card";

import { programsData } from "../features/mock/ProgramCardData";
import { galleryItems } from "../features/mock/GalleryData";

const HomePage = () => {
  const [showBooking, setShowBooking] = useState(false);

  const onHandleRegister = () => {
    setShowBooking(true);
  };

  // Close modal on Escape key press & lock body scroll while open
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

  return (
    <main className="bg-[#fcf9f5] text-[#2c221e] antialiased selection:bg-[#a83d1c] selection:text-white">
      {/* Hero */}
      <HeroSection />

      {/* Featured Upcoming Workshop */}
      <section className="py-20 sm:py-24 px-6 sm:px-10 lg:px-16">
        <div className="max-w-7xl mx-auto space-y-10">
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#e6ddd0] pb-6">
            <div className="space-y-1.5">
              <span className="inline-block text-[11px] font-bold uppercase tracking-[0.14em] text-[#a83d1c]">
                Short-Course Intensive
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#1c1512] font-normal tracking-tight">
                Featured Upcoming Workshops
              </h2>
            </div>

            <Link
              href="/workshops"
              className="group inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#a83d1c] hover:text-[#862d12] transition-colors self-start md:self-auto"
            >
              <span>Explore All Workshops</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>

          {/* Featured Card */}
          <FeaturedWorkshop
            badgeText="Registration Open • Only 4 Seats Left"
            category="FEATURED IMMERSION"
            dateRange="May 19 – May 23, 2025"
            title="Renaissance Pigment Grinding & Glazing Masterclass"
            description="Step back into the bottegas of Florence. Hand-mull raw mineral ores into luminous tempera and oil glazes under master studio guidance."
            imageSrc="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_WtRhOUD33Bz4ySx_qfRumZcAfWU-aGuJ6XiYekh7VA&s=10"
            faculty="Dr. Beatrice Castiglione"
            intensity="35 Hours Hands-On"
            materials="100% Raw Minerals Provided"
            tuition="$890 (All-Inclusive)"
            handleRegister={onHandleRegister}
          />
        </div>
      </section>

      {/* Featured Classes Catalog */}
      <section className="bg-[#f7f2eb] border-y border-[#ebe1d3] py-20 sm:py-24 px-6 sm:px-10 lg:px-16">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6 border-b border-[#e4d9ca] pb-6">
            <div className="space-y-1.5">
              <span className="inline-block text-[11px] font-bold text-[#a83d1c] uppercase tracking-[0.14em]">
                Academic Catalog
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#1c1512] font-normal tracking-tight">
                Featured Classes
              </h2>
            </div>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-6">
              <span className="text-xs sm:text-sm text-[#736356]">
                Rolling admissions by skill portfolio
              </span>
              <Link
                href="/classes"
                className="group inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#a83d1c] hover:text-[#862d12] transition-colors"
              >
                <span>Explore All 12 Courses</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          {/* Responsive Program Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8">
            {programsData.map((program) => (
              <ProgramCard key={program.id} {...program} />
            ))}
          </div>
        </div>
      </section>

      {/* Studio Gallery Masonry */}
      <section className="py-20 sm:py-24 px-6 sm:px-10 lg:px-16">
        <div className="max-w-7xl mx-auto space-y-12">
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#e6ddd0] pb-6">
            <div className="space-y-1.5">
              <span className="inline-block text-[11px] font-bold uppercase tracking-[0.14em] text-[#a83d1c]">
                Student &amp; Faculty Archive
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#1c1512] font-normal tracking-tight">
                From Our Gallery
              </h2>
            </div>

            <p className="text-xs sm:text-sm text-[#6e5d52] max-w-md leading-relaxed">
              Selected studies, mineral pigments, and finished works produced
              inside our ateliers.
            </p>
          </div>

          {/* Masonry Grid */}
          {galleryItems.length > 0 && (
            <div className="columns-1 gap-6 sm:columns-2 lg:columns-3 xl:columns-4">
              {galleryItems.map((item) => (
                <div key={item.id} className="mb-6 break-inside-avoid">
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
          )}
        </div>
      </section>

      {/* Workshops Section */}
      <section className="bg-[#f7f2eb] border-t border-[#ebe1d3] py-20 sm:py-24 px-6 sm:px-10 lg:px-16">
        <div className="max-w-7xl mx-auto">
          <WorksShops />
        </div>
      </section>

      {/* Booking Modal */}
      {showBooking && (
        <div
          onClick={() => setShowBooking(false)}
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1c1512]/55 backdrop-blur-sm p-4 sm:p-6 animate-in fade-in duration-200"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-[1.75rem] bg-[#fffdfa] border border-[#e6ddd0] p-6 sm:p-8 shadow-2xl"
          >
            <button
              onClick={() => setShowBooking(false)}
              aria-label="Close booking modal"
              className="absolute top-5 right-5 p-2 rounded-full text-[#736356] hover:text-[#1c1512] hover:bg-[#f5ede2] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <BookModal handleOnClose={() => setShowBooking(false)} />
          </div>
        </div>
      )}
    </main>
  );
};

export default HomePage;
