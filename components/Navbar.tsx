"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "Segmentation", href: "/segmentation" },
  { label: "Enhancement", href: "/enhancement" },
  { label: "Face Similarity", href: "/face-similarity" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 w-full bg-[#11141B]/95 backdrop-blur-md border-b border-[#292F3B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Left: PixTech Brand */}
        <Link
          href="/"
          onClick={() => setMobileOpen(false)}
          className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#F5F5F5] hover:opacity-90 transition-opacity shrink-0"
        >
          PixTech
        </Link>

        {/* Center/Main Navigation (Desktop) */}
        <nav
          aria-label="Navigasi utama"
          className="hidden md:flex items-center gap-8 lg:gap-10"
        >
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative py-1 text-sm font-medium transition-colors duration-200 ${
                  active
                    ? "text-[#D1FF72]"
                    : "text-[#9AA3B2] hover:text-[#F5F5F5]"
                }`}
              >
                {item.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 -bottom-[21px] h-[2px] bg-[#D1FF72] rounded-full shadow-[0_0_8px_rgba(209,255,114,0.6)] transition-all duration-200"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right: Mulai CTA + Mobile Hamburger */}
        <div className="flex items-center gap-3">
          <Link
            href="/segmentation"
            className="hidden md:inline-flex items-center justify-center rounded-full bg-[#D1FF72] text-[#11141B] text-sm font-bold px-6 py-2 transition-all duration-200 hover:brightness-105 hover:shadow-[0_0_18px_rgba(209,255,114,0.35)] active:scale-[0.98]"
          >
            Mulai
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Tutup menu" : "Buka menu"}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#1D222E] border border-[#292F3B] text-[#F5F5F5] hover:border-[#D1FF72]/50 transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#292F3B] bg-[#191E29] px-4 py-4 space-y-2 animate-fade-up">
          <nav aria-label="Navigasi mobile" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    active
                      ? "bg-[#D1FF72]/10 text-[#D1FF72] border border-[#D1FF72]/25"
                      : "text-[#9AA3B2] hover:bg-[#1D222E] hover:text-[#F5F5F5]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="pt-2 border-t border-[#292F3B]">
            <Link
              href="/segmentation"
              onClick={() => setMobileOpen(false)}
              className="w-full inline-flex items-center justify-center rounded-full bg-[#D1FF72] text-[#11141B] text-sm font-bold px-6 py-2.5 transition-all hover:brightness-105"
            >
              Mulai
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
