"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Download, Github, Menu, X } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { GITHUB_REPO_URL, SUPPORTED_LOCALES } from "@/lib/i18n";

export function ValoToolsLogo({ className = "w-9 h-9" }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 256 256"
      className={className}
      aria-label="ValoTools Logo"
    >
      <rect
        x="8"
        y="8"
        width="240"
        height="240"
        rx="55"
        fill="#10181C"
        stroke="#31565D"
        strokeWidth="4"
      />
      <path
        d="M 30 155 L 143 42 L 226 42 L 75 193 Z"
        fill="#173238"
        opacity=".65"
      />
      <path d="M 48 69 H 80 L 128 168 L 112 201 Z" fill="#EFF8F8" />
      <path d="M 177 69 H 208 L 144 201 H 112 Z" fill="#39BAC5" />
      <path d="M 175 51 H 202 L 197 61 H 170 Z" fill="#F37179" />
      <path
        d="M 40 76 V 50 H 66 M 190 207 H 216 V 181"
        fill="none"
        stroke="#477D84"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Navbar() {
  const { locale, setLocale, t, release } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);

  const cycleLocale = () => {
    const idx = SUPPORTED_LOCALES.indexOf(locale);
    setLocale(SUPPORTED_LOCALES[(idx + 1) % SUPPORTED_LOCALES.length]);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[#1E2127] bg-[#08090B]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link href="/" className="group flex items-center gap-3">
          <ValoToolsLogo className="h-9 w-9 transition-transform duration-200 group-hover:scale-105" />
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="font-display text-xl font-bold tracking-wider text-[#F4F5F6]">
                VALOTOOLS
              </span>
              <span className="rounded-md border border-[#28666B] bg-[#142124] px-1.5 py-0.5 font-display text-xs font-bold tracking-wide text-[#83D8DE]">
                v{release.version}
              </span>
            </div>
            <span className="text-[10px] font-semibold tracking-[0.18em] text-[#85878D]">
              LOCAL CLIENT
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-6 lg:flex">
          <Link
            href="/#preview"
            className="text-sm font-medium text-[#A8ADB3] transition-colors hover:text-[#F4F5F6]"
          >
            {t.nav.preview}
          </Link>
          <Link
            href="/#video"
            className="text-sm font-medium text-[#A8ADB3] transition-colors hover:text-[#F4F5F6]"
          >
            {locale === "tr" ? "Tanıtım" : locale === "de" ? "Trailer" : locale === "ru" ? "Трейлер" : "Trailer"}
          </Link>
          <Link
            href="/#features"
            className="text-sm font-medium text-[#A8ADB3] transition-colors hover:text-[#F4F5F6]"
          >
            {t.nav.features}
          </Link>
          <Link
            href="/#architecture"
            className="text-sm font-medium text-[#A8ADB3] transition-colors hover:text-[#F4F5F6]"
          >
            {t.nav.architecture}
          </Link>
          <Link
            href="/privacy"
            className="text-sm font-medium text-[#A8ADB3] transition-colors hover:text-[#F4F5F6]"
          >
            {t.nav.privacy}
          </Link>
          <Link
            href="/code-signing"
            className="text-sm font-medium text-[#A8ADB3] transition-colors hover:text-[#F4F5F6]"
          >
            {t.nav.codeSigning}
          </Link>
        </nav>

        {/* Actions */}
        <div className="hidden items-center gap-3 md:flex">
          {/* 4-Language Switcher matching ValoTools v1.2.8 (TR | EN | DE | RU) */}
          <div className="flex items-center rounded-lg border border-[#292B30] bg-[#111216] p-0.5">
            {SUPPORTED_LOCALES.map((lang) => (
              <button
                key={lang}
                type="button"
                onClick={() => setLocale(lang)}
                className={`cursor-pointer rounded-md px-2 py-1 text-[11px] font-bold uppercase transition-all ${
                  locale === lang
                    ? "bg-[#183237] text-[#DBFAFC] shadow-xs"
                    : "text-[#85878D] hover:text-[#F4F5F6]"
                }`}
              >
                {lang}
              </button>
            ))}
          </div>

          <a
            href={GITHUB_REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#292B30] bg-[#14161A] text-[#A8ADB3] transition-all hover:border-[#43848B] hover:bg-[#1B3035] hover:text-[#F4F5F6]"
            aria-label="GitHub Repository"
          >
            <Github className="h-4 w-4" />
          </a>

          <a
            href={release.downloadUrl}
            className="inline-flex items-center gap-2 rounded-full bg-[#36B7C1] px-4 py-2 text-xs font-bold tracking-wide text-[#040507] transition-all duration-200 hover:scale-[1.03] hover:bg-[#52CBD4] active:scale-[0.99]"
          >
            <Download className="h-3.5 w-3.5 stroke-[2.5]" />
            <span>{t.nav.downloadBtn}</span>
          </a>
        </div>

        {/* Mobile menu button */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={cycleLocale}
            className="rounded-lg border border-[#292B30] bg-[#14161A] px-2.5 py-1.5 text-xs font-bold text-[#83D8DE]"
          >
            {locale.toUpperCase()}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="rounded-lg border border-[#292B30] bg-[#14161A] p-2 text-[#F4F5F6]"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#1E2127] bg-[#0B0D10] px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            <div className="grid grid-cols-4 gap-1.5 pb-2">
              {SUPPORTED_LOCALES.map((lang) => (
                <button
                  key={lang}
                  type="button"
                  onClick={() => setLocale(lang)}
                  className={`rounded-lg border py-1.5 text-xs font-bold uppercase ${
                    locale === lang
                      ? "border-[#36B7C1] bg-[#183237] text-[#DBFAFC]"
                      : "border-[#292B30] bg-[#14161A] text-[#85878D]"
                  }`}
                >
                  {lang}
                </button>
              ))}
            </div>
            <Link
              href="/#preview"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2 text-sm font-medium text-[#C9D2D5] hover:bg-[#14161A]"
            >
              {t.nav.preview}
            </Link>
            <Link
              href="/#video"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2 text-sm font-medium text-[#C9D2D5] hover:bg-[#14161A]"
            >
              {locale === "tr" ? "Tanıtım Videosu" : locale === "de" ? "Trailer" : locale === "ru" ? "Трейлер" : "Trailer"}
            </Link>
            <Link
              href="/#features"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2 text-sm font-medium text-[#C9D2D5] hover:bg-[#14161A]"
            >
              {t.nav.features}
            </Link>
            <Link
              href="/#architecture"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2 text-sm font-medium text-[#C9D2D5] hover:bg-[#14161A]"
            >
              {t.nav.architecture}
            </Link>
            <Link
              href="/privacy"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2 text-sm font-medium text-[#C9D2D5] hover:bg-[#14161A]"
            >
              {t.nav.privacy}
            </Link>
            <Link
              href="/code-signing"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2 text-sm font-medium text-[#C9D2D5] hover:bg-[#14161A]"
            >
              {t.nav.codeSigning}
            </Link>
            <div className="mt-2 flex items-center gap-2 border-t border-[#1E2127] pt-3">
              <a
                href={release.downloadUrl}
                className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#36B7C1] px-4 py-2.5 text-xs font-bold text-[#040507]"
              >
                <Download className="h-4 w-4" />
                {t.nav.downloadBtn}
              </a>
              <a
                href={GITHUB_REPO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center rounded-full border border-[#292B30] bg-[#14161A] px-4 py-2.5 text-xs font-semibold text-[#F4F5F6]"
              >
                GitHub
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
