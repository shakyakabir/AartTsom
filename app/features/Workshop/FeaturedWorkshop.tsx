"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  Calendar,
  UserCheck,
  Flame,
  Package,
  Ticket,
  ArrowRight,
  FileDown,
  Check,
} from "lucide-react";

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
  handleDownloadSyllabus?: () => void;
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
  handleDownloadSyllabus,
}) => {
  const [isDownloading, setIsDownloading] = useState(false);

  const onDownloadClick = () => {
    if (handleDownloadSyllabus) {
      handleDownloadSyllabus();
      return;
    }
    setIsDownloading(true);
    setTimeout(() => setIsDownloading(false), 2500);
  };

  const metadataItems = [
    { label: "Master Faculty", value: faculty, icon: UserCheck },
    { label: "Intensity", value: intensity, icon: Flame },
    { label: "Materials", value: materials, icon: Package },
    { label: "Tuition", value: tuition, icon: Ticket },
  ];

  return (
    <article className="group relative bg-[#fffdfa] rounded-[2rem] p-5 sm:p-8 lg:p-10 border border-[#e6ddd0] shadow-[0_12px_40px_-15px_rgba(44,34,30,0.08)] transition-all duration-300 hover:shadow-[0_20px_50px_-15px_rgba(44,34,30,0.12)] grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
      {/* Image Side */}
      <div className="lg:col-span-6 relative aspect-[5/4] rounded-2xl overflow-hidden bg-[#e5d9c8]">
        <Image
          src={imageSrc}
          alt={title}
          fill
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          sizes="(max-width: 1024px) 100vw, 50vw"
          priority
        />

        {/* Subtle gradient vignette for badge legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-black/20 pointer-events-none" />
        <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-black/10 pointer-events-none" />

        {/* Status Badge */}
        <div className="absolute top-4 left-4">
          <span className="inline-flex items-center gap-2 bg-[#1c1512]/75 backdrop-blur-md text-[#fcf9f5] text-xs px-3.5 py-1.5 rounded-full font-medium tracking-wide border border-white/15 shadow-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#f0653b] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#e65328]" />
            </span>
            {badgeText}
          </span>
        </div>
      </div>

      {/* Content Side */}
      <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
        <div>
          {/* Eyebrow Category & Date */}
          <div className="flex flex-wrap items-center gap-2.5 text-xs font-semibold tracking-[0.12em] uppercase text-[#7a695c] mb-3">
            <span className="text-[#a83d1c] bg-[#a83d1c]/10 px-2.5 py-1 rounded-md">
              {category}
            </span>
            <span className="text-[#cbbba8]">•</span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-[#8a796c]" />
              {dateRange}
            </span>
          </div>

          {/* Title */}
          <h3 className="font-serif text-3xl sm:text-4xl lg:text-[2.6rem] text-[#1c1512] font-normal leading-[1.15] tracking-tight mb-4">
            {title}
          </h3>

          {/* Description */}
          <p className="text-[#594a40] text-sm sm:text-base leading-relaxed font-normal">
            {description}
          </p>
        </div>

        {/* Metadata Specs Box */}
        <div className="bg-[#f6efe6]/80 border border-[#ebe1d3] rounded-2xl p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
          {metadataItems.map(({ label, value, icon: Icon }) => (
            <div key={label} className="flex items-start gap-3">
              <div className="mt-0.5 p-2 rounded-lg bg-white border border-[#e8decb] text-[#a83d1c] shrink-0 shadow-2xs">
                <Icon className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#8a796c]">
                  {label}
                </p>
                <p className="text-xs sm:text-sm font-semibold text-[#241b17] mt-0.5">
                  {value}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="pt-1 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
          <button
            onClick={handleRegister}
            className="group/btn inline-flex items-center justify-center gap-2 bg-[#a83d1c] hover:bg-[#8c3014] active:scale-[0.99] text-white px-6 py-3.5 rounded-xl text-sm font-medium transition-all duration-200 shadow-sm hover:shadow-md cursor-pointer"
          >
            <span>Register Now</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover/btn:translate-x-1" />
          </button>

          <button
            onClick={onDownloadClick}
            className="inline-flex items-center justify-center gap-2 bg-transparent hover:bg-[#f5ede2] text-[#2c221e] border border-[#dcd0c0] px-5 py-3.5 rounded-xl text-sm font-medium transition-colors duration-200 cursor-pointer"
          >
            {isDownloading ? (
              <>
                <Check className="w-4 h-4 text-emerald-700" />
                <span className="text-emerald-800">Syllabus Requested</span>
              </>
            ) : (
              <>
                <FileDown className="w-4 h-4 text-[#736356]" />
                <span>Daily Syllabus (PDF)</span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
};
