"use client";

import React from "react";
import Image from "next/image";

export interface FeaturedWorkshopProps {
  badgeText: string;
  category: string;
  dateRange: string;
  title: string;
  description: string;
  imageSrc: string;
  faculty: string;
  intensity: string;
  materials: string;
  tuition: string;
  handleRegister?: () => void;
}

export const FeaturedWorkshop: React.FC<FeaturedWorkshopProps> = ({
  badgeText,
  category,
  dateRange,
  title,
  description,
  imageSrc,
  faculty,
  intensity,
  materials,
  tuition,
  handleRegister,
}) => {
  const handleDownloadSyllabus = () => {
    alert("Downloading PDF...");
  };

  return (
    <div className="bg-white rounded-3xl p-6 lg:p-8 border border-[#eae2d5] shadow-xs grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
      {/* Image Side */}
      <div className="lg:col-span-6 relative aspect-[4/3] rounded-2xl overflow-hidden bg-[#e0d3c1]">
        <Image
          src={imageSrc}
          alt={title}
          fill
          className="object-cover"
          sizes="(max-width: 1024px) 100vw, 50vw"
          priority
        />

        <div className="absolute top-4 left-4">
          <span className="inline-flex items-center gap-1.5 bg-black/60 backdrop-blur-md text-white text-xs px-3.5 py-1.5 rounded-full font-medium border border-white/20">
            <span className="w-1.5 h-1.5 rounded-full bg-[#e65328]" />
            {badgeText}
          </span>
        </div>
      </div>

      {/* Content Side */}
      <div className="lg:col-span-6 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-2 text-xs font-medium tracking-wide uppercase text-[#736356] mb-2">
            <span className="text-[#a83d1c] font-semibold">{category}</span>
            <span>•</span>
            <span>{dateRange}</span>
          </div>

          <h3 className="font-serif text-2xl sm:text-3xl lg:text-4xl text-[#1c1512] font-normal leading-snug mb-4">
            {title}
          </h3>

          <p className="text-[#594a40] text-sm sm:text-base leading-relaxed mb-6 font-normal">
            {description}
          </p>

          <div className="bg-[#f7f2eb] rounded-xl p-4 sm:p-5 grid grid-cols-2 gap-y-4 gap-x-6 mb-6">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#8a796c] mb-0.5">
                Master Faculty
              </p>
              <p className="text-xs sm:text-sm font-semibold text-[#2c221e]">
                {faculty}
              </p>
            </div>

            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#8a796c] mb-0.5">
                Intensity
              </p>
              <p className="text-xs sm:text-sm font-semibold text-[#2c221e]">
                {intensity}
              </p>
            </div>

            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#8a796c] mb-0.5">
                Materials
              </p>
              <p className="text-xs sm:text-sm font-semibold text-[#2c221e]">
                {materials}
              </p>
            </div>

            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#8a796c] mb-0.5">
                Tuition
              </p>
              <p className="text-xs sm:text-sm font-semibold text-[#2c221e]">
                {tuition}
              </p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-4">
          <button
            onClick={handleRegister}
            className="bg-[#a83d1c] hover:bg-[#882e12] text-white px-5 py-3 rounded-xl text-xs sm:text-sm font-medium transition-colors shadow-xs cursor-pointer"
          >
            Register Now
          </button>

          <button
            onClick={handleDownloadSyllabus}
            className="text-[#2c221e] hover:text-[#a83d1c] text-xs sm:text-sm font-medium transition-colors underline-offset-4 hover:underline cursor-pointer"
          >
            Download Daily Syllabus PDF
          </button>
        </div>
      </div>
    </div>
  );
};
