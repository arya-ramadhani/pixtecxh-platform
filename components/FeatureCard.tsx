import React from "react";
import Link from "next/link";

interface FeatureCardProps {
  title: string;
  description: string;
  href: string;
  thumbnailSrc: string;
  thumbnailAlt: string;
}

/** Module card shown on the PixTech landing page. */
export default function FeatureCard({
  title,
  description,
  href,
  thumbnailSrc,
  thumbnailAlt,
}: FeatureCardProps) {
  return (
    <div className="group bg-[#1D222E] border border-[#292F3B] rounded-2xl p-4 sm:p-5 flex items-center gap-4 sm:gap-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D1FF72]/40 hover:shadow-[0_12px_32px_rgba(0,0,0,0.35),0_0_20px_rgba(209,255,114,0.06)]">
      {/* Left Thumbnail */}
      <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl overflow-hidden border border-[#292F3B] bg-[#131720] shrink-0 flex items-center justify-center">
        <img
          src={thumbnailSrc}
          alt={thumbnailAlt}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      {/* Right Content */}
      <div className="min-w-0 flex-1 flex flex-col items-start">
        <h3 className="text-base sm:text-lg font-bold text-[#F5F5F5] tracking-tight">
          {title}
        </h3>
        <p className="text-xs sm:text-sm text-[#9AA3B2] mt-1 leading-relaxed">
          {description}
        </p>
        <Link
          href={href}
          className="mt-3.5 inline-flex items-center justify-center rounded-full bg-[#D1FF72] text-[#11141B] text-xs sm:text-sm font-bold px-4 py-1.5 transition-all duration-200 hover:brightness-105 hover:shadow-[0_0_16px_rgba(209,255,114,0.35)] active:scale-[0.98]"
        >
          Buka modul
        </Link>
      </div>
    </div>
  );
}
