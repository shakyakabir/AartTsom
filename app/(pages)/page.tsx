"use client";
import { ArrowRight } from "lucide-react";
import { AcademicCard } from "../components/card/AcademicCard";
import InfoCard from "../components/card/infoCard";
import ProgramCard from "../components/card/ProgramCard";
import Button from "../components/ui/Button";
import Text from "../components/ui/Text";
import HeroSection from "../features/hero/HeroSection";
import { academicCardsData } from "../features/mock/AcademicCardData";

import { programsData } from "../features/mock/ProgramCardData";
import { upcomingWorkshops } from "../features/mock/workshopData";
import { WorkshopCard } from "../components/card/WorkshopCard";
import { FeaturedWorkshop } from "../features/Workshop/FeaturedWorkshop";
import { useState } from "react";
import BookModal from "../components/modal/BookModal";
import { GalleryCard } from "../components/card/GalleryCard";
import { galleryItems } from "../features/mock/GalleryData";
import WorksShops from "../features/Workshop/cards/card";

const HomePage = () => {
  const [showBooking, setShowBooking] = useState(false);
  const onHandleRegister = () => {
    setShowBooking(true);
  };
  return (
    <div>
      <HeroSection />
      {/* <section className="text-[#2c221e] py-16  antialiased selection:bg-[#b83b14] selection:text-white">
        <div className=" space-y-12">
         
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          
            <div className="lg:col-span-7 space-y-2">
              <span className="text-xs font-bold uppercase tracking-widest text-[#b83b14]">
                ACADEMIC STRUCTURE
              </span>
              <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-[#1c1512] leading-[1.1] tracking-tight">
                European Master Craft. Contemporary Purpose.
              </h2>
            </div>

         
            <div className="lg:col-span-5 lg:pl-6">
              <p className="text-[#594a40] text-sm sm:text-base leading-relaxed font-normal">
                Every critical detail about our curriculum, cohorts, and
                methodologies—transparently outlined before you enter the
                studio.
              </p>
            </div>
          </div>

         
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {academicCardsData.map((card, index) => (
              <AcademicCard key={index} {...card} />
            ))}
          </div>
        </div>
      </section> */}
      <section className="py-16  bg-[#F6F2ED]  mt-15 p-5 font-sans text-[#2c221e]">
        <div className="   space-y-8">
          {/* Top Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#ebdcd0] pb-6">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#a83d1c] mb-1 block">
                SHORT-COURSE INTENSIVES
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#1c1512] font-normal tracking-tight">
                1-Week Master Workshops
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#78695b] max-w-md font-normal leading-relaxed">
              Deep, uninterrupted studio residencies designed for intense skill
              breakthroughs over 5 consecutive days.
            </p>
          </div>

          {/* Featured Card */}
          <FeaturedWorkshop
            badgeText="Registration Open • Only 4 Seats Left"
            category="FEATURED IMMERSION"
            dateRange="May 19 – May 23, 2025"
            title="Renaissance Pigment Grinding & Glazing Masterclass"
            description="Step back into the bottegas of Florence. Hand-mull raw mineral ores..."
            imageSrc="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_WtRhOUD33Bz4ySx_qfRumZcAfWU-aGuJ6XiYekh7VA&s=10"
            faculty="Dr. Beatrice Castiglione"
            intensity="35 Hours Hands-On"
            materials="100% Raw Minerals Provided"
            tuition="$890 (All-Inclusive)"
            handleRegister={onHandleRegister}
          />
        </div>
      </section>
      {showBooking && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-black/40 backdrop-blur-sm p-5">
          <div className="w-full max-w-lg max-h-[90vh] overflow-hidden  rounded-2xl bg-white p-6 shadow-2xl">
            <BookModal handleOnClose={() => setShowBooking(false)} />
          </div>
        </div>
      )}

      {/* -------------------Classes Card-------------------------- */}
      <section className="bg-[#f7f2eb] py-16 px-6 sm:px-10 lg:px-16 min-h-screen">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div className="space-y-1">
              <span className="text-[11px] font-bold text-[#b83b14] uppercase tracking-widest">
                ACADEMIC CATALOG
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#1c1512] font-normal tracking-tight">
                Upcomming 1-week Workshop
              </h2>
            </div>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 md:gap-8">
              <span className="text-xs sm:text-sm text-[#736356]">
                Rolling admissions by skill portfolio
              </span>
              <a
                href="#"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#b83b14] hover:text-[#8f2b0c] transition-colors"
              >
                <span>Explore All 12 Courses</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* 2-Column Responsive Card Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {programsData.map((program) => (
              <ProgramCard key={program.id} {...program} />
            ))}
          </div>
        </div>
      </section>

      <section className=" py-16 px-6 sm:px-10 lg:px-16 min-h-screen">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div className="space-y-1">
              <span className="text-[11px] font-bold text-[#b83b14] uppercase tracking-widest">
                ACADEMIC CATALOG
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#1c1512] font-normal tracking-tight">
                Classes
              </h2>
            </div>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 md:gap-8">
              <span className="text-xs sm:text-sm text-[#736356]">
                Rolling admissions by skill portfolio
              </span>
              <a
                href="#"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#b83b14] hover:text-[#8f2b0c] transition-colors"
              >
                <span>Explore All 12 Courses</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* 2-Column Responsive Card Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {programsData.map((program) => (
              <ProgramCard key={program.id} {...program} />
            ))}
          </div>
        </div>
      </section>

      <section>
        <h1 className="text-black">From Our Gallery</h1>
        {galleryItems.length > 0 && (
          <div className="columns-1 gap-5 sm:columns-2 lg:columns-3 xl:columns-4 2xl:columns-5">
            {galleryItems.map((item) => (
              <div key={item.id} className="mb-5 break-inside-avoid">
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
      </section>

      <div>
        <WorksShops />
      </div>
    </div>
  );
};
export default HomePage;
