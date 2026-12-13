"use client";

import React from "react";
import Link from "next/link";
import { Globe, HardDrive, Shield, Trash2 } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useLanguage } from "@/components/LanguageProvider";
import { GITHUB_ISSUES_URL } from "@/lib/i18n";

export default function PrivacyPage() {
  const { t } = useLanguage();
  const p = t.privacyPage;

  return (
    <div className="min-h-screen bg-[#08090B] text-[#F4F5F6]">
      <Navbar />

      <main className="mx-auto max-w-4xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <Link
          href="/"
          className="inline-flex items-center text-xs font-semibold text-[#83D8DE] hover:underline"
        >
          {p.backHome}
        </Link>

        <div className="mt-6">
          <div className="text-xs font-bold tracking-[0.18em] text-[#36B7C1]">
            {p.eyebrow}
          </div>
          <h1 className="mt-2 font-display text-4xl font-bold tracking-wide text-[#F4F5F6] uppercase sm:text-5xl">
            {p.title}
          </h1>
          <div className="mt-2 text-xs font-medium text-[#85878D]">
            {p.updated}
          </div>
        </div>

        {/* Summary Callout */}
        <div className="mt-8 rounded-2xl border border-[#235E64] bg-[#142629]/50 p-6">
          <div className="flex items-start gap-3.5">
            <Shield className="mt-0.5 h-5 w-5 shrink-0 text-[#36B7C1]" />
            <p className="text-sm leading-relaxed text-[#DBFAFC]">{p.intro}</p>
          </div>
        </div>

        {/* Local Data Section */}
        <section className="mt-10 rounded-2xl border border-[#25262B] bg-[#0F1015] p-6 sm:p-8">
          <div className="flex items-center gap-3">
            <HardDrive className="h-5 w-5 text-[#36B7C1]" />
            <h2 className="font-display text-2xl font-bold tracking-wide text-[#F4F5F6]">
              {p.localTitle}
            </h2>
          </div>

          <ul className="mt-5 space-y-3.5 text-sm leading-relaxed text-[#A8ADB3]">
            {p.localItems.map((item, idx) => (
              <li key={idx} className="flex items-start gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#36B7C1]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Network Connections Section */}
        <section className="mt-6 rounded-2xl border border-[#25262B] bg-[#0F1015] p-6 sm:p-8">
          <div className="flex items-center gap-3">
            <Globe className="h-5 w-5 text-[#36B7C1]" />
            <h2 className="font-display text-2xl font-bold tracking-wide text-[#F4F5F6]">
              {p.networkTitle}
            </h2>
          </div>

          <ul className="mt-5 space-y-3.5 text-sm leading-relaxed text-[#A8ADB3]">
            {p.networkItems.map((item, idx) => (
              <li key={idx} className="flex items-start gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#36B7C1]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <p className="mt-6 border-t border-[#1D1F25] pt-4 text-xs leading-relaxed text-[#85878D]">
            {p.networkFooter}
          </p>
        </section>

        {/* Control & Deletion */}
        <section className="mt-6 rounded-2xl border border-[#25262B] bg-[#0F1015] p-6 sm:p-8">
          <div className="flex items-center gap-3">
            <Trash2 className="h-5 w-5 text-[#36B7C1]" />
            <h2 className="font-display text-2xl font-bold tracking-wide text-[#F4F5F6]">
              {p.controlTitle}
            </h2>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-[#A8ADB3]">
            {p.controlText}
          </p>

          <div className="mt-5 text-xs text-[#85878D]">
            GitHub Issues:{" "}
            <a
              href={GITHUB_ISSUES_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#83D8DE] hover:underline"
            >
              {GITHUB_ISSUES_URL}
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
