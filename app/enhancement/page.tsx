"use client";

import React, { useState } from "react";
import { Download } from "lucide-react";
import Sidebar from "@/components/Sidebar";
import ImageUpload from "@/components/ImageUpload";
import BeforeAfter from "@/components/BeforeAfter";
import SliderControl from "@/components/SliderControl";
import Histogram from "@/components/Histogram";

export default function EnhancementPage() {
  const [medianValue, setMedianValue] = useState(1.2);
  const [contrastValue, setContrastValue] = useState(1.15);
  const [selectedFile, setSelectedFile] = useState<string | null>(null);

  return (
    <div className="flex-1 flex flex-col lg:flex-row bg-[#11141B]">
      {/* Left Sidebar */}
      <Sidebar
        title="Enhancement"
        footer={
          <button
            type="button"
            className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#D1FF72] text-[#11141B] text-sm font-bold px-5 py-3 transition-all duration-200 hover:brightness-105 hover:shadow-[0_0_20px_rgba(209,255,114,0.35)] active:scale-[0.98] cursor-pointer"
          >
            <Download className="w-4 h-4 stroke-[2.3]" />
            Unduh Hasil
          </button>
        }
      >
        {/* Upload Foto */}
        <div className="space-y-2.5">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#9AA3B2]">
            Input Citra
          </p>
          <ImageUpload
            variant="compact"
            label="Upload foto"
            onFileSelected={setSelectedFile}
          />
        </div>

        {/* Method Button: Median */}
        <div className="space-y-2.5">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#9AA3B2]">
            Metode Filter
          </p>
          <button
            type="button"
            aria-pressed="true"
            className="w-full rounded-full bg-[#1D222E] border border-[#D1FF72]/50 text-[#F5F5F5] text-sm font-semibold px-4 py-2.5 transition-all hover:border-[#D1FF72] hover:bg-[#D1FF72]/10 cursor-pointer"
          >
            Median
          </button>
        </div>
      </Sidebar>

      {/* Main Workspace */}
      <section className="flex-1 p-4 sm:p-6 lg:px-8 lg:py-5 max-w-5xl w-full mx-auto flex flex-col justify-center space-y-3.5 animate-fade-up">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg sm:text-xl lg:text-2xl font-bold tracking-tight text-[#F5F5F5]">
            Before / After · Split Slider
          </h2>
          {selectedFile && (
            <span className="text-xs font-medium text-[#9AA3B2] bg-[#191E29] border border-[#292F3B] rounded-full px-3 py-1">
              Berkas: {selectedFile}
            </span>
          )}
        </div>

        {/* Before / After Preview Area */}
        <BeforeAfter
          imageSrc="/images/market-scene.svg"
          alt="Pratinjau enhancement citra sebelum dan sesudah"
          initialPosition={55}
          aspectClass="aspect-[16/9] lg:aspect-auto lg:h-[220px] xl:h-[260px]"
        />

        {/* Visual Sliders */}
        <div className="bg-[#191E29]/70 border border-[#292F3B] rounded-2xl p-3.5 sm:p-4 grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          <SliderControl
            label="Median Filter"
            value={medianValue}
            min={0.5}
            max={3.0}
            step={0.05}
            formatValue={(val) => val.toFixed(2).replace(".", ",")}
            onChange={setMedianValue}
          />
          <SliderControl
            label="Kontras"
            value={contrastValue}
            min={0.5}
            max={2.5}
            step={0.05}
            formatValue={(val) => val.toFixed(2).replace(".", ",")}
            onChange={setContrastValue}
          />
        </div>

        {/* Histogram Section (Recharts) */}
        <Histogram />
      </section>
    </div>
  );
}
