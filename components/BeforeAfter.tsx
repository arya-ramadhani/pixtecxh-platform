"use client";

import React, { useCallback, useRef, useState } from "react";
import { MoveHorizontal } from "lucide-react";

interface BeforeAfterProps {
  imageSrc?: string;
  alt?: string;
  initialPosition?: number;
  aspectClass?: string;
}

/** Interactive split-slider preview comparing before/after visual states. */
export default function BeforeAfter({
  imageSrc = "/images/market-scene.svg",
  alt = "Pratinjau perbandingan citra sebelum dan sesudah",
  initialPosition = 55,
  aspectClass = "aspect-[16/10]",
}: BeforeAfterProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(initialPosition);
  const [isDragging, setIsDragging] = useState(false);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const raw = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.min(94, Math.max(6, raw));
    setPosition(clamped);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setPosition((p) => Math.max(6, p - 4));
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      setPosition((p) => Math.min(94, p + 4));
    }
  };

  return (
    <div
      ref={containerRef}
      role="slider"
      tabIndex={0}
      aria-label="Geser pembanding sebelum dan sesudah"
      aria-valuemin={6}
      aria-valuemax={94}
      aria-valuenow={Math.round(position)}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onKeyDown={handleKeyDown}
      className={`relative w-full ${aspectClass} rounded-2xl overflow-hidden border border-[#292F3B] bg-[#191E29] select-none cursor-ew-resize touch-none shadow-[0_20px_50px_rgba(0,0,0,0.45)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D1FF72]`}
    >
      {/* SESUDAH layer (Right / Full underlying enhanced view) */}
      <img
        src={imageSrc}
        alt={`${alt} sesudah`}
        draggable={false}
        className="absolute inset-0 w-full h-full object-cover"
        style={{
          filter: "brightness(1.07) contrast(1.16) saturate(1.18)",
        }}
      />

      {/* SEBELUM layer (Left clipped view) */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <img
          src={imageSrc}
          alt={`${alt} sebelum`}
          draggable={false}
          className="absolute inset-0 w-full h-full object-cover"
          style={{
            filter: "brightness(0.75) contrast(0.84) saturate(0.72) blur(0.4px)",
          }}
        />
      </div>

      {/* Labels */}
      <span className="pointer-events-none absolute top-3.5 left-3.5 z-10 inline-flex items-center rounded-full bg-[#11141B]/85 backdrop-blur-sm border border-[#292F3B] px-3 py-1 text-[11px] font-bold tracking-wider uppercase text-[#F5F5F5]">
        SEBELUM
      </span>
      <span className="pointer-events-none absolute top-3.5 right-3.5 z-10 inline-flex items-center rounded-full bg-[#D1FF72] px-3 py-1 text-[11px] font-extrabold tracking-wider uppercase text-[#11141B] shadow-[0_0_12px_rgba(209,255,114,0.35)]">
        SESUDAH
      </span>

      {/* Vertical Lime Divider & Circular Handle */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 bottom-0 z-20 -translate-x-1/2 flex flex-col items-center justify-center"
        style={{ left: `${position}%` }}
      >
        <div className="w-[2px] h-full bg-[#D1FF72] shadow-[0_0_10px_rgba(209,255,114,0.65)]" />
        <div
          className={`absolute top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[#D1FF72] text-[#11141B] flex items-center justify-center shadow-[0_0_16px_rgba(209,255,114,0.55)] transition-transform duration-150 ${
            isDragging ? "scale-110" : "scale-100"
          }`}
        >
          <MoveHorizontal className="w-4 h-4 stroke-[2.4]" />
        </div>
      </div>
    </div>
  );
}
