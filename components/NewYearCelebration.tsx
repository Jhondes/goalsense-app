
"use client";

import { useEffect, useState } from "react";
import { ArrowRight, X, Sparkles } from "lucide-react";

const STORAGE_KEY = "goalsense_new_year_2027_dismissed";

export default function NewYearCelebration() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const now = new Date();
    const start = new Date(2027, 0, 1);
    const end = new Date(2027, 0, 8);

    const isWithinCelebrationPeriod =
      now >= start && now < end;

    if (
      isWithinCelebrationPeriod &&
      localStorage.getItem(STORAGE_KEY) !== "true"
    ) {
      setIsOpen(true);
    }
  }, []);

  const closeCelebration = () => {
    localStorage.setItem(STORAGE_KEY, "true");
    setIsOpen(false);
  };

  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeCelebration();
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 px-4 py-6 backdrop-blur-sm"
      onClick={closeCelebration}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="new-year-title"
        className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-emerald-400/40 bg-gradient-to-br from-[#07150e] via-[#081b11] to-[#030806] p-7 text-center shadow-2xl shadow-emerald-500/10 sm:p-10"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Decorative glow */}
        <div className="pointer-events-none absolute -left-20 -top-20 h-48 w-48 rounded-full bg-emerald-400/20 blur-[80px]" />
        <div className="pointer-events-none absolute -bottom-20 -right-20 h-48 w-48 rounded-full bg-yellow-400/10 blur-[80px]" />

        {/* Close button */}
        <button
          onClick={closeCelebration}
          aria-label="Close New Year celebration"
          className="absolute right-4 top-4 rounded-full bg-white/10 p-2 text-gray-300 transition hover:bg-white/20 hover:text-white"
        >
          <X size={20} />
        </button>

        {/* Celebration icon */}
        <div className="relative mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-emerald-400/30 bg-emerald-400/10 text-emerald-400">
          <Sparkles size={30} />
        </div>

        {/* Branding */}
        <p className="relative text-xl font-extrabold tracking-tight text-white">
          Goal<span className="text-emerald-400">Sense.</span>
        </p>

        <p className="relative mt-6 text-xs font-bold uppercase tracking-[0.35em] text-amber-300">
          A new chapter begins
        </p>

        <h2
          id="new-year-title"
          className="relative mt-2 text-4xl font-black tracking-tight text-white sm:text-5xl"
        >
          Happy{" "}
          <span className="bg-gradient-to-r from-yellow-300 to-amber-500 bg-clip-text text-transparent">
            New Year!
          </span>
        </h2>

        <p className="relative mt-5 text-sm leading-7 text-gray-300 sm:text-base">
          Thank you for being part of the GoalSense community
          in 2026. Your support, trust and feedback continue
          to inspire us to build a better football prediction
          experience.
        </p>

        <p className="relative mt-4 text-sm font-medium leading-7 text-gray-300 sm:text-base">
          Here's to a smarter, stronger and more exciting{" "}
          <span className="font-extrabold text-emerald-400">
            2027
          </span>{" "}
          together!
        </p>

        {/* CTA */}
        <button
          onClick={closeCelebration}
          className="relative mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-green-400 to-emerald-600 px-6 py-4 text-sm font-extrabold text-black shadow-lg shadow-emerald-500/20 transition hover:scale-[1.02] hover:shadow-emerald-500/40 sm:w-auto"
        >
          Let's Make 2027 Bigger
          <ArrowRight size={18} />
        </button>

        <p className="relative mt-5 text-[10px] font-medium uppercase tracking-widest text-gray-500">
          Together, we move forward.
        </p>
      </div>
    </div>
  );
}
