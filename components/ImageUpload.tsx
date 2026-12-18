"use client";

import React, { useId, useRef, useState } from "react";
import { ImagePlus, Upload } from "lucide-react";

interface ImageUploadProps {
  variant?: "compact" | "dropzone";
  label?: string;
  helperText?: string;
  onFileSelected?: (fileName: string) => void;
}

/** UI-only file picker & drag-and-drop placeholder (no backend processing). */
export default function ImageUpload({
  variant = "dropzone",
  label = "Upload foto",
  helperText = "Seret foto ke sini atau pilih berkas (JPG, PNG)",
  onFileSelected,
}: ImageUploadProps) {
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [selectedName, setSelectedName] = useState<string | null>(null);

  const handleFile = (file?: File | null) => {
    if (!file) return;
    setSelectedName(file.name);
    onFileSelected?.(file.name);
  };

  if (variant === "compact") {
    return (
      <div>
        <input
          id={inputId}
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png"
          className="sr-only"
          onChange={(e) => handleFile(e.target.files?.[0])}
        />
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="w-full flex items-center justify-between gap-2.5 rounded-xl bg-[#1D222E] border border-[#292F3B] px-3.5 py-2.5 text-left text-sm font-medium text-[#F5F5F5] hover:border-[#D1FF72]/45 hover:bg-[#1D222E]/80 transition-all cursor-pointer"
        >
          <span className="truncate">{selectedName || label}</span>
          <Upload className="w-4 h-4 text-[#9AA3B2] shrink-0" />
        </button>
      </div>
    );
  }

  return (
    <div
      onDragOver={(e) => {
        e.preventDefault();
        setIsDragging(true);
      }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={(e) => {
        e.preventDefault();
        setIsDragging(false);
        handleFile(e.dataTransfer.files?.[0]);
      }}
      onClick={() => inputRef.current?.click()}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          inputRef.current?.click();
        }
      }}
      className={`w-full rounded-2xl border border-dashed px-6 py-8 sm:py-10 text-center transition-all duration-200 cursor-pointer select-none ${
        isDragging
          ? "border-[#D1FF72] bg-[#D1FF72]/5 shadow-[0_0_24px_rgba(209,255,114,0.1)]"
          : "border-[#292F3B] bg-[#191E29]/80 hover:border-[#D1FF72]/40 hover:bg-[#191E29]"
      }`}
    >
      <input
        id={inputId}
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png"
        className="sr-only"
        onChange={(e) => handleFile(e.target.files?.[0])}
      />
      <div className="flex flex-col items-center gap-2.5">
        <div className="w-10 h-10 rounded-full bg-[#1D222E] border border-[#292F3B] flex items-center justify-center text-[#D1FF72]">
          <ImagePlus className="w-5 h-5" />
        </div>
        <p className="text-sm text-[#9AA3B2]">
          {selectedName ? (
            <>
              Berkas terpilih:{" "}
              <span className="text-[#F5F5F5] font-medium">{selectedName}</span>
            </>
          ) : (
            helperText
          )}
        </p>
      </div>
    </div>
  );
}
