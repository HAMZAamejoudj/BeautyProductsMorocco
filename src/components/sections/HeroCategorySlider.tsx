"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, ArrowUpRight } from "lucide-react";
import { Link } from "@/i18n/navigation";

export interface HeroCategorySlide {
  slug: string;
  title: string;
  subtitle: string;
  image: string;
}

export function HeroCategorySlider({
  slides,
}: {
  slides: HeroCategorySlide[];
}) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || slides.length <= 1) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const id = window.setInterval(() => {
      setActive((prev) => (prev + 1) % slides.length);
    }, 4200);
    return () => window.clearInterval(id);
  }, [paused, slides.length]);

  const goPrev = () =>
    setActive((prev) => (prev - 1 + slides.length) % slides.length);
  const goNext = () => setActive((prev) => (prev + 1) % slides.length);

  return (
    <div
      className="relative mx-auto w-full max-w-[520px] select-none"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* 3D Perspective Stage */}
      <div
        className="relative aspect-square w-full"
        style={{ perspective: "1200px", transformStyle: "preserve-3d" }}
      >
        {slides.map((slide, idx) => {
          const total = slides.length;
          let diff = (idx - active + total) % total;
          if (diff > total / 2) diff -= total;

          const isActive = diff === 0;
          const isNext = diff === 1;
          const isPrev = diff === -1;

          let transform =
            "translate3d(0, 0, -240px) rotateY(0deg) scale(0.76)";
          let opacity = 0;
          let zIndex = 10;
          let pointerEvents: "auto" | "none" = "none";

          if (isActive) {
            transform = "translate3d(0, 0, 0px) rotateY(0deg) scale(1)";
            opacity = 1;
            zIndex = 30;
            pointerEvents = "auto";
          } else if (isNext) {
            transform =
              "translate3d(18%, 0, -130px) rotateY(-18deg) scale(0.86)";
            opacity = 0.7;
            zIndex = 20;
            pointerEvents = "auto";
          } else if (isPrev) {
            transform =
              "translate3d(-18%, 0, -130px) rotateY(18deg) scale(0.86)";
            opacity = 0.7;
            zIndex = 20;
            pointerEvents = "auto";
          }

          return (
            <div
              key={slide.slug}
              onClick={() => {
                if (!isActive) setActive(idx);
              }}
              style={{
                transform,
                opacity,
                zIndex,
                pointerEvents,
                transition:
                  "transform 700ms cubic-bezier(0.22, 1, 0.36, 1), opacity 600ms ease",
              }}
              className={`absolute inset-0 overflow-hidden rounded-3xl border border-white/25 bg-[#153B24] shadow-[0_28px_65px_-20px_rgba(0,0,0,0.65)] ${
                isActive ? "cursor-default" : "cursor-pointer"
              }`}
            >
              <Image
                src={slide.image}
                alt={slide.title}
                fill
                priority={idx === 0}
                sizes="(max-width: 1024px) 92vw, 520px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D2617]/85 via-[#0D2617]/15 to-transparent" />

              {isActive && (
                <Link
                  href={`/categories/${slide.slug}`}
                  className="group absolute inset-x-4 bottom-4 flex items-center justify-between gap-3 rounded-2xl border border-white/20 bg-[#102D1C]/80 px-5 py-3.5 text-white backdrop-blur-md transition hover:border-[#ecd086]/60 hover:bg-[#102D1C]/95"
                >
                  <div className="min-w-0">
                    <p className="truncate font-serif text-lg font-bold text-white sm:text-xl">
                      {slide.title}
                    </p>
                    <p className="mt-0.5 truncate text-xs text-[#E7EED0]">
                      {slide.subtitle}
                    </p>
                  </div>
                  <span className="organica-gold-btn inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-transform group-hover:scale-105">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </Link>
              )}
            </div>
          );
        })}
      </div>

      {/* Controls & Slide Indicators */}
      <div className="mt-5 flex items-center justify-between px-2">
        <div className="flex items-center gap-2">
          {slides.map((slide, idx) => (
            <button
              key={slide.slug}
              type="button"
              onClick={() => setActive(idx)}
              aria-label={slide.title}
              className={`h-2 rounded-full transition-all duration-300 ${
                idx === active
                  ? "w-8 bg-[#ecd086]"
                  : "w-2.5 bg-white/30 hover:bg-white/60"
              }`}
            />
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous category"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition hover:border-[#ecd086] hover:bg-white/20"
          >
            <ChevronLeft className="h-4 w-4 rtl:rotate-180" />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next category"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition hover:border-[#ecd086] hover:bg-white/20"
          >
            <ChevronRight className="h-4 w-4 rtl:rotate-180" />
          </button>
        </div>
      </div>
    </div>
  );
}
