import React from "react";
import { ArrowRight } from "lucide-react";

export interface WorkshopCardProps {
  dateRange: string;
  price: string;
  title: string;
  description: string;
  instructor: string;
  seatsRemaining: number;
  href?: string;
}

export const WorkshopCard: React.FC<WorkshopCardProps> = ({
  dateRange,
  price,
  title,
  description,
  instructor,
  seatsRemaining,
  href = "#",
}) => {
  return (
    <div className="bg-[#f2eadd] border border-[#e5dab] p-6 sm:p-7 rounded-2xl flex flex-col justify-between hover:border-[#d2c4b0] transition-colors duration-200">
      <div>
        {/* Date and Price Header */}
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="bg-[#e8decb] text-[#594b3f] text-xs font-medium px-3 py-1 rounded-md">
            {dateRange}
          </span>
          <span className="text-[#a83d1c] font-semibold text-sm sm:text-base">
            {price}
          </span>
        </div>

        {/* Title */}
        <h3 className="font-serif text-xl sm:text-2xl text-[#1c1512] font-normal mb-3">
          {title}
        </h3>

        {/* Description */}
        <p className="text-[#635447] text-xs sm:text-sm leading-relaxed mb-6 font-normal">
          {description}
        </p>
      </div>

      {/* Footer Info & Action */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-4 border-t border-[#e2d6c3] text-xs">
        <span className="text-[#78695b]">
          Led by {instructor} •{" "}
          <span className="text-[#524438] font-medium">
            {seatsRemaining} Seats Remaining
          </span>
        </span>

        <a
          href={href}
          className="inline-flex items-center gap-1 text-[#a83d1c] hover:text-[#882e12] font-medium transition-colors self-start sm:self-auto"
        >
          Enrollment Info <ArrowRight className="w-3.5 h-3.5 ml-0.5" />
        </a>
      </div>
    </div>
  );
};
