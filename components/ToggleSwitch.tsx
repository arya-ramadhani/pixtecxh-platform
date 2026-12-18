"use client";

import React from "react";

interface ToggleSwitchProps {
  id?: string;
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}

/** Accessible pill toggle switch styled in PixTech lime-green accent. */
export default function ToggleSwitch({
  id,
  label,
  checked,
  onChange,
}: ToggleSwitchProps) {
  return (
    <div className="flex items-center justify-between gap-3">
      <label
        htmlFor={id}
        className="text-sm font-medium text-[#F5F5F5] cursor-pointer select-none"
      >
        {label}
      </label>
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D1FF72] ${
          checked
            ? "bg-[#D1FF72] border-[#D1FF72] shadow-[0_0_12px_rgba(209,255,114,0.3)]"
            : "bg-[#292F3B] border-[#384050]"
        }`}
      >
        <span
          aria-hidden="true"
          className={`inline-block h-4 w-4 transform rounded-full transition-transform duration-200 ${
            checked
              ? "translate-x-6 bg-[#11141B]"
              : "translate-x-1 bg-[#9AA3B2]"
          }`}
        />
      </button>
    </div>
  );
}
