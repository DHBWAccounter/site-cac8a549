"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";

export function CTA() {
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
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent/[0.03] to-transparent" />

      {/* Decorative elements */}
      <div className="absolute top-1/2 left-0 w-64 h-64 border border-accent/5 -translate-y-1/2 -translate-x-1/2 rotate-45" />
      <div className="absolute top-1/2 right-0 w-96 h-96 border border-accent/5 -translate-y-1/2 translate-x-1/2 rotate-12" />

      <div className="relative max-w-4xl mx-auto px-6 lg:px-8 text-center">
        {/* Decorative top */}
        <div className="flex items-center justify-center gap-4 mb-8 opacity-0 animate-on-scroll">
          <div className="w-16 h-px bg-accent/50" />
          <div className="w-2 h-2 border border-accent/50 rotate-45" />
          <div className="w-16 h-px bg-accent/50" />
        </div>

        {/* Headline */}
        <h2 className="font-cormorant text-4xl sm:text-5xl md:text-6xl font-light tracking-tight mb-6 opacity-0 animate-on-scroll animation-delay-100">
          Redefine Your
          <br />
          <span className="text-gold-gradient">Architectural Legacy</span>
        </h2>

        {/* Description */}
        <p className="text-lg font-light text-secondary/60 leading-relaxed max-w-2xl mx-auto mb-12 opacity-0 animate-on-scroll animation-delay-200">
          Join the vanguard of construction innovation. Request a private
          demonstration of the ArchAI platform and witness the future of building
          design.
        </p>

        {/* CTA Button */}
        <div className="opacity-0 animate-on-scroll animation-delay-300">
          <Link
            href="/contact"
            className="group inline-flex items-center gap-4 px-10 py-5 border border-accent text-accent text-sm font-medium tracking-wider uppercase hover:bg-accent hover:text-primary transition-all duration-500"
          >
            <span>Request a Demonstration</span>
            <svg
              className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </Link>
        </div>

        {/* Decorative bottom */}
        <div className="mt-16 flex items-center justify-center gap-3 opacity-0 animate-on-scroll animation-delay-400">
          <div className="w-1 h-1 bg-accent/30 rounded-full" />
          <div className="w-1.5 h-1.5 bg-accent/40 rounded-full" />
          <div className="w-1 h-1 bg-accent/30 rounded-full" />
        </div>
      </div>
    </section>
  );
}
