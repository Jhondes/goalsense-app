
"use client";

import { useEffect, useRef, useState } from "react";

const slides = [
  {
    id: "telegram",
    label: "GOALSENSE TELEGRAM",
    title: "STAY CONNECTED.",
    subtitle: "NEVER MISS AN UPDATE.",
    description: "Football updates, announcements and more.",
    button: "JOIN COMMUNITY",
    href: "https://t.me/goalsenseapp",
    type: "telegram",
  },
  {
    id: "youtube",
    label: "GOALSENSE YOUTUBE",
    title: "WATCH. LEARN. PREDICT.",
    subtitle: "FOOTBALL ANALYSIS & INSIGHTS.",
    description: "Tutorials, football insights and GoalSense guides.",
    button: "SUBSCRIBE NOW",
    href: "https://www.youtube.com/@GoalSenseApp",
    type: "youtube",
  },
];

export default function AdBanner() {
  const [active, setActive] = useState(0);
  const touchStart = useRef(0);

  const next = () => {
    setActive((prev) => (prev + 1) % slides.length);
  };

  const previous = () => {
    setActive((prev) =>
      prev === 0 ? slides.length - 1 : prev - 1
    );
  };

  // AUTOMATIC SLIDE ROTATION
  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % slides.length);
    }, 5500);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative z-10 mx-auto w-full max-w-6xl px-4 py-2">

      {/* COMMUNITY CAROUSEL */}
      <div
        className="relative"
        onTouchStart={(e) => {
          touchStart.current = e.touches[0].clientX;
        }}
        onTouchEnd={(e) => {
          const difference =
            touchStart.current - e.changedTouches[0].clientX;

          if (Math.abs(difference) > 50) {
            difference > 0 ? next() : previous();
          }
        }}
      >

        {/* SLIDE VIEWPORT */}
        <div className="overflow-hidden rounded-xl">

          <div
            className="flex transition-transform duration-700 ease-in-out"
            style={{
              width: `${slides.length * 100}%`,
              transform: `translateX(-${active * (100 / slides.length)}%)`,
            }}
          >

            {slides.map((slide) => (
              <div
                key={slide.id}
                className="shrink-0"
                style={{
                  width: `${100 / slides.length}%`,
                }}
              >

                <a
                  href={slide.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={
                    slide.type === "telegram"
                      ? "Join GoalSense Telegram Community"
                      : "Subscribe to MULA BETTING on YouTube"
                  }
                  className="group block"
                >

                  {/* TELEGRAM BANNER */}
                  {slide.type === "telegram" ? (

                    <div className="relative h-[112px] overflow-hidden rounded-xl border border-[#229ED9]/40 bg-gradient-to-r from-[#102b43] to-[#090e19] shadow-lg sm:h-[135px] md:h-[155px]">

                      <div className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-[#38bdf8] to-transparent" />

                      <div className="absolute -right-5 -top-12 h-40 w-40 rounded-full border border-[#38bdf8]/10" />

                      <div className="absolute -right-1 -bottom-20 h-44 w-44 rounded-full border border-[#38bdf8]/10" />

                      <div className="relative z-10 flex h-full w-[85%] flex-col justify-center pl-5 sm:w-[75%] sm:pl-7">

                        <div className="mb-1 flex items-center gap-2">
                          <span className="h-px w-5 bg-[#38bdf8]" />

                          <span className="text-[8px] font-bold uppercase tracking-[0.18em] text-[#38bdf8] sm:text-[10px]">
                            {slide.label}
                          </span>
                        </div>

                        <h3 className="text-[17px] font-extrabold leading-tight text-white sm:text-xl md:text-2xl">
                          {slide.title}
                        </h3>

                        <p className="mt-1 text-[10px] font-semibold text-[#38bdf8] sm:text-sm">
                          {slide.subtitle}
                        </p>

                        <div className="mt-2 flex items-center gap-3">
                          <span className="inline-flex rounded-md bg-[#38bdf8] px-3 py-1.5 text-[9px] font-bold text-[#07111e] transition group-hover:bg-[#7dd3fc] sm:px-4 sm:py-2 sm:text-[11px]">
                            {slide.button} →
                          </span>

                          <span className="hidden text-[10px] text-gray-400 sm:inline">
                            {slide.description}
                          </span>
                        </div>

                      </div>
                    </div>

                  ) : (

                    /* YOUTUBE BANNER */
                    <div className="relative h-[112px] overflow-hidden rounded-xl border border-emerald-500/40 bg-gradient-to-r from-[#050806] via-[#071a12] to-[#020504] shadow-lg sm:h-[135px] md:h-[155px]">

                      {/* LEFT ACCENT */}
                      <div className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-emerald-400 to-emerald-900" />

                      {/* DECORATIVE CIRCLES */}
                      <div className="absolute -right-5 -top-12 h-40 w-40 rounded-full border border-emerald-400/10" />

                      <div className="absolute -right-1 -bottom-20 h-44 w-44 rounded-full border border-emerald-400/10" />

                      {/* CONTENT */}
                      <div className="relative z-10 flex h-full w-[90%] flex-col justify-center pl-5 sm:w-[85%] sm:pl-7">

                        <div className="mb-1 flex items-center gap-2">
                          <span className="h-px w-5 bg-emerald-400" />

                          <span className="text-[8px] font-bold uppercase tracking-[0.18em] text-emerald-400 sm:text-[10px]">
                            {slide.label}
                          </span>
                        </div>

                        <h3 className="text-[16px] font-extrabold leading-tight tracking-tight text-white sm:text-xl md:text-2xl">
                          {slide.title}
                        </h3>

                        <p className="mt-1 text-[9px] font-bold text-emerald-400 sm:text-sm">
                          {slide.subtitle}
                        </p>

                        <div className="mt-2 flex items-center gap-3">
                          <span className="inline-flex rounded-md bg-[#FF0000] px-3 py-1.5 text-[9px] font-bold text-white transition group-hover:bg-[#CC0000] sm:px-4 sm:py-2 sm:text-[11px]">
  {slide.button} →
</span>

                          <span className="hidden text-[10px] text-gray-400 sm:inline">
                            {slide.description}
                          </span>
                        </div>

                      </div>

                      {/* YOUTUBE PLAY ICON */}
                      <div className="absolute right-5 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-xl border border-emerald-400/20 bg-emerald-400/10 sm:right-8 sm:h-14 sm:w-14">
                        <svg
                          viewBox="0 0 24 24"
                          className="h-6 w-6 fill-emerald-400 sm:h-8 sm:w-8"
                          aria-hidden="true"
                        >
                          <path d="M8 5.5v13l11-6.5z" />
                        </svg>
                      </div>

                    </div>
                  )}

                </a>
              </div>
            ))}
          </div>
        </div>

        {/* CAROUSEL INDICATORS */}
        <div className="mt-2 flex justify-center gap-2">

          {slides.map((slide, index) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => setActive(index)}
              aria-label={`Go to ${slide.label} slide`}
              aria-current={active === index ? "true" : undefined}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                active === index
                  ? slide.type === "telegram"
                    ? "w-6 bg-[#38bdf8]"
                    : "w-6 bg-emerald-400"
                  : "w-1.5 bg-white/30"
              }`}
            />
          ))}

        </div>

      </div>
    </section>
  );
}
