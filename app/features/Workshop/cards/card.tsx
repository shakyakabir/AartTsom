import Button from "@/app/components/ui/Button";
import Image from "next/image";

const WorksShops = () => {
  return (
    <div className="relative bg-[#31302D] text-white grid grid-cols-1 md:grid-cols-2 h-[480px] overflow-hidden rounded-3xl">
      {/* Left Section */}
      <div className="flex flex-col justify-center p-8 md:p-12 lg:p-16 gap-6 z-10">
        {/* Badge */}
        <div>
          <span className="inline-block bg-[#FF5C00] text-white text-xs font-bold tracking-wider uppercase px-3 py-1.5 rounded-full">
            Now Showing · Autumn 2026
          </span>
        </div>

        {/* Title */}
        <h1 className="text-4xl md:text-5xl font-serif font-medium tracking-tight text-white">
          Colors of Nepal
        </h1>

        {/* Date & Location */}
        <p className="text-sm md:text-base text-[#E5D7CE] font-normal leading-snug">
          15 September – 30 October 2026 · Main Gallery & South Courtyard
        </p>

        {/* Description */}
        <p className="text-xs md:text-sm text-gray-300 font-light leading-relaxed max-w-md">
          Featuring 42 contemporary works from 14 emerging and master Himalayan
          artists. The exhibition traces raw earthen pigment harvesting from
          Mustang to modern abstraction in urban Kathmandu.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-4 pt-2">
          <Button variant="primary">Explore Exhibition</Button>
          <Button variant="secondary">Plan Your Visit</Button>
        </div>

        {/* Footer Note */}
        <p className="text-xs text-gray-400 font-light pt-1">
          Admission Free for Students
        </p>
      </div>

      {/* Right Section / Image with Gradient Blend */}
      <div className="relative h-full w-full">
        <Image
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS3WDaAv9RAwEvVNMtGMKUxlDXEbZFIn7Ot06d3s_-DnRQfWsrUKprO954&s=10"
          alt="Colors of Nepal exhibition gallery view"
          fill 
          priority
          className="object-cover object-center"
        />

        {/* Soft overlay gradient fading from left (background color) to image */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#31302D] via-[#31302D]/60 to-transparent z-0" />
      </div>
    </div>
  );
};

export default WorksShops;
  