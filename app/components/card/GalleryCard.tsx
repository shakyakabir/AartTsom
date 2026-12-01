"use client";

import React, { useState } from "react";
import { Heart, ArrowUpRight } from "lucide-react";

export interface GalleryCardProps {
  title?: string;
  artist?: string;
  age?: number;
  medium?: string;
  workshop?: string;
  mentor?: string;
  imageUrl?: string;
  initialLiked?: boolean;
  onLikeToggle?: (isLiked: boolean) => void;
  className?: string;
}

export const GalleryCard: React.FC<GalleryCardProps> = ({
  title,
  artist,
  age,
  medium,
  workshop,
  mentor,
  imageUrl = "https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&q=80&w=800",
  initialLiked = false,
  onLikeToggle,
  className = "",
}) => {
  const [isLiked, setIsLiked] = useState(initialLiked);

  const handleLikeClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();

    const newLikedState = !isLiked;

    setIsLiked(newLikedState);
    onLikeToggle?.(newLikedState);
  };

  return (
    <article
      className={`group mb-5 w-full overflow-hidden rounded-2xl bg-white ${className}`}
    >
      {/* Artwork */}
      <div className="relative overflow-hidden rounded-2xl bg-stone-100">
        <img
          src={imageUrl}
          alt={title ?? "Student artwork"}
          loading="lazy"
          className="block h-auto w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />

        {/* Hover Overlay */}
        <div className="pointer-events-none absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/20" />

        {/* Medium Badge */}
        {medium && (
          <div className="absolute left-3 top-3">
            <span className="rounded-full bg-white/90 px-3 py-1.5 text-[10px] font-medium text-stone-700 shadow-sm backdrop-blur-md">
              {medium}
            </span>
          </div>
        )}

        {/* Save Button */}
        <button
          type="button"
          onClick={handleLikeClick}
          aria-label={isLiked ? "Remove from saved artworks" : "Save artwork"}
          aria-pressed={isLiked}
          className={`absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full shadow-md transition-all duration-200 ${
            isLiked
              ? "bg-rose-500 text-white opacity-100"
              : "translate-y-1 bg-white text-stone-700 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 hover:bg-stone-100"
          }`}
        >
          <Heart className={`h-4 w-4 ${isLiked ? "fill-current" : ""}`} />
        </button>

        {/* View Artwork Button */}
        <button
          type="button"
          onClick={() => {
            // Add artwork detail modal or navigation here.
          }}
          className="absolute bottom-3 right-3 flex translate-y-2 items-center gap-1.5 rounded-full bg-white px-4 py-2.5 text-xs font-semibold text-stone-900 opacity-0 shadow-md transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100 hover:bg-stone-100"
        >
          View
          <ArrowUpRight className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Artwork Information */}
      <div className="px-1 pb-2 pt-3">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            {title && (
              <h3 className="font-serif text-base font-medium leading-snug text-stone-900">
                {title}
              </h3>
            )}

            {artist && (
              <p className="mt-1 text-xs text-stone-500">
                {artist}
                {age !== undefined && (
                  <>
                    <span className="mx-1.5">·</span>
                    Age {age}
                  </>
                )}
              </p>
            )}
          </div>

          {/* Always-visible Save Icon on smaller screens */}
          <button
            type="button"
            onClick={handleLikeClick}
            aria-label={isLiked ? "Unsave artwork" : "Save artwork"}
            aria-pressed={isLiked}
            className={`shrink-0 rounded-full p-2 transition-colors sm:hidden ${
              isLiked ? "text-rose-500" : "text-stone-400 hover:text-rose-500"
            }`}
          >
            <Heart className={`h-4 w-4 ${isLiked ? "fill-current" : ""}`} />
          </button>
        </div>

        {/* Workshop Information */}
        {(workshop || mentor) && (
          <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-stone-100 pt-2.5">
            {workshop && (
              <span className="text-[10px] font-medium text-amber-900">
                {workshop}
              </span>
            )}

            {workshop && mentor && (
              <span className="text-[10px] text-stone-300">·</span>
            )}

            {mentor && (
              <span className="text-[10px] text-stone-500">{mentor}</span>
            )}
          </div>
        )}
      </div>
    </article>
  );
};
