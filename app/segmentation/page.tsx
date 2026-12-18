"use client";

import React, { useState } from "react";
import { Download } from "lucide-react";
import Sidebar from "@/components/Sidebar";
import ToggleSwitch from "@/components/ToggleSwitch";
import ImageUpload from "@/components/ImageUpload";

export default function SegmentationPage() {
  const [openingEnabled, setOpeningEnabled] = useState(true);
  const [closingEnabled, setClosingEnabled] = useState(true);
  const [showMask, setShowMask] = useState(true);
  const [selectedFile, setSelectedFile] = useState<string | null>(null);

  return (
    <div className="flex-1 flex flex-col lg:flex-row bg-[#11141B]">
      {/* Left Sidebar */}
      <Sidebar
        title="Segmentation"
        footer={
          <button
            type="button"
            className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#D1FF72] text-[#11141B] text-sm font-bold px-5 py-3 transition-all duration-200 hover:brightness-105 hover:shadow-[0_0_20px_rgba(209,255,114,0.35)] active:scale-[0.98] cursor-pointer"
          >
            <Download className="w-4 h-4 stroke-[2.3]" />
            Unduh PNG
          </button>
        }
      >
        {/* Upload Foto Area */}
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

        {/* Single Method: Otsu */}
        <div className="space-y-2.5">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#9AA3B2]">
            Metode
          </p>
          <button
            type="button"
            aria-pressed="true"
            className="w-full rounded-full bg-[#D1FF72] text-[#11141B] text-sm font-bold px-4 py-2.5 shadow-[0_0_16px_rgba(209,255,114,0.22)] transition-all cursor-pointer"
          >
            Otsu
          </button>
        </div>

        {/* Refinement Toggles */}
        <div className="space-y-4 pt-2 border-t border-[#292F3B]">
          <p className="text-sm font-semibold text-[#9AA3B2]">Refinement</p>
          <div className="space-y-3.5">
            <ToggleSwitch
              id="toggle-opening"
              label="Opening"
              checked={openingEnabled}
              onChange={setOpeningEnabled}
            />
            <ToggleSwitch
              id="toggle-closing"
              label="Closing"
              checked={closingEnabled}
              onChange={setClosingEnabled}
            />
          </div>
        </div>
      </Sidebar>

      {/* Main Workspace */}
      <section className="flex-1 p-4 sm:p-6 lg:px-8 lg:py-5 max-w-5xl w-full mx-auto flex flex-col justify-center space-y-3.5 lg:space-y-4 animate-fade-up">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg sm:text-xl lg:text-2xl font-bold tracking-tight text-[#F5F5F5]">
            Segmentasi Otsu · Image Workspace
          </h2>
          {selectedFile && (
            <span className="text-xs font-medium text-[#9AA3B2] bg-[#191E29] border border-[#292F3B] rounded-full px-3 py-1">
              Berkas: {selectedFile}
            </span>
          )}
        </div>

        {/* Side-by-side Preview Panels */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 max-w-[540px] xl:max-w-[620px]">
          {/* Left Panel: Original Photo */}
          <div className="space-y-1.5">
            <div className="aspect-square w-full rounded-2xl overflow-hidden border border-[#292F3B] bg-[#1D222E] shadow-lg">
              <img
                src="/images/sneaker-sample.svg"
                alt="Pratinjau foto asli"
                className="w-full h-full object-cover"
              />
            </div>
            <p className="text-xs sm:text-sm font-medium text-[#9AA3B2]">Foto asli</p>
          </div>

          {/* Right Panel: Segmentation Binary Mask */}
          <div className="space-y-1.5">
            <div className="relative aspect-square w-full rounded-2xl overflow-hidden border border-[#292F3B] bg-[#05070A] shadow-lg">
              {showMask ? (
                <img
                  src="/images/sneaker-mask.svg"
                  alt="Pratinjau hasil mask biner Otsu"
                  className="w-full h-full object-cover transition-opacity duration-200"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center bg-[#191E29] text-center p-6">
                  <p className="text-sm font-semibold text-[#9AA3B2]">
                    Mask disembunyikan
                  </p>
                  <p className="text-xs text-[#9AA3B2]/70 mt-1">
                    Aktifkan toggle Tampilkan Mask untuk melihat hasil biner.
                  </p>
                </div>
              )}
            </div>
            <p className="text-xs sm:text-sm font-medium text-[#9AA3B2]">
              {showMask ? "Mask biner · toggle aktif" : "Mask biner"}
            </p>
          </div>
        </div>

        {/* Controls Bar */}
        <div className="flex flex-wrap items-center gap-4 sm:gap-6">
          <div className="w-56">
            <ToggleSwitch
              id="toggle-show-mask"
              label="Tampilkan Mask"
              checked={showMask}
              onChange={setShowMask}
            />
          </div>

          <button
            type="button"
            aria-pressed="true"
            className="rounded-full bg-[#D1FF72] text-[#11141B] text-xs sm:text-sm font-bold px-5 py-1.5 shadow-[0_0_14px_rgba(209,255,114,0.22)] cursor-pointer"
          >
            Otsu
          </button>
        </div>

        {/* Drag & Drop Upload Area */}
        <ImageUpload
          variant="dropzone"
          helperText="Seret foto ke sini atau pilih berkas (JPG, PNG)"
          onFileSelected={setSelectedFile}
        />

        {/* Result Status Line */}
        <p className="text-xs sm:text-sm font-semibold text-[#D1FF72]">
          Hasil: PNG transparan siap diunduh
        </p>
      </section>
    </div>
  );
}
