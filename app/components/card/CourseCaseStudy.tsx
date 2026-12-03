"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import {
  Calendar,
  MapPin,
  Users,
  Download,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
} from "lucide-react";

export interface GalleryImage {
  src: string;
  alt: string;
  caption: string;
}

export interface WorkshopArchiveItem {
  id: string;
  term: string;
  title: string;
  dateConducted: string;
  location: string;
  cohortSize: string;
  summary: string;
  highlights: string[];
  images: GalleryImage[];
  testimonial: {
    quote: string;
    author: string;
    role: string;
    initials: string;
  };
}

interface CourseCaseStudyProps {
  badgeText?: string;
  title?: string;
  description?: string;
  workshops?: WorkshopArchiveItem[];
}

const sampleImg =
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRq_fKM_Z8qF_UVCpkM8OnS5Jz5IW_qaziFrbk1OIm2nA&s=10";

const defaultWorkshops: WorkshopArchiveItem[] = [
  {
    id: "spring-oil-2024",
    term: "Spring '24",
    title: "Classical Oil & North-Light Portraiture",
    dateConducted: "May 12 – May 26, 2024",
    location: "Main Light Studio, Florence",
    cohortSize: "14 Fellows",
    summary:
      "A two-week intensive focused on sight-size proportional discipline, limited palette mixing, and indirect glazing over lead-primed linen.",
    highlights: [
      "Hand-mulled earth pigments & cold-pressed linseed mediums",
      "60+ hours of live model observation under north-facing skylights",
      "Final Salon critique & exhibition open to local collectors",
    ],
    // Easily supports 10+ images per workshop
    images: [
      {
        src: sampleImg,
        alt: "Studio Session 1",
        caption: "Day 1 • Stretching & sizing Belgian linen panels",
      },
      {
        src: sampleImg,
        alt: "Studio Session 2",
        caption: "Day 2 • Morning raw umber & vermilion pigment mulling",
      },
      {
        src: sampleImg,
        alt: "Studio Session 3",
        caption: "Day 3 • Sight-size charcoal plumb-line setup",
      },
      {
        src: sampleImg,
        alt: "Studio Session 4",
        caption: "Day 4 • First value block-in under north light",
      },
      {
        src: sampleImg,
        alt: "Studio Session 5",
        caption: "Day 5 • Mid-week instructor demonstration on flesh tones",
      },
      {
        src: sampleImg,
        alt: "Studio Session 6",
        caption: "Day 6 • Grisailles & anatomical plane study",
      },
      {
        src: sampleImg,
        alt: "Studio Session 7",
        caption: "Day 7 • Dead-color layer drying & studio discussion",
      },
      {
        src: sampleImg,
        alt: "Studio Session 8",
        caption: "Day 8 • Warm ochre & Venetian red glazing pass",
      },
      {
        src: sampleImg,
        alt: "Studio Session 9",
        caption: "Day 9 • Group easel critique in the Main Light Room",
      },
      {
        src: sampleImg,
        alt: "Studio Session 10",
        caption: "Day 10 • Final Salon exhibition & fellow showcase",
      },
    ],
    testimonial: {
      quote:
        "Until I attended, I was an arm-painter. I learned to let my whole upper body move with the organic fluidity of oil paint and finally understood how light turns form.",
      author: "Harlan Hastings",
      role: "National Endowment Fellow '24",
      initials: "HH",
    },
  },
  {
    id: "gilding-tempera-2024",
    term: "Autumn '24",
    title: "Water Gilding & Egg Tempera Panel Painting",
    dateConducted: "October 4 – October 14, 2024",
    location: "Conservation Annex, Siena",
    cohortSize: "10 Scholars",
    summary:
      "Reconstructing 14th-century Sienese panel techniques from raw gesso sottile preparation and Armenian bole burnishing to pure egg-yolk tempera.",
    highlights: [
      "12-layer rabbit-skin glue & Bologna chalk gesso preparation",
      "24k loose-leaf gold application & agate dog-tooth burnishing",
      "Verdaccio underpainting with dry mineral pigments",
    ],
    images: Array.from({ length: 10 }, (_, i) => ({
      src: sampleImg,
      alt: `Tempera Workshop Photo ${i + 1}`,
      caption: `Session ${i + 1} • Panel gessoing, water gilding & egg tempera layering`,
    })),
    testimonial: {
      quote:
        "The technical rigor here is unmatched. Where else do you learn to prepare true gesso sottile from scratch and burnish water-gilded bole with an agate stone?",
      author: "Marcus Delgado",
      role: "Emerging Conservation Scholar",
      initials: "MD",
    },
  },
  {
    id: "youth-watercolor-2024",
    term: "Summer '24",
    title: "Open-Air Botanical & Architectural Watercolor",
    dateConducted: "July 15 – July 22, 2024",
    location: "Villa Gardens & Loggia",
    cohortSize: "16 Young Artists",
    summary:
      "An immersive outdoor studio teaching young artists atmospheric perspective, wet-on-wet pigment control, and architectural field journaling.",
    highlights: [
      "300gsm cold-pressed 100% cotton rag stretching & preparation",
      "Daily plein air studies in historic cloisters and terraced gardens",
      "Bound field sketchbook showcase for families & mentors",
    ],
    images: Array.from({ length: 10 }, (_, i) => ({
      src: sampleImg,
      alt: `Watercolor Workshop Photo ${i + 1}`,
      caption: `Field Study ${i + 1} • Plein air transparent washes in the Villa Courtyard`,
    })),
    testimonial: {
      quote:
        "They don't treat us like kids—they treat us like working artists. We learned about cold-pressed rough cotton and made our own transparent washes.",
      author: "Sophie Chen (Age 13)",
      role: "Junior Atelier Scholar",
      initials: "SC",
    },
  },
];

export default function CourseCaseStudy({
  badgeText = "PREVIOUS WORKSHOPS",
  title = "Past Cohorts & Studio Archive",
  description = "A look inside our recently conducted workshops—session highlights, participant reflections, and full photo documentation.",
  workshops = defaultWorkshops,
}: CourseCaseStudyProps) {
  const [activeWorkshopIdx, setActiveWorkshopIdx] = useState(0);
  const [activePhotoIdx, setActivePhotoIdx] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  const current = workshops[activeWorkshopIdx];
  const images = current.images;
  const activeImage = images[activePhotoIdx] || images[0];

  const handleWorkshopChange = (idx: number) => {
    setActiveWorkshopIdx(idx);
    setActivePhotoIdx(0); // Reset photo index when switching workshops
  };

  const handlePrevPhoto = () => {
    setActivePhotoIdx((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNextPhoto = () => {
    setActivePhotoIdx((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  // Optional keyboard navigation when lightbox is open
  useEffect(() => {
    if (!isLightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsLightboxOpen(false);
      if (e.key === "ArrowLeft") handlePrevPhoto();
      if (e.key === "ArrowRight") handleNextPhoto();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  return (
    <section className="bg-[#f7f2eb] py-16 sm:py-20 px-6 sm:px-10 lg:px-16 font-sans border-t border-[#eae2d5]">
      <div className="max-w-7xl mx-auto space-y-10">
        {/* Clean Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="text-[11px] font-bold text-[#b83b14] uppercase tracking-widest block mb-2">
              {badgeText}
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#1c1512] font-normal tracking-tight">
              {title}
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#736356] max-w-md leading-relaxed">
            {description}
          </p>
        </div>

        {/* Simple Workshop Tabs */}
        <div className="flex flex-wrap gap-2 border-b border-[#e2d6c7] pb-4">
          {workshops.map((ws, idx) => {
            const isActive = idx === activeWorkshopIdx;
            return (
              <button
                key={ws.id}
                onClick={() => handleWorkshopChange(idx)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-[#1c1512] text-[#f7f2eb]"
                    : "bg-[#ede4d8] text-[#5e4e42] hover:bg-[#e2d6c7] hover:text-[#1c1512]"
                }`}
              >
                <span className="opacity-75 mr-1.5">{ws.term} •</span>
                {ws.title}
              </button>
            );
          })}
        </div>

        {/* Main Two-Column Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: Conducted Workshop Info (5 Cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <h3 className="font-serif text-2xl sm:text-3xl text-[#1c1512] leading-snug mb-3">
                {current.title}
              </h3>

              {/* Simple inline metadata */}
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#736356] pb-4 border-b border-[#e2d6c7]">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-[#b83b14]" />
                  {current.dateConducted}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#b83b14]" />
                  {current.location}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5 text-[#b83b14]" />
                  {current.cohortSize}
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-[#4a3d33] leading-relaxed">
              {current.summary}
            </p>

            {/* Key Outcomes */}
            <ul className="space-y-2">
              {current.highlights.map((item, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2 text-xs text-[#4a3d33] leading-relaxed"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#b83b14] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {/* Minimal Testimonial */}
            <div className="pt-4 border-t border-[#e2d6c7]">
              <p className="font-serif italic text-xs sm:text-sm text-[#3a2f28] leading-relaxed mb-3">
                &ldquo;{current.testimonial.quote}&rdquo;
              </p>
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-full bg-[#e0d3c1] text-[#5e4e42] font-bold text-[11px] flex items-center justify-center shrink-0">
                  {current.testimonial.initials}
                </div>
                <div>
                  <div className="text-xs font-semibold text-[#1c1512]">
                    {current.testimonial.author}
                  </div>
                  <div className="text-[10px] text-[#736356]">
                    {current.testimonial.role}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Multi-Photo Gallery Viewer (7 Cols) */}
          <div className="lg:col-span-7 space-y-3">
            {/* Main Active Photo */}
            <div className="relative h-[300px] sm:h-[420px] rounded-2xl overflow-hidden bg-[#e8decf] group">
              <Image
                src={activeImage.src}
                alt={activeImage.alt}
                fill
                className="object-cover transition-all duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/10" />

              {/* Top Controls: Photo Counter & Fullscreen Button */}
              <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between">
                <span className="text-[11px] font-medium text-white bg-black/45 backdrop-blur-md px-3 py-1 rounded-full">
                  {activePhotoIdx + 1} / {images.length}
                </span>
                <button
                  type="button"
                  onClick={() => setIsLightboxOpen(true)}
                  aria-label="Expand gallery"
                  className="inline-flex items-center gap-1.5 text-[11px] font-medium text-white bg-black/45 hover:bg-black/70 backdrop-blur-md px-3 py-1.5 rounded-full transition-colors"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>Expand</span>
                </button>
              </div>

              {/* Prev / Next Arrows */}
              {images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={handlePrevPhoto}
                    aria-label="Previous photo"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/45 hover:bg-black/70 text-white flex items-center justify-center backdrop-blur-md transition-opacity opacity-90 sm:opacity-0 sm:group-hover:opacity-100"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNextPhoto}
                    aria-label="Next photo"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/45 hover:bg-black/70 text-white flex items-center justify-center backdrop-blur-md transition-opacity opacity-90 sm:opacity-0 sm:group-hover:opacity-100"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}

              {/* Caption */}
              <p className="absolute bottom-3.5 left-4 right-4 text-xs text-white/95 font-medium">
                {activeImage.caption}
              </p>
            </div>

            {/* Thumbnail Strip (Handles 10+ photos cleanly) */}
            <div className="grid grid-cols-5 sm:grid-cols-10 gap-2">
              {images.map((img, idx) => {
                const isSelected = idx === activePhotoIdx;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActivePhotoIdx(idx)}
                    aria-label={`View photo ${idx + 1}`}
                    className={`relative aspect-square rounded-lg overflow-hidden transition-all ${
                      isSelected
                        ? "ring-2 ring-[#b83b14] ring-offset-2 ring-offset-[#f7f2eb] opacity-100"
                        : "opacity-60 hover:opacity-100"
                    }`}
                  >
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      className="object-cover"
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Simple Footer Banner */}
        <div className="bg-[#ede4d8] border border-[#dfd2c2] p-5 sm:p-6 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-[#b83b14] flex items-center justify-center text-white shrink-0">
              <Download className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-[#1c1512]">
                Workshop Curriculum & Material Prospectus
              </h4>
              <p className="text-xs text-[#736356]">
                Download detailed day-by-day syllabi, material lists, and
                upcoming dates.
              </p>
            </div>
          </div>
          <button
            type="button"
            className="bg-[#b83b14] hover:bg-[#8f2b0c] text-white text-xs font-semibold px-5 py-3 rounded-xl transition-colors shrink-0 w-full sm:w-auto"
          >
            Download Prospectus (PDF)
          </button>
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      {isLightboxOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex flex-col items-center justify-center p-4 sm:p-8"
          onClick={() => setIsLightboxOpen(false)}
        >
          <div
            className="relative w-full max-w-5xl flex flex-col gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Lightbox Top Bar */}
            <div className="flex items-center justify-between text-white/90 text-xs">
              <span>
                {current.title} — Photo {activePhotoIdx + 1} of {images.length}
              </span>
              <button
                type="button"
                onClick={() => setIsLightboxOpen(false)}
                className="inline-flex items-center gap-1 bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded-full transition-colors"
              >
                <X className="w-4 h-4" />
                <span>Close</span>
              </button>
            </div>

            {/* Lightbox Image */}
            <div className="relative w-full h-[60vh] sm:h-[72vh] rounded-xl overflow-hidden bg-black">
              <Image
                src={activeImage.src}
                alt={activeImage.alt}
                fill
                className="object-contain"
              />

              <button
                type="button"
                onClick={handlePrevPhoto}
                aria-label="Previous photo"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/15 hover:bg-white/30 text-white flex items-center justify-center transition-colors"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                type="button"
                onClick={handleNextPhoto}
                aria-label="Next photo"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/15 hover:bg-white/30 text-white flex items-center justify-center transition-colors"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            {/* Lightbox Caption */}
            <p className="text-center text-xs sm:text-sm text-white/85">
              {activeImage.caption}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
