"use client";

import React, { useState } from "react";
import { ArrowRight, Award, MapPin, Sparkles } from "lucide-react";
import Button from "../../components/ui/Button";

const HeroSection = () => {
  const [activeTab, setActiveTab] = useState<"classes" | "intensives">(
    "classes",
  );

  return (
    <section className="relative overflow-hidden bg-[#fcf9f5] text-[#2c221e] antialiased selection:bg-[#a83d1c] selection:text-white pt-10 pb-20 sm:pt-14 sm:pb-28 lg:py-24 border-b border-[#ebe1d3]">
      {/* Background Decorative Ambient Glows */}
      <div className="absolute -top-24 right-1/4 w-[28rem] h-[28rem] bg-[#f2e2d2] rounded-full blur-3xl opacity-55 pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-80 h-80 bg-[#eadbd0] rounded-full blur-3xl opacity-45 pointer-events-none" />

      {/* Main Aligned Container */}
      <div className="relative max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-10 items-center">
          {/* Left Column: Editorial Copy & Actions */}
          <div className="lg:col-span-6 space-y-7 max-w-2xl">
            {/* Top Pill Badge */}
            <div className="inline-flex flex-wrap items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#f5ece2] border border-[#e6d7c6] text-xs font-medium text-[#5c4a3e] tracking-wide shadow-2xs">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#a83d1c] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#a83d1c]" />
              </span>
              <span className="font-bold text-[#a83d1c] uppercase tracking-[0.12em] text-[11px]">
                Spring &amp; Summer Term Open
              </span>
              <span className="text-[#bca999]">•</span>
              <span className="text-[#594a40] font-medium">Ages 8 to 80+</span>
            </div>

            {/* Display Heading */}
            <h1 className="font-serif text-5xl sm:text-6xl lg:text-[4.35rem] tracking-tight text-[#1c1512] font-normal leading-[1.06]">
              Learn. Create.
              <span className="block italic text-[#a83d1c] mt-1">Express.</span>
            </h1>

            {/* Description Text */}
            <p className="text-[#594a40] text-base sm:text-lg leading-relaxed font-normal max-w-xl">
              Discover your creativity through painting, sketching, watercolor,
              traditional Paubha, and contemporary mixed media in the sacred
              light and living heritage of the Kathmandu Valley.
            </p>

            {/* CTA Buttons Row */}
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <Button
                variant="primary"
                size="md"
                onClick={() => setActiveTab("classes")}
                icon={
                  <ArrowRight className="w-4 h-4 ml-1 transition-transform duration-200 group-hover:translate-x-1" />
                }
                className="group"
              >
                Explore Classes
              </Button>
              <Button
                variant="secondary"
                size="md"
                onClick={() => setActiveTab("intensives")}
              >
                View 1-Week Intensives
              </Button>
            </div>

            {/* Subtle Studio Credentials Footer */}
            <div className="pt-4 border-t border-[#e8ded0] flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#6e5d52]">
              <div className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#a83d1c]" />
                <span>Kathmandu Valley Ateliers</span>
              </div>
              <div className="inline-flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#a83d1c]" />
                <span>Small Cohorts • Mineral &amp; Archival Materials</span>
              </div>
            </div>
          </div>

          {/* Right Column: Layered Studio Canvas Showcase */}
          <div className="lg:col-span-6 relative flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[490px]">
              {/* Top Right Floating Guild Badge */}
              <div className="absolute -top-4 right-3 sm:-right-4 z-20 bg-[#fffdfa]/95 backdrop-blur-md px-3.5 py-2 rounded-full border border-[#e3d5c5] shadow-md flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-[#a83d1c]/10 flex items-center justify-center text-[#a83d1c]">
                  <Award className="w-3.5 h-3.5" />
                </div>
                <span className="text-xs font-semibold text-[#2c221e] tracking-tight">
                  Atelier Guild Certified
                </span>
              </div>

              {/* Main Canvas Frame */}
              <div className="relative bg-[#fffdfa] p-3 sm:p-4 rounded-[2rem] shadow-[0_24px_60px_-15px_rgba(44,34,30,0.16)] border border-[#e3d5c5] transition-transform duration-500 hover:scale-[1.01]">
                <div className="relative aspect-[4/4.2] w-full rounded-[1.4rem] overflow-hidden group bg-[#e5d9c8]">
                  <img
                    src="https://imgv3.fotor.com/images/slider-image/Goart-scenic-picture-after-photo-to-painting-pc.jpg"
                    alt="Fine Art Studio Atelier"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />

                  {/* Vignette & Inner Frame */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1c1512]/80 via-[#1c1512]/15 to-black/15 pointer-events-none" />
                  <div className="absolute inset-0 rounded-[1.4rem] ring-1 ring-inset ring-black/10 pointer-events-none" />

                  {/* Inner Studio Tag */}
                  <div className="absolute top-4 left-4 z-10">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1c1512]/60 backdrop-blur-md border border-white/20 text-[#fcf9f5] text-[11px] font-semibold tracking-[0.12em] uppercase">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#f0653b]" />
                      Main Studio
                    </div>
                  </div>

                  {/* Bottom Studio Caption */}
                  <div className="absolute bottom-5 left-5 right-5 z-10 text-[#fcf9f5]">
                    <p className="text-[11px] uppercase tracking-[0.14em] text-[#e8d9c8] font-medium mb-1">
                      North-Lit Teaching Atelier
                    </p>
                    <p className="font-serif text-lg sm:text-xl leading-snug">
                      Classical Observation &amp; Traditional Paubha Craft
                    </p>
                  </div>
                </div>
              </div>

              {/* Floating Top-Left Residency Card */}
              <div className="hidden sm:flex items-center gap-3 absolute top-16 -left-8 z-30 bg-[#fffdfa]/95 backdrop-blur-md p-2.5 pr-4 rounded-2xl shadow-[0_14px_34px_-10px_rgba(28,21,18,0.18)] border border-[#e6ddd0] max-w-[265px] transition-transform duration-300 hover:-translate-y-0.5">
                <div className="relative w-12 h-12 rounded-xl overflow-hidden shrink-0 border border-[#ebe1d3]">
                  <img
                    src="https://imgv3.fotor.com/images/slider-image/Goart-scenic-picture-after-photo-to-painting-pc.jpg"
                    alt="Pigment Apothecary Kit"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <span className="block text-[10px] font-bold text-[#a83d1c] uppercase tracking-[0.1em]">
                    Autumn Residency 2026
                  </span>
                  <h4 className="text-xs font-semibold text-[#1c1512] truncate mt-0.5">
                    Open Enrollment
                  </h4>
                  <p className="text-[11px] text-[#736356] truncate">
                    Limited to 10 fellows
                  </p>
                </div>
              </div>

              {/* Floating Bottom-Left Framed Detail Inset */}
              <div className="hidden sm:block absolute -bottom-7 -left-6 z-30 bg-[#fffdfa] p-2 rounded-2xl shadow-[0_16px_36px_-10px_rgba(28,21,18,0.2)] border border-[#e3d5c5] w-44 transition-transform duration-300 hover:-translate-y-0.5">
                <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden">
                  <img
                    src="https://imgv3.fotor.com/images/slider-image/Goart-scenic-picture-after-photo-to-painting-pc.jpg"
                    alt="Pigment Study Detail"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="px-1.5 pt-2 pb-0.5 flex items-center justify-between">
                  <span className="text-[10px] font-semibold text-[#2c221e]">
                    Mineral Pigments
                  </span>
                  <span className="text-[10px] text-[#a83d1c] font-bold">
                    01 / 04
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
