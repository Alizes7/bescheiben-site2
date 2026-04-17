"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ArrowRight } from "lucide-react";

const navLinks = [
  { label: "Serviços", href: "#servicos" },
  { label: "Como Trabalhamos", href: "#processo" },
  { label: "Sobre", href: "#sobre" },
  { label: "Cases", href: "#cases" },
  { label: "Contato", href: "#contato" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setScrolled(scrollY > 20);

      const totalHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(totalHeight > 0 ? (scrollY / totalHeight) * 100 : 0);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Scroll Progress Bar */}
      <div
        className="fixed top-0 left-0 h-[2px] z-[100] transition-all duration-100"
        style={{
          width: `${scrollProgress}%`,
          background: "linear-gradient(90deg, #1E88E5, #E67E22)",
        }}
      />

      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "py-3 bg-[#020B18]/90 backdrop-blur-xl border-b border-white/[0.06]"
            : "py-5 bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative w-8 h-8">
              <div className="absolute inset-0 bg-[#1E88E5] rounded-lg opacity-20 group-hover:opacity-40 transition-opacity blur-md" />
              <div className="relative w-8 h-8 bg-[#1E88E5] rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm" style={{ fontFamily: "var(--font-display)" }}>
                  B
                </span>
              </div>
            </div>
            <span
              className="text-white font-bold text-lg tracking-tight"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Bescheiben
              <span className="text-[#1E88E5]">.</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-white/60 hover:text-white transition-colors duration-200 relative group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-[#1E88E5] group-hover:w-full transition-all duration-300" />
              </a>
            ))}
          </nav>

          {/* CTA + Mobile Toggle */}
          <div className="flex items-center gap-4">
            <a
              href="#diagnostico"
              className="hidden lg:flex items-center gap-2 text-sm font-semibold text-white bg-[#1E88E5] hover:bg-[#2196F3] px-5 py-2.5 rounded-lg transition-all duration-300 hover:shadow-[0_4px_20px_rgba(30,136,229,0.35)] hover:-translate-y-0.5"
            >
              Diagnóstico Gratuito
              <ArrowRight className="w-3.5 h-3.5" />
            </a>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 text-white/70 hover:text-white transition-colors"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="lg:hidden mt-2 mx-4 rounded-xl glass border border-white/[0.08] overflow-hidden">
            <nav className="flex flex-col p-4 gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-white/70 hover:text-white hover:bg-white/[0.04] px-4 py-3 rounded-lg transition-all duration-200 text-sm font-medium"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#diagnostico"
                onClick={() => setMobileOpen(false)}
                className="mt-2 flex items-center justify-center gap-2 text-sm font-semibold text-white bg-[#1E88E5] hover:bg-[#2196F3] px-5 py-3 rounded-lg transition-all duration-300"
              >
                Diagnóstico Gratuito
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
