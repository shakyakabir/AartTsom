"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams, notFound } from "next/navigation";
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Clock,
  Palette,
  ShieldCheck,
  Sparkles,
  User,
  Users,
} from "lucide-react";
import {
  programsData,
  type ProgramCardProps,
} from "@/app/features/mock/ProgramCardData";
import ProgramCard from "@/app/components/card/ProgramCard";

function toSlug(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

const START_SESSIONS = [
  "Next Monthly Intake — 1st Week",
  "Following Intake — 2nd Week",
  "Flexible Trial / Studio Intro",
] as const;

export default function ClassDetailPage() {
  const params = useParams<{ slug: string }>();
  const slugParam = params?.slug ?? "";

  const program: ProgramCardProps | undefined = useMemo(() => {
    if (!programsData?.length) return undefined;
    return (
      programsData.find(
        (item) =>
          (item.id && toSlug(item.id) === slugParam) ||
          toSlug(item.title) === slugParam,
      ) ?? programsData[0]
    );
  }, [slugParam]);

  if (!program) {
    notFound();
  }

  const relatedPrograms = useMemo(() => {
    return programsData
      .filter((item) => item.title !== program.title)
      .slice(0, 3);
  }, [program.title]);

  const [selectedSession, setSelectedSession] = useState<string>(
    START_SESSIONS[0],
  );
  const [seats, setSeats] = useState<number>(1);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [submittedBooking, setSubmittedBooking] = useState<{
    reference: string;
    studentName: string;
    session: string;
    seats: number;
  } | null>(null);

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim()) return;

    const reference = `TSOM-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedBooking({
      reference,
      studentName: fullName.trim(),
      session: selectedSession,
      seats,
    });
  };

  return (
    <main className="relative overflow-hidden bg-[#fcf9f5] text-[#2c221e] py-10 sm:py-16 px-4 sm:px-8 lg:px-12 antialiased selection:bg-[#a83d1c] selection:text-white">
      {/* Ambient Glow */}
      <div className="absolute -top-24 right-1/4 w-96 h-96 bg-[#f2e2d2] rounded-full blur-3xl opacity-50 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto space-y-12">
        {/* Top Breadcrumb / Back Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/classes"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#594a40] hover:text-[#1c1512] transition-colors group"
          >
            <ArrowLeft className="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-1" />
            <span>Back to All Classes</span>
          </Link>

          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#f5ece2] border border-[#e6d7c6] text-[11px] font-bold uppercase tracking-[0.12em] text-[#a83d1c]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{program.category}</span>
          </span>
        </div>

        {/* Main Detail + Booking Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Artwork Preview, Overview & Syllabus Details */}
          <div className="lg:col-span-7 space-y-8">
            {/* Hero Image Card */}
            <div className="bg-[#fffdfa] rounded-[1.75rem] p-3 sm:p-4 border border-[#e6ddd0] shadow-[0_8px_30px_-14px_rgba(44,34,30,0.07)]">
              <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden bg-[#e5d9c8]">
                <Image
                  src={program.image}
                  alt={program.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1c1512]/45 via-transparent to-[#1c1512]/15 pointer-events-none" />

                <div className="absolute top-3.5 left-3.5 flex flex-wrap gap-2">
                  <span className="px-3 py-1 rounded-full bg-[#fffdfa]/92 backdrop-blur-md text-xs font-semibold text-[#2c221e] border border-white/60">
                    {program.ageRange}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-[#1c1512]/70 backdrop-blur-md text-xs font-medium text-[#fcf9f5] border border-white/15">
                    {program.format}
                  </span>
                </div>
              </div>
            </div>

            {/* Title & Description */}
            <div className="space-y-4 border-b border-[#e6ddd0] pb-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-bold uppercase tracking-[0.12em] text-[#a83d1c]">
                  Studio Program Overview
                </span>
                <span className="text-lg sm:text-xl font-semibold text-[#1c1512] bg-[#f6efe6] border border-[#e8decb] px-4 py-1 rounded-full">
                  {program.price}
                </span>
              </div>

              <h1 className="font-serif text-3xl sm:text-5xl text-[#1c1512] font-normal tracking-tight leading-[1.1]">
                {program.title}
              </h1>

              <p className="text-sm sm:text-base text-[#594a40] leading-relaxed">
                {program.description}
              </p>
            </div>

            {/* Key Specs Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-[#f7f2eb] border border-[#e6ddd0] rounded-2xl p-4 flex items-start gap-3">
                <span className="p-2 rounded-xl bg-[#fffdfa] border border-[#e6ddd0] text-[#a83d1c] shrink-0">
                  <Clock className="w-4 h-4" />
                </span>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#8a796c]">
                    Duration &amp; Pace
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-[#1c1512]">
                    {program.duration}
                  </p>
                </div>
              </div>

              <div className="bg-[#f7f2eb] border border-[#e6ddd0] rounded-2xl p-4 flex items-start gap-3">
                <span className="p-2 rounded-xl bg-[#fffdfa] border border-[#e6ddd0] text-[#a83d1c] shrink-0">
                  <Calendar className="w-4 h-4" />
                </span>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#8a796c]">
                    Studio Schedule
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-[#1c1512]">
                    {program.schedule}
                  </p>
                </div>
              </div>

              <div className="bg-[#f7f2eb] border border-[#e6ddd0] rounded-2xl p-4 flex items-start gap-3">
                <span className="p-2 rounded-xl bg-[#fffdfa] border border-[#e6ddd0] text-[#a83d1c] shrink-0">
                  <User className="w-4 h-4" />
                </span>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#8a796c]">
                    Lead Instructor
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-[#1c1512]">
                    {program.instructor}
                  </p>
                </div>
              </div>

              <div className="bg-[#f7f2eb] border border-[#e6ddd0] rounded-2xl p-4 flex items-start gap-3">
                <span className="p-2 rounded-xl bg-[#fffdfa] border border-[#e6ddd0] text-[#a83d1c] shrink-0">
                  <Palette className="w-4 h-4" />
                </span>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#8a796c]">
                    Materials Provided
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-[#1c1512]">
                    {program.materials}
                  </p>
                </div>
              </div>
            </div>

            {/* What You Will Practice */}
            <div className="bg-[#fffdfa] border border-[#e6ddd0] rounded-[1.75rem] p-6 sm:p-7 space-y-4">
              <h2 className="font-serif text-2xl text-[#1c1512] font-normal">
                What You&apos;ll Focus On in Studio
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-[#3d312a]">
                {[
                  "Foundational proportion, value & composition",
                  "1-on-1 critiques & guided demonstrations",
                  "Working from observation & structured exercises",
                  "Building finished pieces at a comfortable pace",
                ].map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#a83d1c] shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Column: Sticky Booking Card */}
          <aside className="lg:col-span-5 lg:sticky lg:top-8">
            <div className="bg-[#fffdfa] border border-[#e6ddd0] rounded-[1.75rem] p-6 sm:p-7 shadow-[0_14px_38px_-16px_rgba(44,34,30,0.12)] space-y-6">
              <div className="border-b border-[#ece2d5] pb-5 flex items-baseline justify-between gap-4">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#a83d1c]">
                    Reserve Your Easel
                  </p>
                  <h2 className="font-serif text-2xl sm:text-3xl text-[#1c1512] font-normal mt-1">
                    Book This Class
                  </h2>
                </div>
                <div className="text-right">
                  <span className="font-serif text-2xl text-[#1c1512]">
                    {program.price}
                  </span>
                  <p className="text-[11px] text-[#736356]">
                    {program.duration}
                  </p>
                </div>
              </div>

              {submittedBooking ? (
                <div className="bg-[#f4ece2] border border-[#e3d5c5] rounded-2xl p-5 space-y-4">
                  <div className="flex items-center gap-2.5 text-[#a83d1c]">
                    <CheckCircle2 className="w-5 h-5 shrink-0" />
                    <span className="text-xs font-bold uppercase tracking-[0.1em]">
                      Spot Request Received
                    </span>
                  </div>

                  <p className="font-serif text-2xl text-[#1c1512]">
                    We look forward to welcoming you,{" "}
                    {submittedBooking.studentName}.
                  </p>

                  <div className="bg-[#fffdfa] border border-[#e6ddd0] rounded-xl p-3.5 text-xs space-y-1.5 text-[#594a40]">
                    <p>
                      <strong className="text-[#1c1512]">Reference:</strong>{" "}
                      {submittedBooking.reference}
                    </p>
                    <p>
                      <strong className="text-[#1c1512]">Class:</strong>{" "}
                      {program.title}
                    </p>
                    <p>
                      <strong className="text-[#1c1512]">Start Window:</strong>{" "}
                      {submittedBooking.session}
                    </p>
                    <p>
                      <strong className="text-[#1c1512]">Seats:</strong>{" "}
                      {submittedBooking.seats}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedBooking(null);
                      setFullName("");
                      setEmail("");
                      setPhone("");
                      setNotes("");
                    }}
                    className="w-full py-2.5 px-4 rounded-xl border border-[#d8cab8] bg-[#fffdfa] hover:bg-[#f7f2eb] text-xs font-semibold text-[#2c221e] transition-colors cursor-pointer"
                  >
                    Book Another Spot
                  </button>
                </div>
              ) : (
                <form onSubmit={handleBookingSubmit} className="space-y-4">
                  {/* Starting Intake */}
                  <div className="space-y-1.5">
                    <label className="block text-[11px] font-bold uppercase tracking-[0.1em] text-[#5e4e42]">
                      Preferred Start Window
                    </label>
                    <div className="grid grid-cols-1 gap-2">
                      {START_SESSIONS.map((session) => {
                        const active = selectedSession === session;
                        return (
                          <button
                            key={session}
                            type="button"
                            onClick={() => setSelectedSession(session)}
                            className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm transition-all cursor-pointer ${
                              active
                                ? "bg-[#1c1512] text-[#fffdfa] border-[#1c1512] font-medium"
                                : "bg-[#f7f2eb] text-[#3d312a] border-[#e6ddd0] hover:border-[#c9b7a2]"
                            }`}
                          >
                            {session}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Seats Selector */}
                  <div className="space-y-1.5">
                    <label
                      htmlFor="booking-seats"
                      className="block text-[11px] font-bold uppercase tracking-[0.1em] text-[#5e4e42]"
                    >
                      Number of Spots (Max 8 per group)
                    </label>
                    <div className="flex items-center gap-2">
                      {[1, 2, 3, 4].map((count) => (
                        <button
                          key={count}
                          type="button"
                          onClick={() => setSeats(count)}
                          className={`flex-1 py-2 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
                            seats === count
                              ? "bg-[#a83d1c] text-white border-[#a83d1c]"
                              : "bg-[#fffdfa] text-[#3d312a] border-[#e2d6c7] hover:bg-[#f7f2eb]"
                          }`}
                        >
                          {count} {count === 1 ? "Spot" : "Spots"}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Student Name */}
                  <div className="space-y-1.5">
                    <label
                      htmlFor="booking-name"
                      className="block text-[11px] font-bold uppercase tracking-[0.1em] text-[#5e4e42]"
                    >
                      Full Name *
                    </label>
                    <input
                      id="booking-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Aarav Sharma"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#fffdfa] border border-[#e2d6c7] text-xs sm:text-sm text-[#1c1512] placeholder:text-[#9c897a] focus:outline-none focus:border-[#a83d1c] focus:ring-2 focus:ring-[#a83d1c]/15"
                    />
                  </div>

                  {/* Email & Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="booking-email"
                        className="block text-[11px] font-bold uppercase tracking-[0.1em] text-[#5e4e42]"
                      >
                        Email *
                      </label>
                      <input
                        id="booking-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#fffdfa] border border-[#e2d6c7] text-xs sm:text-sm text-[#1c1512] placeholder:text-[#9c897a] focus:outline-none focus:border-[#a83d1c] focus:ring-2 focus:ring-[#a83d1c]/15"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="booking-phone"
                        className="block text-[11px] font-bold uppercase tracking-[0.1em] text-[#5e4e42]"
                      >
                        Phone (Optional)
                      </label>
                      <input
                        id="booking-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+977 98..."
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#fffdfa] border border-[#e2d6c7] text-xs sm:text-sm text-[#1c1512] placeholder:text-[#9c897a] focus:outline-none focus:border-[#a83d1c] focus:ring-2 focus:ring-[#a83d1c]/15"
                      />
                    </div>
                  </div>

                  {/* Experience / Notes */}
                  <div className="space-y-1.5">
                    <label
                      htmlFor="booking-notes"
                      className="block text-[11px] font-bold uppercase tracking-[0.1em] text-[#5e4e42]"
                    >
                      Experience or Questions
                    </label>
                    <textarea
                      id="booking-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Complete beginner, left-handed, or preferred time slot..."
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#fffdfa] border border-[#e2d6c7] text-xs sm:text-sm text-[#1c1512] placeholder:text-[#9c897a] focus:outline-none focus:border-[#a83d1c] focus:ring-2 focus:ring-[#a83d1c]/15 resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 px-6 rounded-xl bg-[#a83d1c] hover:bg-[#8c3014] text-white text-xs sm:text-sm font-semibold transition-colors shadow-xs cursor-pointer"
                  >
                    Request Studio Booking
                  </button>
                </form>
              )}

              <div className="pt-4 border-t border-[#ece2d5] space-y-2 text-xs text-[#6e5d52]">
                <div className="flex items-center gap-2">
                  <Users className="w-3.5 h-3.5 text-[#a83d1c] shrink-0" />
                  <span>Small-group studio cap of 8 students</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#a83d1c] shrink-0" />
                  <span>No payment required until your spot is confirmed</span>
                </div>
              </div>
            </div>
          </aside>
        </div>

        {/* Other Classes */}
        {relatedPrograms.length > 0 && (
          <section className="pt-8 border-t border-[#e6ddd0] space-y-6">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#a83d1c]">
                Explore Further
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl text-[#1c1512] font-normal mt-1">
                More Studio Classes
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8">
              {relatedPrograms.map((item) => (
                <ProgramCard key={item.id ?? item.title} {...item} />
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
