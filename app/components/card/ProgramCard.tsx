"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Clock, User, ArrowRight, Sparkles } from "lucide-react";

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
  const isExternal = href.startsWith("http");

  const ActionLink = ({ children }: { children: React.ReactNode }) =>
    isExternal ? (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#a83d1c] hover:text-[#862d12] transition-colors group/btn shrink-0 after:absolute after:inset-0"
      >
        {children}
      </a>
    ) : (
      <Link
        href={href}
        className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#a83d1c] hover:text-[#862d12] transition-colors group/btn shrink-0 after:absolute after:inset-0"
      >
        {children}
      </Link>
    );

  return (
    <article className="group relative flex flex-col bg-[#fffdfa] rounded-[1.75rem] p-4 sm:p-5 border border-[#e6ddd0] shadow-[0_8px_30px_-14px_rgba(44,34,30,0.07)] hover:shadow-[0_18px_42px_-14px_rgba(44,34,30,0.13)] hover:border-[#d8cab8] hover:-translate-y-0.5 transition-all duration-300">
      {/* Upper Image Container */}
      <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden bg-[#e5d9c8]">
        <Image
          src={image}
          alt={title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />

        {/* Subtle Vignette & Frame */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#1c1512]/45 via-transparent to-[#1c1512]/20 pointer-events-none" />
        <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-black/10 pointer-events-none" />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 z-10 flex flex-wrap items-center gap-1.5">
          <span className="px-2.5 py-1 rounded-full bg-[#fffdfa]/92 backdrop-blur-md text-[11px] font-semibold text-[#2c221e] border border-white/60 shadow-2xs">
            {ageRange}
          </span>
          <span className="px-2.5 py-1 rounded-full bg-[#1c1512]/65 backdrop-blur-md text-[11px] font-medium text-[#fcf9f5] border border-white/15">
            {format}
          </span>
        </div>

        {/* Bottom Duration Badge */}
        <div className="absolute bottom-3 right-3 z-10">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#1c1512]/75 backdrop-blur-md text-[11px] font-medium text-[#f5eee6] border border-white/10">
            <Clock className="w-3 h-3 text-[#e8997e]" />
            <span>{duration}</span>
          </span>
        </div>
      </div>

      {/* Lower Content Box */}
      <div className="flex flex-col flex-1 pt-5 px-1 pb-0.5">
        {/* Category & Pricing Header */}
        <div className="flex items-center justify-between gap-3 mb-2.5">
          <span className="text-[11px] font-bold text-[#a83d1c] bg-[#a83d1c]/10 px-2.5 py-0.5 rounded-md uppercase tracking-[0.1em]">
            {category}
          </span>
          <span className="text-xs sm:text-sm font-semibold text-[#1c1512] bg-[#f6efe6] border border-[#e8decb] px-2.5 py-0.5 rounded-full">
            {price}
          </span>
        </div>

        {/* Title */}
        <h3 className="font-serif text-2xl text-[#1c1512] font-normal leading-[1.2] tracking-tight mb-2.5 group-hover:text-[#a83d1c] transition-colors">
          {title}
        </h3>

        {/* Description */}
        <p className="text-xs sm:text-sm text-[#594a40] leading-relaxed font-normal mb-5 line-clamp-3">
          {description}
        </p>

        {/* Metadata Section: Schedule & Instructor */}
        <div className="bg-[#f7f2eb]/80 border border-[#ece2d5] rounded-xl px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-y-1.5 gap-x-3 text-xs text-[#5e4e42] font-medium mb-5">
          <div className="flex items-center gap-1.5 min-w-0">
            <Clock className="w-3.5 h-3.5 text-[#a83d1c] shrink-0" />
            <span className="truncate">{schedule}</span>
          </div>
          <div className="flex items-center gap-1.5 min-w-0">
            <User className="w-3.5 h-3.5 text-[#a83d1c] shrink-0" />
            <span className="truncate">{instructor}</span>
          </div>
        </div>

        {/* Footer: Materials Provided & CTA Link */}
        <div className="mt-auto pt-3.5 border-t border-[#ece2d5] flex items-center justify-between gap-3">
          <div
            title={`Materials Provided: ${materials}`}
            className="inline-flex items-center gap-1.5 text-[11px] text-[#6e5d52] min-w-0"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#9c897a] shrink-0" />
            <span className="truncate">
              <strong className="font-semibold text-[#3d312a]">
                Materials:
              </strong>{" "}
              {materials}
            </span>
          </div>

          <div className="shrink-0">
            <span>Syllabus &amp; Apply</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/btn:translate-x-1" />
          </div>
        </div>
      </div>
    </article>
  );
};

export default ProgramCard;
