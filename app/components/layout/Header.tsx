"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";
import Button from "../ui/Button";

interface NavbarProps {
  onBookClick?: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onBookClick }) => {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const headerList = [
    { name: "Home", link: "/" },
    { name: "Classes", link: "/classes" },
    { name: "Workshops", link: "/workshop" },
    { name: "Student Gallery", link: "/gallery" },
    { name: "Exhibitions", link: "/exhibitions" },
    { name: "Mentor", link: "/mentor" },
  ];

  const isActive = (link: string) =>
    link === "/" ? pathname === "/" : pathname?.startsWith(link);

  return (
    <header className="sticky top-0 z-40 w-full bg-[#fcf9f5]/85 backdrop-blur-md border-b border-[#ebe1d3] text-[#2c221e] transition-colors">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 h-20 flex items-center justify-between gap-4">
        {/* Brand Identity */}
        <Link href="/" className="group flex items-center gap-3 shrink-0">
          <span className="w-9 h-9 rounded-full bg-[#a83d1c] text-[#fcf9f5] font-serif italic text-xl flex items-center justify-center shadow-xs transition-transform duration-300 group-hover:scale-105">
            a
          </span>
          <div className="flex flex-col">
            <span className="font-serif text-xl sm:text-[1.35rem] font-normal tracking-tight text-[#1c1512] leading-none">
              Aart Tsom
            </span>
            <span className="text-[10px] uppercase tracking-[0.16em] text-[#8a796c] font-semibold mt-0.5">
              Kathmandu Atelier
            </span>
          </div>
        </Link>

        {/* Desktop Pill Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-1 bg-[#f4ece2]/90 border border-[#e6d7c6] p-1.5 rounded-full shadow-2xs"
        >
          {headerList.map((item) => {
            const active = isActive(item.link);
            return (
              <Link
                key={item.name}
                href={item.link}
                className={`px-4 py-1.5 rounded-full text-xs sm:text-[13px] font-medium transition-all duration-200 ${
                  active
                    ? "bg-[#fffdfa] text-[#a83d1c] font-semibold shadow-2xs border border-[#e8decb]"
                    : "text-[#594a40] hover:text-[#1c1512] hover:bg-[#fffdfa]/60"
                }`}
              >
                {item.name}
              </Link>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          <div className="hidden sm:block">
            <Button
              variant="primary"
              size="sm"
              onClick={onBookClick}
              icon={<ArrowUpRight className="w-3.5 h-3.5 ml-0.5" />}
            >
              Book a Class
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={
              mobileOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={mobileOpen}
            className="lg:hidden p-2.5 rounded-full bg-[#f4ece2] border border-[#e6d7c6] text-[#2c221e] hover:text-[#a83d1c] transition-colors cursor-pointer"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#fcf9f5] border-b border-[#e6ddd0] px-6 pt-3 pb-6 space-y-4 shadow-lg">
          <nav className="flex flex-col space-y-1">
            {headerList.map((item) => {
              const active = isActive(item.link);
              return (
                <Link
                  key={item.name}
                  href={item.link}
                  onClick={() => setMobileOpen(false)}
                  className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    active
                      ? "bg-[#f4ece2] text-[#a83d1c] font-semibold"
                      : "text-[#594a40] hover:bg-[#f7f2eb] hover:text-[#1c1512]"
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
          </nav>

          <div className="pt-2 border-t border-[#ebe1d3] sm:hidden">
            <Button
              variant="primary"
              size="md"
              className="w-full justify-center"
              onClick={() => {
                setMobileOpen(false);
                onBookClick?.();
              }}
            >
              Book a Class
            </Button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
