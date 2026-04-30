"use client";

import { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { banners } from "@/config/banners";
import { siteConfig } from "@/config/site";

// Mapping warna untuk background dan aksen
const colorMap = {
  amber: {
    bg: "from-amber-500/20 via-yellow-500/10 to-orange-500/20",
    text: "text-amber-400",
    stripe: "bg-amber-500/40",
  },
  blue: {
    bg: "from-blue-500/20 via-cyan-500/10 to-teal-500/20",
    text: "text-blue-400",
    stripe: "bg-blue-500/40",
  },
  purple: {
    bg: "from-purple-500/20 via-pink-500/10 to-rose-500/20",
    text: "text-purple-400",
    stripe: "bg-purple-500/40",
  },
  green: {
    bg: "from-green-500/20 via-emerald-500/10 to-teal-500/20",
    text: "text-green-400",
    stripe: "bg-green-500/40",
  },
  red: {
    bg: "from-red-500/20 via-rose-500/10 to-pink-500/20",
    text: "text-red-400",
    stripe: "bg-red-500/40",
  },
  pink: {
    bg: "from-pink-500/20 via-rose-500/10 to-red-500/20",
    text: "text-pink-400",
    stripe: "bg-pink-500/40",
  },
  cyan: {
    bg: "from-cyan-500/20 via-teal-500/10 to-blue-500/20",
    text: "text-cyan-400",
    stripe: "bg-cyan-500/40",
  },
};

export function BannerCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % banners.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + banners.length) % banners.length);
  }, []);

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 5000);
  };

  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(nextSlide, 4000);
    return () => clearInterval(interval);
  }, [isAutoPlaying, nextSlide]);

  const currentBanner = banners[currentIndex];
  const colors = colorMap[currentBanner.bgColor as keyof typeof colorMap] || colorMap.amber;

  return (
    <section className="relative py-6 md:py-8">
      <div className="container mx-auto px-4">
        <div className="relative overflow-hidden rounded-2xl">
          {/* Main Banner */}
          <div
            className={`relative flex min-h-[200px] items-center justify-center bg-gradient-to-r ${colors.bg} p-6 transition-all duration-500 md:min-h-[280px] md:p-10`}
          >
            {/* Grid Pattern Background */}
            <div
              className="absolute inset-0 opacity-30"
              style={{
                backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
                backgroundSize: "40px 40px",
              }}
            />

            {/* Diagonal Stripes Decoration */}
            <div className="absolute -left-4 bottom-0 top-0 w-20 overflow-hidden">
              <div className="absolute inset-0 flex flex-col gap-1">
                {[...Array(20)].map((_, i) => (
                  <div
                    key={i}
                    className={`h-4 w-full -skew-x-12 ${colors.stripe}`}
                    style={{ marginLeft: `${i * 2}px` }}
                  />
                ))}
              </div>
            </div>

            <div className="absolute -right-4 bottom-0 top-0 w-20 overflow-hidden">
              <div className="absolute inset-0 flex flex-col gap-1">
                {[...Array(20)].map((_, i) => (
                  <div
                    key={i}
                    className={`h-4 w-full skew-x-12 ${colors.stripe}`}
                    style={{ marginRight: `${i * 2}px` }}
                  />
                ))}
              </div>
            </div>

            {/* Content */}
            <div className="relative z-10 text-center">
              {/* Logo Badge */}
              <div className="mb-4 inline-flex items-center justify-center rounded-lg bg-card/80 px-4 py-2 backdrop-blur">
                <span className="text-xl font-bold text-primary">
                  {siteConfig.name.substring(0, 2).toUpperCase()}
                </span>
              </div>

              {/* Subtitle */}
              <div className="mb-2 flex items-center justify-center gap-2">
                <span
                  className={`font-mono text-sm font-bold tracking-wider md:text-base ${colors.text}`}
                >
                  {currentBanner.subtitle}
                </span>
              </div>

              {/* Main Title */}
              <h2
                className={`mb-2 text-3xl font-black tracking-tight md:text-5xl ${colors.text}`}
              >
                {currentBanner.title}
              </h2>

              {/* Description */}
              <p className="mb-4 text-sm text-muted-foreground md:text-base">
                {currentBanner.description}
              </p>

              {/* Contact Info Pills */}
              <div className="flex flex-wrap items-center justify-center gap-2">
                <span className="rounded-full bg-card/80 px-3 py-1 text-xs backdrop-blur">
                  @{siteConfig.name.toLowerCase()}
                </span>
                <span className="rounded-full bg-card/80 px-3 py-1 text-xs backdrop-blur">
                  cs@{siteConfig.name.toLowerCase()}.com
                </span>
                <span className="rounded-full bg-card/80 px-3 py-1 text-xs backdrop-blur">
                  www.{siteConfig.name.toLowerCase()}.com
                </span>
              </div>
            </div>
          </div>

          {/* Navigation Arrows */}
          <Button
            variant="ghost"
            size="icon"
            className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-card/50 backdrop-blur hover:bg-card/80"
            onClick={prevSlide}
          >
            <ChevronLeft className="h-5 w-5" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-card/50 backdrop-blur hover:bg-card/80"
            onClick={nextSlide}
          >
            <ChevronRight className="h-5 w-5" />
          </Button>

          {/* Dots Navigation */}
          <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
            {banners.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`h-2 rounded-full transition-all ${
                  index === currentIndex
                    ? "w-6 bg-primary"
                    : "w-2 bg-muted-foreground/50 hover:bg-muted-foreground"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
