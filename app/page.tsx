import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import BeforeAfter from "@/components/BeforeAfter";
import FeatureCard from "@/components/FeatureCard";

const FEATURE_MODULES = [
  {
    title: "Segmentation",
    description: "Pisahkan objek dari latar.",
    href: "/segmentation",
    thumbnailSrc: "/images/thumb-segmentation.svg",
    thumbnailAlt: "Ilustrasi segmentasi objek dengan mask biner",
  },
  {
    title: "Enhancement",
    description: "Perbaiki kontras dan noise.",
    href: "/enhancement",
    thumbnailSrc: "/images/thumb-enhancement.svg",
    thumbnailAlt: "Ilustrasi peningkatan kualitas dan kontras citra",
  },
  {
    title: "Face Similarity",
    description: "Eksplorasi proporsi wajah.",
    href: "/face-similarity",
    thumbnailSrc: "/images/thumb-face.svg",
    thumbnailAlt: "Ilustrasi analisis proporsi dan landmark wajah",
  },
];

const WORKFLOW_STEPS = [
  "Unggah",
  "Pilih metode",
  "Proses",
  "Lihat hasil",
];

export default function HomePage() {
  return (
    <div className="flex-1 bg-[#11141B] lg:min-h-[calc(100vh-4rem)] lg:flex lg:flex-col lg:justify-center">
      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-5 space-y-6 lg:space-y-7 animate-fade-up">
        {/* Hero Section */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
          {/* Left Column */}
          <div className="lg:col-span-6 space-y-4">
            <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#D1FF72]">
              WORKSPACE CITRA DIGITAL
            </p>
            <h1 className="text-3xl sm:text-4xl xl:text-5xl font-extrabold tracking-tight leading-[1.08] text-[#F5F5F5]">
              Every pixel has a purpose.
            </h1>
            <p className="text-sm sm:text-base text-[#9AA3B2] leading-relaxed max-w-xl">
              Unggah foto, pilih metode, dan lihat hasil segmentasi,
              enhancement, atau analisis wajah dalam satu tempat.
            </p>
            <div className="pt-1">
              <Link
                href="/segmentation"
                className="inline-flex items-center justify-center rounded-full bg-[#D1FF72] text-[#11141B] text-sm font-bold px-6 py-3 transition-all duration-200 hover:brightness-105 hover:shadow-[0_0_24px_rgba(209,255,114,0.38)] active:scale-[0.98]"
              >
                Mulai Pengolahan
              </Link>
            </div>
          </div>

          {/* Right Column: Before-After Visual */}
          <div className="lg:col-span-6">
            <BeforeAfter
              imageSrc="/images/market-scene.svg"
              alt="Ilustrasi before-after pengolahan citra"
              initialPosition={55}
              aspectClass="aspect-[16/9] max-h-[300px] xl:max-h-[340px]"
            />
          </div>
        </section>

        {/* Feature Cards Row */}
        <section aria-label="Modul pengolahan citra" className="space-y-4 lg:space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
            {FEATURE_MODULES.map((mod) => (
              <FeatureCard
                key={mod.href}
                title={mod.title}
                description={mod.description}
                href={mod.href}
                thumbnailSrc={mod.thumbnailSrc}
                thumbnailAlt={mod.thumbnailAlt}
              />
            ))}
          </div>

          {/* Workflow Strip */}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm">
            <span className="font-bold text-[#D1FF72] mr-1">Alur</span>
            {WORKFLOW_STEPS.map((step, index) => (
              <React.Fragment key={step}>
                <span className="text-[#9AA3B2] font-medium">{step}</span>
                {index < WORKFLOW_STEPS.length - 1 && (
                  <ArrowRight
                    aria-hidden="true"
                    className="w-3.5 h-3.5 text-[#9AA3B2]/70"
                  />
                )}
              </React.Fragment>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
