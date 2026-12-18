"use client";

import React, { useId } from "react";

interface SliderControlProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  formatValue?: (val: number) => string;
  onChange: (val: number) => void;
}

/** Custom-styled dark range slider with lime-green progress track. */
export default function SliderControl({
  label,
  value,
  min,
  max,
  step,
  formatValue,
  onChange,
}: SliderControlProps) {
  const id = useId();
  const percentage = Math.min(100, Math.max(0, ((value - min) / (max - min)) * 100));
  const display = formatValue ? formatValue(value) : value.toFixed(2);

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between gap-4">
        <label
          htmlFor={id}
          className="text-sm font-medium text-[#F5F5F5] cursor-pointer"
        >
          {label}
        </label>
        <span className="text-sm font-bold text-[#D1FF72] tabular-nums">
          {display}
        </span>
      </div>

      <div className="relative h-5 flex items-center">
        {/* Track background */}
        <div className="w-full h-1.5 rounded-full bg-[#292F3B] overflow-hidden">
          <div
            className="h-full bg-[#D1FF72] rounded-full"
            style={{ width: `${percentage}%` }}
          />
        </div>

        {/* Visual Thumb */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-[#F5F5F5] border-2 border-[#11141B] shadow-[0_0_8px_rgba(209,255,114,0.45)]"
          style={{ left: `${percentage}%` }}
        />

        {/* Native interactive range input overlaid cleanly */}
        <input
          id={id}
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(parseFloat(e.target.value))}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        />
      </div>
    </div>
  );
}
