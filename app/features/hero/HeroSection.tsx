"use client";
import Image from "next/image";
import Button from "../../components/ui/Button";
import Text from "../../components/ui/Text";
import { ArrowRight, Award, CheckCircle2, Star } from "lucide-react";
import { useState } from "react";
// import { useState } from "react";

const HeroSection = () => {
  const [activeTab, setActiveTab] = useState<"classes" | "intensives">(
    "classes",
  );
  return (
    // bg-[#fcf9f4]
    <div className="  text-[#2c221e]  antialiased selection:bg-[#b83b14] selection:text-white flex flex-col relative justify-center">
      {/* Background Decorative Ambient Glows */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#f4e2d2] rounded-full blur-3xl opacity-50 pointer-events-none -z-10" />
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-[#ebdcd0] rounded-full blur-3xl opacity-40 pointer-events-none -z-10" />

      {/* Main Container */}
      <main className=" w-full mt-5">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {}
          <div className="lg:col-span-6 xl:col-span-6 space-y-8 mt-5 max-w-2xl">
            {/* Top Pill Badge */}
            <div className="inline-flex items-center gap-2.5 mb-3 px-3.5 py-1.5 rounded-full bg-[#f2e7db] border border-[#e8d9c8] text-xs font-medium text-[#5c4a3e] tracking-wide shadow-xs">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#b83b14] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#b83b14]" />
              </span>
              <span className="font-semibold text-[#b83b14] uppercase tracking-wider text-[11px]">
                SPRING & SUMMER TERM OPEN
              </span>
              <span className="text-[#a39081]">—</span>
              <span className="text-[#5c4a3e]">Ages 8 to 80+</span>
            </div>

            {/* Typography Heading */}
            <div className="space-y-1 flex flex-col gap-2">
              <span className="font-serif text-5xl m-0 sm:text-6xl lg:text-7xl tracking-tight text-[#1c1512] font-normal leading-[1.08]">
                Learn. Create.
              </span>
              <span className="font-serif italic text-5xl sm:text-6xl lg:text-7xl tracking-tight text-[#b83b14] font-normal leading-[1.08]">
                Express.
              </span>
            </div>

            {/* Description Text */}
            <p className="text-[#594a40] text-base sm:text-lg leading-relaxed font-normal max-w-xl">
              Discover your creativity through painting, sketching, watercolor,
              traditional Paubha, and contemporary mixed media in the sacred
              light and living heritage of the Kathmandu Valley.
            </p>

            {/* CTA Buttons Row */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Button
                variant="primary"
                size="md"
                onClick={() => setActiveTab("classes")}
                icon={<ArrowRight className="w-4 h-4 ml-0.5" />}
                className="group"
              >
                Explore Classes
              </Button>
              <Button
                variant="secondary"
                size="md"
                onClick={() => setActiveTab("intensives")}
              >
                View 1-Week Intensives
              </Button>
            </div>
          </div>

          {}
          <div className="lg:col-span-6 xl:col-span-6 relative flex justify-center lg:justify-end">
            {/* Top Right Floating Atelier Guild Badge */}
            <div className="absolute -top-5 right-2 sm:right-6 z-20 bg-[#f7f1e8]/90 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-[#e5d8c8] shadow-sm flex items-center gap-2">
              <div className="w-5 h-5 rounded-full bg-[#b83b14]/10 flex items-center justify-center text-[#b83b14]">
                <Award className="w-3.5 h-3.5" />
              </div>
              <span className="text-xs font-semibold text-[#40332a]">
                Atelier Guild Certified
              </span>
            </div>

            {/* Main Canvas / Image Card */}
            <div className="relative w-full max-w-[500px]  p-3 sm:p-4 rounded-[28px] shadow-2xl border border-[#e3d5c5] transition-transform duration-500 hover:scale-[1.01]">
              {/* Inner Main Image Box */}
              <div className="relative aspect-[3/3] w-full rounded-[20px] overflow-hidden group">
                {/* Background Image showing classical art studio */}
                <img
                  src="https://imgv3.fotor.com/images/slider-image/Goart-scenic-picture-after-photo-to-painting-pc.jpg"
                  alt="Fine Art Studio Atelier"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                {/* Dark Vignette Overlay for Readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/10" />

                {/* Inner Image Tag Header */}
                <div className="absolute top-4 left-4 z-10">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/40 backdrop-blur-md border border-white/20 text-white text-[11px] font-semibold tracking-wider uppercase">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#f39c12]" />
                    MAIN STUDIO
                  </div>
                </div>

                {/* Main Studio Overlay Text at Bottom */}
              </div>

              {}
              <div className="absolute top-20 -left-2 sm:-left-8 z-30 bg-white/95 backdrop-blur-md p-2 rounded-2xl shadow-xl border border-stone-200/80 max-w-[270px] sm:max-w-[290px] transition-all duration-300 hover:translate-y-[-2px]">
                <div className="flex items-center gap-3">
                  {/* Thumbnail Image */}
                  <div className="relative w-15 h-15 overflow-hidden flex-shrink-0 border border-stone-100">
                    <img
                      src="https://imgv3.fotor.com/images/slider-image/Goart-scenic-picture-after-photo-to-painting-pc.jpg"
                      alt="Pigment Apothecary Kit"
                      className="w-full h-full object-cover rounded-md"
                    />
                  </div>

                  {/* Content */}
                  <div className="flex flex-col justify-center space-y-1">
                    <span className="text-[10px] font-bold text-[#b83b14] uppercase tracking-wider">
                      Autumn Residency 2026
                    </span>
                    <h4 className="text-xs font-semibold text-stone-900 leading-snug">
                      Open Enrollment
                    </h4>
                  </div>
                </div>
              </div>
              {/* ------------------------------- */}
              <div className="absolute -bottom-10 -left-30 z-90  shadow-xl  max-w-[370px] sm:max-w-[290px] transition-all duration-300 hover:translate-y-[-2px]">
                <div className="flex items-center gap-3">
                  {/* Thumbnail Image */}
                  <div className="relative w-full h-50 overflow-hidden flex-shrink-0 ">
                    <img
                      src="https://imgv3.fotor.com/images/slider-image/Goart-scenic-picture-after-photo-to-painting-pc.jpg"
                      alt="Pigment Apothecary Kit"
                      className="w-full h-full object-cover rounded-lg"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div />
      </main>
    </div>
  );
};

export default HeroSection;
