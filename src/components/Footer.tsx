"use client";

import React from "react";
import Link from "next/link";
import { ValoToolsLogo } from "@/components/Navbar";
import { useLanguage } from "@/components/LanguageProvider";
import {
  GITHUB_ISSUES_URL,
  GITHUB_RELEASES_URL,
  GITHUB_REPO_URL,
} from "@/lib/i18n";

export function Footer() {
  const { t, release } = useLanguage();

  return (
    <footer className="border-t border-[#1C1D21] bg-[#040507]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          {/* Brand Column */}
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-3">
              <ValoToolsLogo className="h-8 w-8" />
              <span className="font-display text-xl font-bold tracking-wider text-[#F4F5F6]">
                VALOTOOLS
              </span>
            </Link>
            <p className="mt-3 text-xs leading-relaxed text-[#85878D]">
              {t.footer.tagline}
            </p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-lg border border-[#25262B] bg-[#0F1015] px-3 py-1.5 text-[11px] text-[#A8ADB3]">
              <span className="h-2 w-2 rounded-full bg-[#36B7C1]" />
              <span>Windows 10/11 x64 • v{release.version}</span>
            </div>
          </div>

          {/* Product */}
          <div>
            <h3 className="text-xs font-bold tracking-wider text-[#F4F5F6] uppercase">
              {t.footer.product}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#85878D]">
              <li>
                <Link href="/#preview" className="hover:text-[#83D8DE]">
                  {t.nav.preview}
                </Link>
              </li>
              <li>
                <Link href="/#features" className="hover:text-[#83D8DE]">
                  {t.nav.features}
                </Link>
              </li>
              <li>
                <Link href="/#architecture" className="hover:text-[#83D8DE]">
                  {t.nav.architecture}
                </Link>
              </li>
              <li>
                <Link href="/#download" className="hover:text-[#83D8DE]">
                  {t.nav.download}
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal & Policies */}
          <div>
            <h3 className="text-xs font-bold tracking-wider text-[#F4F5F6] uppercase">
              {t.footer.legal}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#85878D]">
              <li>
                <Link href="/privacy" className="hover:text-[#83D8DE]">
                  {t.footer.privacyLink}
                </Link>
              </li>
              <li>
                <Link href="/code-signing" className="hover:text-[#83D8DE]">
                  {t.footer.codeSigningLink}
                </Link>
              </li>
              <li>
                <a
                  href={`${GITHUB_REPO_URL}/blob/main/LICENSE`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#83D8DE]"
                >
                  {t.footer.mitLicense}
                </a>
              </li>
            </ul>
          </div>

          {/* Open Source */}
          <div>
            <h3 className="text-xs font-bold tracking-wider text-[#F4F5F6] uppercase">
              {t.footer.community}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#85878D]">
              <li>
                <a
                  href={GITHUB_REPO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#83D8DE]"
                >
                  GitHub (Aronshire/ValoTools)
                </a>
              </li>
              <li>
                <a
                  href={GITHUB_RELEASES_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#83D8DE]"
                >
                  GitHub Releases
                </a>
              </li>
              <li>
                <a
                  href={GITHUB_ISSUES_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#83D8DE]"
                >
                  {t.footer.issues}
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/aronshire/Valorant.js"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#83D8DE]"
                >
                  Valorant.js Reference
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-[#181A1F] pt-8">
          <p className="text-[11px] leading-relaxed text-[#696C74]">
            {t.footer.riotDisclaimer}
          </p>
          <div className="mt-4 flex flex-col justify-between gap-2 text-xs text-[#696C74] sm:flex-row sm:items-center">
            <span>© {new Date().getFullYear()} Aronshire • Released under the MIT License.</span>
            <span>Fonts: Figtree &amp; Barlow Condensed (SIL OFL 1.1)</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
