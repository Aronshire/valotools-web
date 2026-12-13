import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { LanguageProvider } from "@/components/LanguageProvider";

const figtree = localFont({
  src: [
    {
      path: "../../public/fonts/Figtree-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/Figtree-Medium.ttf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../public/fonts/Figtree-SemiBold.ttf",
      weight: "600",
      style: "normal",
    },
    {
      path: "../../public/fonts/Figtree-Bold.ttf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-figtree",
  display: "swap",
});

const barlowCondensed = localFont({
  src: [
    {
      path: "../../public/fonts/BarlowCondensed-Bold.ttf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-barlow",
  display: "swap",
});

export const metadata: Metadata = {
  title: "ValoTools — Yerel VALORANT Masaüstü Yardımcısı",
  description:
    "C# ve .NET 10 WPF ile geliştirilmiş açık kaynaklı yerel VALORANT masaüstü uygulaması. Otomatik bölge algılamalı ajan seçimi, canlı maç oyuncu skinleri, yerel mesaj geçmişi ve Discord Rich Presence.",
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/ValoTools.svg", type: "image/svg+xml" },
    ],
  },
  openGraph: {
    title: "ValoTools — Local VALORANT Desktop Companion",
    description:
      "Open-source C# / .NET 10 WPF desktop utility for VALORANT: automatic region agent lock, live match weapon skin viewer, local chat history, and Discord Rich Presence.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="tr"
      className={`${figtree.variable} ${barlowCondensed.variable} dark`}
    >
      <body className="min-h-screen bg-[#08090B] text-[#F4F5F6] antialiased">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
