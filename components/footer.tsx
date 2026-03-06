"use client";

import Link from "next/link";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-border/30 bg-primary">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid md:grid-cols-3 gap-12 lg:gap-16">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link href="/" className="inline-flex items-center gap-3 mb-6 group">
              <div className="relative w-10 h-10">
                <div className="absolute inset-0 border border-accent/50 rotate-45 group-hover:rotate-[135deg] transition-transform duration-500" />
                <div className="absolute inset-2 border border-accent/30 rotate-45 group-hover:rotate-[135deg] transition-transform duration-500 delay-75" />
              </div>
              <span className="font-cormorant text-2xl font-semibold tracking-wide">
                Arch<span className="text-accent">AI</span>
              </span>
            </Link>
            <p className="text-sm font-light text-secondary/50 leading-relaxed max-w-md">
              A premier artificial intelligence platform designed for architects,
              engineers, and construction professionals. Transforming conceptual
              sketches into structurally sound realities.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-cormorant text-lg font-light tracking-wide mb-6">
              Navigation
            </h4>
            <nav className="flex flex-col gap-3">
              <Link
                href="/"
                className="text-sm font-light text-secondary/50 hover:text-secondary transition-colors underline-hover inline-block w-fit"
              >
                Home
              </Link>
              <Link
                href="/contact"
                className="text-sm font-light text-secondary/50 hover:text-secondary transition-colors underline-hover inline-block w-fit"
              >
                Contact
              </Link>
            </nav>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-border/20 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs font-light text-secondary/40">
            © {currentYear} ArchAI. All rights reserved.
          </p>
          <p className="text-xs font-light text-secondary/30">
            Intelligence Woven Into Structure
          </p>
        </div>
      </div>
    </footer>
  );
}
