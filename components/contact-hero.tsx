"use client";

import { useEffect, useRef } from "react";

export function ContactHero() {
  const sectionRef = useRef<HTMLElement>(null);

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
      { threshold: 0.1 }
    );

    const elements = sectionRef.current?.querySelectorAll(".animate-on-scroll");
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="relative min-h-[70vh] flex items-center arch-grid grain-overlay">
      {/* Decorative elements */}
      <div className="absolute top-20 right-10 w-64 h-64 border border-accent/10 rotate-45 opacity-50" />
      <div className="absolute bottom-20 left-10 w-48 h-48 border border-accent/5 rotate-12 opacity-30" />
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-32 lg:py-40 relative z-10">
        <div className="max-w-3xl">
          {/* Label */}
          <div className="animate-on-scroll opacity-0 mb-6">
            <span className="text-xs font-light tracking-[0.3em] text-accent uppercase">
              Begin Your Journey
            </span>
          </div>

          {/* Main heading */}
          <h1 className="animate-on-scroll opacity-0 animation-delay-100 font-cormorant text-5xl md:text-6xl lg:text-7xl font-light tracking-tight leading-[1.1] mb-8">
            Every masterpiece
            <br />
            <span className="text-gold-gradient">begins with a conversation</span>
          </h1>

          {/* Description */}
          <p className="animate-on-scroll opacity-0 animation-delay-200 text-lg md:text-xl font-light text-secondary/60 leading-relaxed max-w-2xl">
            Whether you are looking to integrate ArchAI into your existing workflow 
            or discuss a bespoke enterprise solution, our team of architectural 
            technologists is ready to assist you.
          </p>

          {/* Decorative line */}
          <div className="animate-on-scroll opacity-0 animation-delay-300 mt-12 flex items-center gap-4">
            <div className="w-16 h-px bg-gradient-to-r from-accent to-transparent" />
            <div className="w-2 h-2 border border-accent/50 rotate-45" />
          </div>
        </div>
      </div>
    </section>
  );
}
