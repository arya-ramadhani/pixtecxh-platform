"use client";

import React, { useState } from "react";
import { PanelLeftClose, PanelLeftOpen, SlidersHorizontal, X } from "lucide-react";

interface SidebarProps {
  title: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}

/** Responsive workspace sidebar that can be collapsed on desktop and opens as a drawer on mobile/tablet. */
export default function Sidebar({ title, children, footer }: SidebarProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [desktopOpen, setDesktopOpen] = useState(true);

  const renderSidebarBody = (showDesktopToggle: boolean) => (
    <div className="flex flex-col justify-between h-full gap-8">
      <div className="space-y-6">
        <div className="flex items-center justify-between gap-2">
          <h1 className="text-xl font-bold tracking-tight text-[#D1FF72]">
            {title}
          </h1>
          {showDesktopToggle && (
            <button
              type="button"
              onClick={() => setDesktopOpen(false)}
              aria-label="Tutup sidebar"
              title="Tutup sidebar"
              className="w-8 h-8 rounded-lg bg-[#1D222E] border border-[#292F3B] flex items-center justify-center text-[#9AA3B2] hover:text-[#D1FF72] hover:border-[#D1FF72]/50 transition-colors cursor-pointer"
            >
              <PanelLeftClose className="w-4 h-4" />
            </button>
          )}
        </div>
        {children}
      </div>
      {footer && <div className="pt-4 border-t border-[#292F3B]/60">{footer}</div>}
    </div>
  );

  return (
    <>
      {/* Mobile / Tablet Trigger Bar */}
      <div className="lg:hidden w-full bg-[#191E29] border-b border-[#292F3B] px-4 py-3 flex items-center justify-between">
        <span className="text-base font-bold text-[#D1FF72]">{title}</span>
        <button
          type="button"
          onClick={() => setDrawerOpen(true)}
          className="inline-flex items-center gap-2 rounded-full bg-[#1D222E] border border-[#292F3B] px-3.5 py-1.5 text-xs font-semibold text-[#F5F5F5] hover:border-[#D1FF72]/50 transition-colors"
        >
          <SlidersHorizontal className="w-3.5 h-3.5 text-[#D1FF72]" />
          Pengaturan
        </button>
      </div>

      {/* Desktop Collapsible Sidebar */}
      <aside
        className={`hidden lg:flex shrink-0 flex-col bg-[#191E29] border-r border-[#292F3B] min-h-[calc(100vh-4rem)] transition-all duration-200 ${
          desktopOpen ? "lg:w-64 xl:w-72 p-6" : "w-14 items-center py-5 px-2"
        }`}
      >
        {desktopOpen ? (
          renderSidebarBody(true)
        ) : (
          <button
            type="button"
            onClick={() => setDesktopOpen(true)}
            aria-label="Buka sidebar"
            title={`Buka sidebar ${title}`}
            className="w-9 h-9 rounded-xl bg-[#1D222E] border border-[#292F3B] flex items-center justify-center text-[#D1FF72] hover:border-[#D1FF72]/60 hover:bg-[#D1FF72]/10 transition-colors cursor-pointer"
          >
            <PanelLeftOpen className="w-4 h-4" />
          </button>
        )}
      </aside>

      {/* Mobile / Tablet Slide-over Drawer */}
      {drawerOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div
            onClick={() => setDrawerOpen(false)}
            className="fixed inset-0 bg-black/65 backdrop-blur-xs"
            aria-hidden="true"
          />
          <aside className="relative z-10 w-72 max-w-[85vw] h-full bg-[#191E29] border-r border-[#292F3B] p-6 overflow-y-auto shadow-2xl">
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              aria-label="Tutup panel pengaturan"
              className="absolute top-5 right-5 w-8 h-8 rounded-lg bg-[#1D222E] border border-[#292F3B] flex items-center justify-center text-[#9AA3B2] hover:text-[#F5F5F5]"
            >
              <X className="w-4 h-4" />
            </button>
            {renderSidebarBody(false)}
          </aside>
        </div>
      )}
    </>
  );
}
