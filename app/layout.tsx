import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "PixTech · Digital Image Processing Workspace",
  description:
    "Platform workspace pengolahan citra digital modern untuk Image Segmentation, Image Enhancement, dan Face Similarity.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col bg-[#11141B] text-[#F5F5F5] font-sans selection:bg-[#D1FF72] selection:text-[#11141B]">
        <Navbar />
        <main className="flex-1 flex flex-col pt-16">{children}</main>
      </body>
    </html>
  );
}
