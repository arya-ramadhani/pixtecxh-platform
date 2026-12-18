"use client";

import React, { useRef, useState } from "react";
import { Upload } from "lucide-react";

interface LandmarkPoint {
  x: number;
  y: number;
}

/** Pre-aligned facial landmark coordinates for the 400x400 portrait previews. */
const FACE_LANDMARKS: LandmarkPoint[] = [
  // Forehead & jawline contour
  { x: 200, y: 78 },
  { x: 170, y: 84 },
  { x: 230, y: 84 },
  { x: 146, y: 106 },
  { x: 254, y: 106 },
  { x: 134, y: 138 },
  { x: 266, y: 138 },
  { x: 136, y: 174 },
  { x: 264, y: 174 },
  { x: 148, y: 210 },
  { x: 252, y: 210 },
  { x: 170, y: 240 },
  { x: 230, y: 240 },
  { x: 200, y: 256 },
  // Eyebrows
  { x: 152, y: 139 },
  { x: 178, y: 136 },
  { x: 222, y: 136 },
  { x: 248, y: 139 },
  // Eyes
  { x: 156, y: 158 },
  { x: 176, y: 158 },
  { x: 224, y: 158 },
  { x: 244, y: 158 },
  // Nose bridge & tip
  { x: 200, y: 156 },
  { x: 200, y: 186 },
  { x: 190, y: 195 },
  { x: 210, y: 195 },
  // Mouth corners & center
  { x: 176, y: 219 },
  { x: 200, y: 216 },
  { x: 224, y: 219 },
  { x: 200, y: 227 },
];

const FEATURE_RATIOS = [
  { label: "Rasio mata", percentage: 82 },
  { label: "Rasio hidung", percentage: 76 },
  { label: "Lebar wajah", percentage: 86 },
];

const LIMITATION_NOTES = [
  "Pencahayaan dan pose memengaruhi posisi landmark.",
  "Ekspresi wajah dapat menggeser titik landmark.",
  "Hasil bukan penetapan identitas.",
];

interface FaceSlotProps {
  title: string;
  imageSrc: string;
  fileName: string | null;
  onSelectFile: (name: string) => void;
}

function FaceUploadSlot({
  title,
  imageSrc,
  fileName,
  onSelectFile,
}: FaceSlotProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <div className="space-y-2.5">
      <div
        onClick={() => inputRef.current?.click()}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            inputRef.current?.click();
          }
        }}
        className="group relative aspect-square w-full rounded-2xl overflow-hidden border border-[#292F3B] bg-[#191E29] cursor-pointer transition-all duration-200 hover:border-[#D1FF72]/50"
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png"
          className="sr-only"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) onSelectFile(file.name);
          }}
        />

        {/* Portrait Image */}
        <img
          src={imageSrc}
          alt={`Pratinjau ${title}`}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        />

        {/* Lime Green Facial Landmarks Overlay */}
        <svg
          viewBox="0 0 400 400"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 w-full h-full"
        >
          {FACE_LANDMARKS.map((pt, idx) => (
            <circle
              key={idx}
              cx={pt.x}
              cy={pt.y}
              r={4.2}
              fill="#D1FF72"
              stroke="#11141B"
              strokeWidth={1}
            />
          ))}
        </svg>

        {/* Upload Placeholder Hover Pill */}
        <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2 rounded-xl bg-[#11141B]/80 backdrop-blur-sm border border-[#292F3B] px-3 py-2 opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-200">
          <span className="text-xs font-medium text-[#F5F5F5] truncate">
            {fileName || "Pilih atau seret foto"}
          </span>
          <Upload className="w-3.5 h-3.5 text-[#D1FF72] shrink-0" />
        </div>
      </div>

      <p className="text-sm font-medium text-[#9AA3B2]">{title}</p>
    </div>
  );
}

export default function FaceSimilarityPage() {
  const [file1, setFile1] = useState<string | null>(null);
  const [file2, setFile2] = useState<string | null>(null);
  const [comparedNotice, setComparedNotice] = useState(false);

  return (
    <div className="flex-1 bg-[#11141B] lg:min-h-[calc(100vh-4rem)] lg:flex lg:items-center">
      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-6 lg:py-5 animate-fade-up">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10 items-center">
          {/* Left Column: Inputs & Action */}
          <div className="space-y-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#F5F5F5]">
                Face Similarity
              </h1>
              <p className="text-sm text-[#9AA3B2] mt-1">
                Unggah dua foto wajah dengan izin subjek.
              </p>
            </div>

            {/* Two Side-by-Side Photo Areas */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FaceUploadSlot
                title="Foto 1"
                imageSrc="/images/face-1.svg"
                fileName={file1}
                onSelectFile={setFile1}
              />
              <FaceUploadSlot
                title="Foto 2"
                imageSrc="/images/face-2.svg"
                fileName={file2}
                onSelectFile={setFile2}
              />
            </div>

            {/* Full-Width Primary Button */}
            <div className="space-y-2 pt-0.5">
              <button
                type="button"
                onClick={() => setComparedNotice(true)}
                className="w-full rounded-full bg-[#D1FF72] text-[#11141B] text-sm sm:text-base font-bold py-3 px-6 transition-all duration-200 hover:brightness-105 hover:shadow-[0_0_24px_rgba(209,255,114,0.35)] active:scale-[0.99] cursor-pointer"
              >
                Bandingkan Wajah
              </button>
              <p className="text-xs text-[#9AA3B2] text-center">
                {comparedNotice
                  ? "Pratinjau UI perbandingan ditampilkan (mode frontend)."
                  : "Foto diproses untuk sesi ini dan tidak disimpan permanen."}
              </p>
            </div>
          </div>

          {/* Right Column: Geometric Score Dashboard Card */}
          <div className="bg-[#191E29] border border-[#292F3B] rounded-2xl p-5 sm:p-6 lg:p-7 shadow-[0_20px_50px_rgba(0,0,0,0.35)]">
            <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#D1FF72]">
              SKOR GEOMETRIS
            </p>

            {/* Huge Score Readout */}
            <div className="mt-3 flex items-baseline gap-2.5">
              <span className="text-5xl sm:text-6xl font-extrabold tracking-tight text-[#D1FF72] tabular-nums leading-none">
                82
              </span>
              <span className="text-xl sm:text-2xl font-bold text-[#F5F5F5] tabular-nums">
                /100
              </span>
            </div>

            {/* Feature Ratios */}
            <div className="mt-6 space-y-4">
              <h2 className="text-sm font-semibold text-[#9AA3B2]">
                Rasio fitur
              </h2>

              <div className="space-y-3">
                {FEATURE_RATIOS.map((ratio) => (
                  <div key={ratio.label} className="space-y-1.5">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium text-[#F5F5F5]">
                        {ratio.label}
                      </span>
                      <span className="text-xs font-semibold text-[#9AA3B2] tabular-nums">
                        {ratio.percentage}%
                      </span>
                    </div>
                    <div
                      role="progressbar"
                      aria-label={ratio.label}
                      aria-valuenow={ratio.percentage}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      className="w-full h-1.5 rounded-full bg-[#292F3B] overflow-hidden"
                    >
                      <div
                        className="h-full rounded-full bg-[#D1FF72] shadow-[0_0_10px_rgba(209,255,114,0.4)] transition-all duration-500"
                        style={{ width: `${ratio.percentage}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Divider */}
            <hr className="border-[#292F3B] my-5" />

            {/* Limitation Notes */}
            <div className="space-y-2">
              <h3 className="text-sm font-bold text-[#D1FF72]">
                Catatan keterbatasan
              </h3>
              <ul className="space-y-1.5 text-xs sm:text-sm text-[#9AA3B2] list-disc pl-5 marker:text-[#9AA3B2]">
                {LIMITATION_NOTES.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
