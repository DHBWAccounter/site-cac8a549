"use client";

import { useEffect, useRef, useState } from "react";
import { Calendar, User, Building2, Mail, Phone, MessageSquare } from "lucide-react";

export function ContactForm() {
  const sectionRef = useRef<HTMLElement>(null);
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    message: ""
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    setIsSubmitted(true);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <section ref={sectionRef} className="relative py-24 lg:py-32 bg-muted/20 arch-grid">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-start">
          {/* Left side - Content */}
          <div className="animate-on-scroll opacity-0">
            <div className="mb-6">
              <div className="w-12 h-12 border border-accent/30 flex items-center justify-center mb-6">
                <Calendar className="w-5 h-5 text-accent" />
              </div>
            </div>

            <h2 className="font-cormorant text-4xl md:text-5xl font-light tracking-tight mb-6">
              Schedule a Private Viewing
            </h2>

            <div className="w-24 h-px bg-accent/30 mb-8" />

            <p className="text-secondary/60 font-light leading-relaxed mb-8">
              We offer tailored walkthroughs of the ArchAI interface for firm principals 
              and decision-makers. Please provide your details, and a specialist will 
              coordinate a time that suits your schedule.
            </p>

            <div className="p-6 border-l-2 border-accent/30 bg-muted/30">
              <p className="text-sm font-light text-secondary/50 italic">
                We respect your privacy. All correspondence is held in strict confidence.
              </p>
            </div>

            {/* Decorative element */}
            <div className="mt-12 flex items-center gap-4">
              <div className="w-8 h-8 border border-accent/20 rotate-45" />
              <div className="w-4 h-4 border border-accent/30 rotate-45" />
              <div className="w-2 h-2 bg-accent/40 rotate-45" />
            </div>
          </div>

          {/* Right side - Form */}
          <div className="animate-on-scroll opacity-0 animation-delay-200">
            {isSubmitted ? (
              <div className="bg-muted/30 border border-accent/30 p-12 text-center">
                <div className="w-16 h-16 border-2 border-accent rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-8 h-8 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="font-cormorant text-2xl font-light mb-4">Request Received</h3>
                <p className="text-sm font-light text-secondary/60">
                  Thank you for your interest. Our team will be in touch within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name */}
                <div className="group">
                  <label className="block text-xs font-light tracking-wider text-secondary/50 uppercase mb-2">
                    Full Name
                  </label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-secondary/30 group-focus-within:text-accent transition-colors" />
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full bg-muted/30 border border-border/40 pl-12 pr-4 py-3.5 text-sm font-light text-secondary placeholder:text-secondary/30 focus:border-accent/50 focus:outline-none transition-colors"
                      placeholder="Your name"
                    />
                  </div>
                </div>

                {/* Company */}
                <div className="group">
                  <label className="block text-xs font-light tracking-wider text-secondary/50 uppercase mb-2">
                    Company
                  </label>
                  <div className="relative">
                    <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-secondary/30 group-focus-within:text-accent transition-colors" />
                    <input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      required
                      className="w-full bg-muted/30 border border-border/40 pl-12 pr-4 py-3.5 text-sm font-light text-secondary placeholder:text-secondary/30 focus:border-accent/50 focus:outline-none transition-colors"
                      placeholder="Company name"
                    />
                  </div>
                </div>

                {/* Email */}
                <div className="group">
                  <label className="block text-xs font-light tracking-wider text-secondary/50 uppercase mb-2">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-secondary/30 group-focus-within:text-accent transition-colors" />
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full bg-muted/30 border border-border/40 pl-12 pr-4 py-3.5 text-sm font-light text-secondary placeholder:text-secondary/30 focus:border-accent/50 focus:outline-none transition-colors"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>

                {/* Phone */}
                <div className="group">
                  <label className="block text-xs font-light tracking-wider text-secondary/50 uppercase mb-2">
                    Phone Number
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-secondary/30 group-focus-within:text-accent transition-colors" />
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full bg-muted/30 border border-border/40 pl-12 pr-4 py-3.5 text-sm font-light text-secondary placeholder:text-secondary/30 focus:border-accent/50 focus:outline-none transition-colors"
                      placeholder="Optional"
                    />
                  </div>
                </div>

                {/* Message */}
                <div className="group">
                  <label className="block text-xs font-light tracking-wider text-secondary/50 uppercase mb-2">
                    Message
                  </label>
                  <div className="relative">
                    <MessageSquare className="absolute left-4 top-4 w-4 h-4 text-secondary/30 group-focus-within:text-accent transition-colors" />
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={4}
                      className="w-full bg-muted/30 border border-border/40 pl-12 pr-4 py-3.5 text-sm font-light text-secondary placeholder:text-secondary/30 focus:border-accent/50 focus:outline-none transition-colors resize-none"
                      placeholder="Tell us about your project or inquiry..."
                    />
                  </div>
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  className="w-full py-4 border border-accent/50 text-accent text-sm font-light tracking-wider uppercase hover:bg-accent hover:text-primary transition-all duration-300 mt-4"
                >
                  Request Private Viewing
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
