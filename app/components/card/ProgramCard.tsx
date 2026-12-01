"use client";
import React from "react";
import Image from "next/image";
import { Clock, User, ArrowRight } from "lucide-react";

export interface ProgramCardProps {
  id?: string;
  image: string;
  category: string;
  title: string;
  description: string;
  ageRange: string;
  format: string;
  duration: string;
  price: string;
  schedule: string;
  instructor: string;
  materials: string;
  href?: string;
}

const ProgramCard: React.FC<ProgramCardProps> = ({
  image,
  category,
  title,
  description,
  ageRange,
  format,
  duration,
  price,
  schedule,
  instructor,
  materials,
  href = "#",
}) => {
  return (
    <div className="group flex flex-col bg-[#f0e8de] rounded-[24px] p-4 sm:p-5 border border-[#e2d6c7] shadow-sm hover:shadow-md transition-all duration-300">
      {/* Upper Image Container */}
      <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] rounded-[18px] overflow-hidden bg-[#e0d3c1]">
        <Image
          src={image}
          alt={title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 z-10 flex flex-wrap items-center gap-2">
          <span className="px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-md text-[11px] font-semibold text-[#3d312a] border border-white/40">
            {ageRange}
          </span>
          <span className="px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-md text-[11px] font-medium text-[#5e4e42] border border-white/40">
            {format}
          </span>
        </div>

        {/* Bottom Duration Badge */}
        <div className="absolute bottom-3 right-3 z-10">
          <span className="px-3 py-1 rounded-lg bg-[#221c19]/80 backdrop-blur-md text-[11px] font-medium text-stone-200">
            {duration}
          </span>
        </div>
      </div>

      {/* Lower Content Box */}
      <div className="flex flex-col flex-1 pt-5 px-1 pb-1">
        {/* Category & Pricing Header */}
        <div className="flex items-center justify-between gap-2 mb-2">
          <span className="text-[11px] font-bold text-[#b83b14] uppercase tracking-wider">
            {category}
          </span>
          <span className="text-xs sm:text-sm font-semibold text-[#2c221e]">
            {price}
          </span>
        </div>

        {/* Title */}
        <h3 className="font-serif text-xl sm:text-2xl text-[#1c1512] font-normal leading-tight mb-3 group-hover:text-[#b83b14] transition-colors">
          {title}
        </h3>

        {/* Description */}
        <p className="text-xs sm:text-sm text-[#594a40] leading-relaxed font-normal mb-5 line-clamp-3">
          {description}
        </p>

        {/* Metadata Section: Schedule & Instructor */}
        <div className="flex flex-wrap items-center gap-y-1.5 gap-x-4 text-[12px] text-[#6e5d52] font-medium mb-6">
          <div className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-[#a39081]" />
            <span>{schedule}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <User className="w-3.5 h-3.5 text-[#a39081]" />
            <span>{instructor}</span>
          </div>
        </div>

        {/* Footer: Materials Provided & CTA Button */}
        <div className="mt-auto pt-4 border-t border-[#dfd2c2] flex items-center justify-between gap-2">
          <div className="text-[11px] text-[#6e5d52] font-normal truncate max-w-[60%]">
            <span className="font-medium text-[#42352e]">
              Materials Provided:
            </span>{" "}
            {materials}
          </div>

          <a
            href={href}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#b83b14] hover:text-[#8f2b0c] transition-colors group/btn"
          >
            <span>Syllabus &amp; Apply</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-1" />
          </a>
        </div>
      </div>
    </div>
  );
};

export default ProgramCard;
