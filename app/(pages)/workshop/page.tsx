"use client";

import React from "react";
import CourseCaseStudy from "@/app/components/card/CourseCaseStudy";
import ProgramCard from "@/app/components/card/ProgramCard";
import Text from "@/app/components/ui/Text";
import { FeaturedWorkshop } from "@/app/features/Workshop/FeaturedWorkshop";
import { ArrowRight } from "lucide-react";
import { programsData } from "@/app/features/mock/ProgramCardData";

const filterCategories = [
  "All Workshops (12)",
  "Classical Oil",
  "Watercolor & Gouache",
  "Traditional Gilding",
  "Youth Intensive (12-16)",
];

export default function Workshop() {
  return (
    <div className="bg-[#f7f2eb] min-h-screen py-12 px-6 sm:px-10 lg:px-16 font-sans">
      <div className="max-w-7xl mx-auto space-y-10">
        {/* Main Header */}
        <div className="space-y-4">
          <Text size="heading" weight="bold">
            Immersive 1-Week Art <br /> Workshops
          </Text>
          <Text
            weight="medium"
            size="medium"
            color="secondary"
            className="max-w-2xl leading-relaxed"
          >
            Concentrated single-day and one-week intensives designed for artists
            seeking breakthrough mastery in specialized techniques: alla prima
            oil portraiture, egg tempera gilding, plein air gouache, and digital
            draftsmanship.
          </Text>
        </div>

        {/* Filter Badges */}
        <div className="flex flex-wrap gap-3">
          {filterCategories.map((name, index) => (
            <button
              key={index}
              className={`px-4 py-2 rounded-full text-xs font-medium border transition-colors ${
                index === 0
                  ? "bg-[#1c1512] text-white border-[#1c1512]"
                  : "bg-[#f0e8de] text-[#5e4e42] border-[#e2d6c7] hover:bg-[#e8decb]"
              }`}
            >
              {name}
            </button>
          ))}
        </div>

        {/* Featured Workshop */}
        <FeaturedWorkshop
          badgeText="REGISTRATION CLOSED • ONLY 2 SEATS LEFT"
          category="FLAGSHIP MASTER INTENSIVE"
          dateRange="May 19 – May 23, 2025"
          title="Venetian Alla Prima & Light Scumbling Intensive"
          description="A rigorous week-long program modeled after 16th-century Venetian master methods. Students will explore pigment grinding, mid-tone wet-on-wet construction, and luminous scumbling under warm north-studio light."
          imageSrc="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRq_fKM_Z8qF_UVCpkM8OnS5Jz5IW_qaziFrbk1OIm2nA&s=10"
          faculty="Dr. Beatrice Castiglione"
          intensity="35 Hours Hands-On"
          materials="All Materials Included"
          tuition="$890"
        />

        {/* Catalog Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-[#ebdcd0] pb-6 pt-6 gap-4">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#b83b14] mb-1 block">
              UPCOMING SCHEDULE
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#1c1512] font-normal tracking-tight">
              Upcoming 1-Week Intensives
            </h2>
          </div>
          <a
            href="#"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#b83b14] hover:text-[#8f2b0c] transition-colors"
          >
            <span>Explore All 12 Courses</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        {/* Program Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {programsData.map((program) => (
            <ProgramCard key={program.id} {...program} />
          ))}
        </div>

        {/* Previous Workshop Case Study Section */}
        <CourseCaseStudy />
      </div>
    </div>
  );
}
