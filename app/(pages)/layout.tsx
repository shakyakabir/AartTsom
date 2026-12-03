"use client";

import React from "react";
import Link from "next/link";
import { MapPin, Mail, ArrowUpRight } from "lucide-react";
import Navbar from "../components/layout/Header";

interface UserLayoutProps {
  children: React.ReactNode;
  onBookClick?: () => void;
}

const UserLayout: React.FC<UserLayoutProps> = ({ children, onBookClick }) => {
  const currentYear = new Date().getFullYear();

  const studioLinks = [
    { name: "Classes", href: "/classes" },
    { name: "Workshops", href: "/workshop" },
    { name: "Student Gallery", href: "/gallery" },
    { name: "Exhibitions", href: "/exhibitions" },
    { name: "Mentor", href: "/mentor" },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#fcf9f5] text-[#2c221e] antialiased selection:bg-[#a83d1c] selection:text-white">
      {/* Sticky Header */}
      <Navbar onBookClick={onBookClick} />

      {/* Main Content */}
      <main className="flex-grow w-full px-4 sm:px-6 lg:px-10 pt-2 pb-12">
        {children}
      </main>

      {/* Editorial Studio Footer */}
      <footer className="bg-[#1c1512] text-[#e8ddd0] border-t border-[#332722]">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-white/10">
            {/* Brand Column */}
            <div className="lg:col-span-5 space-y-4">
              <Link href="/" className="inline-flex items-center gap-3 group">
                <span className="w-9 h-9 rounded-full bg-[#a83d1c] text-[#fcf9f5] font-serif italic text-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                  a
                </span>
                <div>
                  <span className="font-serif text-xl text-[#fffdfa] block leading-none">
                    Aart Tsom
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.16em] text-[#b5a394] font-semibold mt-1 block">
                    Kathmandu Atelier
                  </span>
                </div>
              </Link>

              <p className="text-sm text-[#c4b4a6] leading-relaxed max-w-sm">
                A dedicated studio for classical observation, natural pigment
                craft, Paubha traditions, and contemporary mixed media in the
                Kathmandu Valley.
              </p>

              <div className="pt-1 flex items-center gap-3">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Aart Tsom on Instagram"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-medium text-[#f5eee6] transition-colors"
                >
                  {/* <Instagram className="w-3.5 h-3.5 text-[#e67856]" /> */}
                  <span>Instagram</span>
                  <ArrowUpRight className="w-3 h-3 text-[#a89789]" />
                </a>
              </div>
            </div>

            {/* Navigation Column */}
            <div className="lg:col-span-3 space-y-3.5">
              <h3 className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#e67856]">
                Atelier &amp; Study
              </h3>
              <ul className="space-y-2.5 text-sm text-[#d2c3b5]">
                {studioLinks.map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className="hover:text-[#fffdfa] hover:translate-x-0.5 inline-block transition-all duration-150"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Studio Location & Inquiries Column */}
            <div className="lg:col-span-4 space-y-3.5">
              <h3 className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#e67856]">
                Visit &amp; Inquiries
              </h3>
              <div className="space-y-3 text-sm text-[#d2c3b5]">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#e67856] shrink-0 mt-0.5" />
                  <span>
                    Kathmandu Valley, Nepal • Open by Term &amp; Appointment
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#e67856] shrink-0" />
                  <a
                    href="mailto:hello@aarttsom.com"
                    className="hover:text-[#fffdfa] transition-colors"
                  >
                    hello@aarttsom.com
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Copyright Bar */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#9e8d7f]">
            <p>&copy; {currentYear} Aart Tsom. All rights reserved.</p>
            <p>Crafted for painters, learners &amp; pigment seekers.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default UserLayout;
