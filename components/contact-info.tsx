"use client";

import { useEffect, useRef } from "react";
import { MapPin, Mail, Newspaper } from "lucide-react";

export function ContactInfo() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-scale-in");
            entry.target.classList.remove("opacity-0", "scale-95");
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
    <section ref={sectionRef} className="relative py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16 lg:mb-20">
          <h2 className="font-cormorant text-4xl md:text-5xl font-light tracking-tight mb-4">
            Direct Inquiries
          </h2>
          <div className="w-24 h-px bg-accent/30 mx-auto" />
        </div>

        {/* Intro text */}
        <p className="text-center text-secondary/60 font-light leading-relaxed max-w-2xl mx-auto mb-16">
          We invite you to reach out through the channels below. For general support, 
          please email our concierge desk. For business development and partnership 
          inquiries, contact our executive team directly.
        </p>

        {/* Contact cards */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {/* Headquarters */}
          <div className="animate-on-scroll opacity-0 scale-95 group relative bg-muted/30 border border-border/40 p-8 lg:p-10 hover:border-accent/30 transition-all duration-500">
            <div className="absolute top-0 right-0 w-20 h-20 border-l border-b border-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            <div className="mb-6">
              <div className="w-12 h-12 border border-accent/30 flex items-center justify-center group-hover:border-accent/50 transition-colors duration-300">
                <MapPin className="w-5 h-5 text-accent" />
              </div>
            </div>

            <h3 className="font-cormorant text-xl font-light tracking-wide mb-4">
              Headquarters
            </h3>
            
            <address className="not-italic text-sm font-light text-secondary/50 leading-relaxed">
              101 Innovation Plaza, Suite 400
              <br />
              San Francisco, CA 94105
            </address>
          </div>

          {/* General Inquiries */}
          <div className="animate-on-scroll opacity-0 scale-95 animation-delay-200 group relative bg-muted/30 border border-border/40 p-8 lg:p-10 hover:border-accent/30 transition-all duration-500">
            <div className="absolute top-0 right-0 w-20 h-20 border-l border-b border-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            <div className="mb-6">
              <div className="w-12 h-12 border border-accent/30 flex items-center justify-center group-hover:border-accent/50 transition-colors duration-300">
                <Mail className="w-5 h-5 text-accent" />
              </div>
            </div>

            <h3 className="font-cormorant text-xl font-light tracking-wide mb-4">
              General Inquiries
            </h3>
            
            <a 
              href="mailto:hello@archai.design"
              className="text-sm font-light text-accent hover:text-accent/80 transition-colors underline-hover"
            >
              hello@archai.design
            </a>
          </div>

          {/* Press & Media */}
          <div className="animate-on-scroll opacity-0 scale-95 animation-delay-400 group relative bg-muted/30 border border-border/40 p-8 lg:p-10 hover:border-accent/30 transition-all duration-500">
            <div className="absolute top-0 right-0 w-20 h-20 border-l border-b border-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            <div className="mb-6">
              <div className="w-12 h-12 border border-accent/30 flex items-center justify-center group-hover:border-accent/50 transition-colors duration-300">
                <Newspaper className="w-5 h-5 text-accent" />
              </div>
            </div>

            <h3 className="font-cormorant text-xl font-light tracking-wide mb-4">
              Press & Media
            </h3>
            
            <a 
              href="mailto:press@archai.design"
              className="text-sm font-light text-accent hover:text-accent/80 transition-colors underline-hover"
            >
              press@archai.design
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
