"use client";

import React from "react";
import Image from "next/image";
import { Download } from "lucide-react";

export interface GalleryImage {
  src: string;
  alt: string;
  caption: string;
}

export interface Testimonial {
  category: string;
  quote: string;
  author: string;
  role: string;
  initials: string;
}

interface CourseCaseStudyProps {
  badgeText?: string;
  title?: string;
  description?: string;
  images?: GalleryImage[];
  testimonials?: Testimonial[];
}

const defaultImages: GalleryImage[] = [
  {
    src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRq_fKM_Z8qF_UVCpkM8OnS5Jz5IW_qaziFrbk1OIm2nA&s=10",
    alt: "Main Light Studio",
    caption: "Main Light Studio • Spring Salon Current",
  },
  {
    src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRq_fKM_Z8qF_UVCpkM8OnS5Jz5IW_qaziFrbk1OIm2nA&s=10",
    alt: "Pigment Mulling Studio",
    caption: "Pigment Mulling Studio",
  },
  {
    src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRq_fKM_Z8qF_UVCpkM8OnS5Jz5IW_qaziFrbk1OIm2nA&s=10",
    alt: "Open Air Life Drawing",
    caption: "Open Air Life Drawing",
  },
  {
    src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRq_fKM_Z8qF_UVCpkM8OnS5Jz5IW_qaziFrbk1OIm2nA&s=10",
    alt: "Exhibition Salon",
    caption: "Exhibition Salon",
  },
];

const defaultTestimonials: Testimonial[] = [
  {
    category: "CLASSICAL OIL INTENSIVE",
    quote:
      "Until I attended, I was an arm-painter. I learned to let my whole upper body move with the organic fluidity of oil paint...",
    author: "Harlan Hastings",
    role: "National Endowment Fellow '24",
    initials: "WH",
  },
  {
    category: "YOUTH WATERCOLOR WORKSHOP",
    quote:
      "They don't treat us like kids, just color intuis. We learned about cold-pressed rough cotton and made our own transparent wash...",
    author: "Sophie Chen (Age 13)",
    role: "Junior Scholar",
    initials: "SC",
  },
  {
    category: "GILDING & EGG TEMPERA",
    quote:
      "The technical rigor here is unmatched. Where else do you learn to burnish water-gilded bole with an agate dog-tooth stone?",
    author: "Marcus Delgado",
    role: "Emerging Conservation Scholar",
    initials: "MD",
  },
];

export default function CourseCaseStudy({
  badgeText = "FACETS OF EXPERIENCE",
  title = "From Our Previous Workshops",
  description = "A glimpse into life inside our sun-filled light rooms—the concentrated stillness, the shared thrill of first breakthroughs, and the slow journey of beneath-surface mastery.",
  images = defaultImages,
  testimonials = defaultTestimonials,
}: CourseCaseStudyProps) {
  return (
    <section className="bg-[#f7f2eb] py-16 px-6 sm:px-10 lg:px-16 font-sans border-t border-[#eae2d5]">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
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

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* Main Large Image */}
          <div className="lg:col-span-6 relative h-[360px] lg:h-[420px] rounded-2xl overflow-hidden group">
            <Image
              src={images[0].src}
              alt={images[0].alt}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
            <span className="absolute bottom-4 left-4 text-xs font-medium text-white/90 bg-black/40 backdrop-blur-md px-3 py-1 rounded-md border border-white/10">
              {images[0].caption}
            </span>
          </div>

          {/* Right Sub-grid */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            {images.slice(1, 3).map((img, idx) => (
              <div
                key={idx}
                className="relative h-[170px] lg:h-[200px] rounded-2xl overflow-hidden group"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 text-[11px] font-medium text-white/90 bg-black/40 backdrop-blur-md px-2.5 py-0.5 rounded-md border border-white/10">
                  {img.caption}
                </span>
              </div>
            ))}

            {/* Bottom Full Span in Right Column */}
            {images[3] && (
              <div className="col-span-2 relative h-[170px] lg:h-[204px] rounded-2xl overflow-hidden group">
                <Image
                  src={images[3].src}
                  alt={images[3].alt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 text-[11px] font-medium text-white/90 bg-black/40 backdrop-blur-md px-2.5 py-0.5 rounded-md border border-white/10">
                  {images[3].caption}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
          {testimonials.map((item, index) => (
            <div
              key={index}
              className="bg-[#f0e8de]/60 border border-[#e2d6c7] p-6 rounded-2xl flex flex-col justify-between"
            >
              <div>
                <span className="text-[10px] font-bold text-[#b83b14] uppercase tracking-wider block mb-3">
                  {item.category}
                </span>
                <p className="font-serif italic text-[#3a2f28] text-xs sm:text-sm leading-relaxed mb-6">
                  {item.quote}
                </p>
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-[#e2d6c7]">
                <div className="w-8 h-8 rounded-full bg-[#e0d3c1] text-[#5e4e42] font-semibold text-xs flex items-center justify-center shrink-0">
                  {item.initials}
                </div>
                <div>
                  <h4 className="text-xs font-bold text-[#1c1512]">
                    {item.author}
                  </h4>
                  <p className="text-[10px] text-[#736356]">{item.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Prospectus Footer Banner */}
        <div className="bg-[#ede4d8] border border-[#dfd2c2] p-6 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-[#b83b14] flex items-center justify-center text-white shrink-0">
              <Download className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-[#1c1512]">
                2025 Workshop Curriculum & Material Prospectus
              </h4>
              <p className="text-xs text-[#736356]">
                Download detailed day-by-day itineraries, material requirements,
                and housing guides.
              </p>
            </div>
          </div>
          <button className="bg-[#b83b14] hover:bg-[#8f2b0c] text-white text-xs font-semibold px-5 py-3 rounded-xl transition-colors shrink-0">
            Download Prospectus (PDF)
          </button>
        </div>
      </div>
    </section>
  );
}
