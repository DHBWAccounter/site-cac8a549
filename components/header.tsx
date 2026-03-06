"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-primary/80 backdrop-blur-md border-b border-border/30">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative w-10 h-10">
              <div className="absolute inset-0 border border-accent/50 rotate-45 group-hover:rotate-[135deg] transition-transform duration-500" />
              <div className="absolute inset-2 border border-accent/30 rotate-45 group-hover:rotate-[135deg] transition-transform duration-500 delay-75" />
            </div>
            <span className="font-cormorant text-2xl font-semibold tracking-wide">
              Arch<span className="text-accent">AI</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-10">
            <Link
              href="/"
              className="text-sm font-light tracking-wide text-secondary/70 hover:text-secondary transition-colors underline-hover"
            >
              Home
            </Link>
            <Link
              href="/contact"
              className="text-sm font-light tracking-wide text-secondary/70 hover:text-secondary transition-colors underline-hover"
            >
              Contact
            </Link>
          </nav>

          {/* CTA Button */}
          <div className="hidden md:block">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-2.5 border border-accent/50 text-accent text-sm font-light tracking-wide hover:bg-accent hover:text-primary transition-all duration-300"
            >
              Request Demo
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 text-secondary/70 hover:text-secondary transition-colors"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-6 border-t border-border/30 animate-fade-in">
            <nav className="flex flex-col gap-4">
              <Link
                href="/"
                className="text-base font-light tracking-wide text-secondary/70 hover:text-secondary transition-colors py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </Link>
              <Link
                href="/contact"
                className="text-base font-light tracking-wide text-secondary/70 hover:text-secondary transition-colors py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Contact
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-accent/50 text-accent text-sm font-light tracking-wide hover:bg-accent hover:text-primary transition-all duration-300 mt-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Request Demo
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
