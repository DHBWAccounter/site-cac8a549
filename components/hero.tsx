"use client";

import { useEffect, useRef } from "react";

export function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fade-up");
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = heroRef.current?.querySelectorAll(".animate-on-scroll");
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden arch-grid grain-overlay"
    >
      {/* Decorative elements */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 border border-accent/5 rotate-45 opacity-0 animate-scale-in animation-delay-300" />
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 border border-accent/10 rotate-12 opacity-0 animate-scale-in animation-delay-500" />
      <div className="absolute top-1/3 right-1/3 w-2 h-2 bg-accent/30 rounded-full opacity-0 animate-fade-in animation-delay-600" />
      <div className="absolute bottom-1/3 left-1/3 w-1.5 h-1.5 bg-accent/20 rounded-full opacity-0 animate-fade-in animation-delay-700" />

      {/* Main content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 lg:px-8 text-center pt-20">
        {/* Small decorative line */}
        <div className="flex items-center justify-center gap-4 mb-8 opacity-0 animate-on-scroll">
          <div className="w-12 h-px bg-accent/50" />
          <div className="w-1.5 h-1.5 border border-accent/50 rotate-45" />
          <div className="w-12 h-px bg-accent/50" />
        </div>

        {/* Main headline */}
        <h1 className="font-cormorant text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-light tracking-tight leading-[1.1] mb-8 opacity-0 animate-on-scroll animation-delay-100">
          Intelligence
          <br />
          <span className="text-gold-gradient">Woven Into</span>
          <br />
          Structure
        </h1>

        {/* Subheadline */}
        <p className="max-w-2xl mx-auto text-base sm:text-lg md:text-xl font-light leading-relaxed text-secondary/70 mb-12 opacity-0 animate-on-scroll animation-delay-200">
          Welcome to the convergence of artistic vision and computational
          precision. ArchAI transcends traditional design software, offering a
          sophisticated partner in the creation of the built environment. We
          empower the modern architect to draft with data, ensuring every line
          drawn is a step toward a more efficient, sustainable, and
          awe-inspiring future.
        </p>

        {/* CTA */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 opacity-0 animate-on-scroll animation-delay-300">
          <a
            href="/contact"
            className="group inline-flex items-center gap-3 px-8 py-4 bg-accent text-primary text-sm font-medium tracking-wider uppercase hover:bg-accent/90 transition-all duration-300"
          >
            Request a Demo
            <svg
              className="w-4 h-4 group-hover:translate-x-1 transition-transform"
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
          </a>
          <a
            href="#advantage"
            className="inline-flex items-center gap-2 px-8 py-4 border border-border text-secondary/70 text-sm font-light tracking-wide hover:border-secondary/30 hover:text-secondary transition-all duration-300"
          >
            Learn More
          </a>
        </div>
      </div>

      {/* Bottom scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-0 animate-fade-in animation-delay-600">
        <span className="text-xs font-light tracking-widest text-secondary/40 uppercase">
          Scroll
        </span>
        <div className="w-px h-8 bg-gradient-to-b from-accent/50 to-transparent" />
      </div>
    </section>
  );
}
