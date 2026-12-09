import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { Providers } from "@/components/Providers";
import "./globals.css";

const storeName = process.env.NEXT_PUBLIC_STORE_NAME || "Kova";

export const metadata: Metadata = {
  title: `${storeName} — Everyday Goods & Essentials`,
  description: "Curated electronics, apparel, home goods, and outdoor gear built with Next.js.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="flex min-h-full flex-col bg-[#faf8f5] text-stone-900">
        <Providers>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
