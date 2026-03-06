"use client";

import { useEffect, useRef } from "react";
import { Layers, Shield, Leaf } from "lucide-react";

const features = [
  {
    icon: Layers,
    title: "Generative Design Synthesis",
    description:
      "Move beyond the blank canvas. Input your parameters—site constraints, environmental factors, and aesthetic goals—and watch as ArchAI generates a multitude of structurally viable, code-compliant design alternatives in moments.",
  },
  {
    icon: Shield,
    title: "Structural Integrity Forecasting",
    description:
      "Predict the lifespan of your materials before the first foundation is poured. Our predictive algorithms simulate decades of wear, weather, and stress, allowing for proactive design choices that stand the test of time.",
  },
  {
    icon: Leaf,
    title: "Sustainable Optimization",
    description:
      "Architecture is a responsibility. ArchAI instantly analyzes carbon footprints and material sourcing, suggesting eco-friendly alternatives that align with LEED and BREEAM standards without compromising on design intent.",
  },
];

export function Features() {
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
    <section
      id="advantage"
      ref={sectionRef}
      className="relative py-32 lg:py-40 overflow-hidden"
    >
      {/* Background accent */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent/[0.02] to-transparent" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section header */}
        <div className="max-w-3xl mb-20 lg:mb-28">
          <div className="flex items-center gap-4 mb-6 opacity-0 animate-on-scroll">
            <div className="w-16 h-px bg-accent/50" />
            <span className="text-xs font-light tracking-widest text-accent uppercase">
              Innovation
            </span>
          </div>
          <h2 className="font-cormorant text-4xl sm:text-5xl md:text-6xl font-light tracking-tight mb-6 opacity-0 animate-on-scroll animation-delay-100">
            The ArchAI <span className="text-gold-gradient">Advantage</span>
          </h2>
          <p className="text-lg font-light text-secondary/60 leading-relaxed opacity-0 animate-on-scroll animation-delay-200">
            Our platform is built upon three pillars of innovation, designed to
            elevate your practice from concept to cornerstone.
          </p>
        </div>

        {/* Features grid */}
        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="group relative opacity-0 animate-on-scroll"
              style={{ animationDelay: `${(index + 3) * 100}ms` }}
            >
              {/* Card */}
              <div className="relative h-full p-8 lg:p-10 border border-border/30 hover:border-accent/30 transition-all duration-500 bg-primary/50">
                {/* Corner accent */}
                <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-accent/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute bottom-0 left-0 w-8 h-8 border-b border-l border-accent/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Icon */}
                <div className="mb-6">
                  <div className="inline-flex items-center justify-center w-14 h-14 border border-accent/30 group-hover:border-accent/50 transition-colors duration-300">
                    <feature.icon className="w-6 h-6 text-accent" strokeWidth={1} />
                  </div>
                </div>

                {/* Content */}
                <h3 className="font-cormorant text-2xl font-light tracking-wide mb-4 group-hover:text-accent transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="text-sm font-light leading-relaxed text-secondary/60 group-hover:text-secondary/80 transition-colors duration-300">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
