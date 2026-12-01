import React from "react";
import {
  Paintbrush,
  Users,
  Monitor,
  Calendar,
  Package,
  Sparkles,
  LucideIcon,
} from "lucide-react";

// Props for the reusable Card Component
export interface CardProps {
  icon: LucideIcon;
  stepNumber: string;
  category: string;
  title: string;
  description: string;
  tags: string[];
}

export const AcademicCard: React.FC<CardProps> = ({
  icon: Icon,
  stepNumber,
  category,
  title,
  description,
  tags,
}) => {
  return (
    <div className="bg-[#f0e8dd] hover:bg-[#ebdccf] transition-all duration-300 p-7 sm:p-8 rounded-2xl flex flex-col justify-between h-full border border-[#e5d9ca]/60 shadow-xs group">
      <div className="space-y-4">
        {/* Top Icon Badge */}
        <div className="w-10 h-10 rounded-xl bg-[#e3d5c5]/80 flex items-center justify-center text-[#b83b14] group-hover:scale-105 transition-transform duration-200">
          <Icon className="w-5 h-5 stroke-[1.75]" />
        </div>

        {/* Step Number & Category */}
        <div className="flex items-center gap-1.5 text-[11px] font-bold tracking-wider uppercase text-[#736253]">
          <span className="text-[#b83b14]">{stepNumber}</span>
          <span className="text-[#b3a394]">•</span>
          <span>{category}</span>
        </div>

        {/* Title */}
        <h3 className="font-serif text-2xl font-medium text-[#1c1512] leading-snug tracking-tight">
          {title}
        </h3>

        {/* Description */}
        <p className="text-sm text-[#5c4c40] leading-relaxed font-normal">
          {description}
        </p>
      </div>

      {/* Pill Tags at Bottom */}
      <div className="flex flex-wrap gap-2 pt-6 mt-auto">
        {tags.map((tag, idx) => (
          <span
            key={idx}
            className="px-3 py-1 rounded-md bg-[#fcf9f4]/90 border border-[#e2d6c7] text-[#40332a] text-xs font-medium shadow-2xs"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
};
