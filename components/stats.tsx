"use client";

import { useEffect, useRef } from "react";

const stats = [
  {
    value: "40%",
    label: "Reduction",
    description: "Average reduction in preliminary design time.",
  },
  {
    value: "$2.3M",
    label: "Saved",
    description: "In material waste optimization across partner projects last year.",
  },
  {
    value: "15M+",
    label: "Square Feet",
    description: "Of sustainable architecture analyzed and optimized.",
  },
];

export function Stats() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fade-up");
            entry.target.classList.remove("opacity-0");
          }
        });
      },
      { threshold: 0.15 }
    );

    const elements = sectionRef.current?.querySelectorAll(".animate-on-scroll");
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="relative py-32 lg:py-40 overflow-hidden">
      {/* Decorative background */}
      <div className="absolute inset-0 arch-grid opacity-50" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-20 lg:mb-28">
          <div className="flex items-center justify-center gap-4 mb-6 opacity-0 animate-on-scroll">
            <div className="w-12 h-px bg-accent/50" />
            <span className="text-xs font-light tracking-widest text-accent uppercase">
              Impact
            </span>
            <div className="w-12 h-px bg-accent/50" />
          </div>
          <h2 className="font-cormorant text-4xl sm:text-5xl md:text-6xl font-light tracking-tight opacity-0 animate-on-scroll animation-delay-100">
            Measurable <span className="text-gold-gradient">Impact</span>
          </h2>
          <p className="mt-6 text-lg font-light text-secondary/60 max-w-2xl mx-auto opacity-0 animate-on-scroll animation-delay-200">
            Since our inception, ArchAI has partnered with leading firms worldwide
            to redefine efficiency.
          </p>
        </div>

        {/* Stats grid */}
        <div className="grid md:grid-cols-3 gap-8 lg:gap-16">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className="relative text-center opacity-0 animate-on-scroll"
              style={{ animationDelay: `${(index + 3) * 100}ms` }}
            >
              {/* Decorative top line */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-8 bg-gradient-to-b from-accent/50 to-transparent" />

              {/* Value */}
              <div className="font-cormorant text-6xl sm:text-7xl lg:text-8xl font-light tracking-tight text-gold-gradient mb-2">
                {stat.value}
              </div>

              {/* Label */}
              <div className="text-sm font-light tracking-widest text-accent uppercase mb-4">
                {stat.label}
              </div>

              {/* Description */}
              <p className="text-sm font-light text-secondary/50 leading-relaxed max-w-xs mx-auto">
                {stat.description}
              </p>

              {/* Bottom decorative line */}
              <div className="mt-8 flex justify-center">
                <div className="w-8 h-px bg-border/50" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
