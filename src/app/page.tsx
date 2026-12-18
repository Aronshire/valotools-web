"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Check,
  Copy,
  Crosshair,
  Download,
  ExternalLink,
  Github,
  Layers,
  Lock,
  MessageSquare,
  Radio,
  ShieldCheck,
  Sparkles,
  Terminal,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { AppPreview } from "@/components/AppPreview";
import { PromoVideoSection } from "@/components/PromoVideoSection";
import { useLanguage } from "@/components/LanguageProvider";
import { GITHUB_RELEASES_URL, GITHUB_REPO_URL } from "@/lib/i18n";

const FEATURE_ICONS = [
  Crosshair,
  Sparkles,
  Layers,
  MessageSquare,
  Radio,
  ShieldCheck,
];

const SOURCE_COMMANDS = `git clone https://github.com/Aronshire/ValoTools.git
cd ValoTools
dotnet run --project ValoTools.csproj`;

export default function HomePage() {
  const { t, release } = useLanguage();
  const [copied, setCopied] = useState(false);

  const handleCopySource = async () => {
    try {
      await navigator.clipboard.writeText(SOURCE_COMMANDS);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <div className="min-h-screen bg-[#08090B] text-[#F4F5F6]">
      <Navbar />

      <main>
        {/* HERO SECTION */}
        <section className="tactical-grid relative overflow-hidden border-b border-[#181A20] pt-16 pb-20 sm:pt-22 sm:pb-28">
          {/* Ambient VALORANT-inspired cyan & coral glows */}
          <div className="pointer-events-none absolute top-[-160px] left-1/2 h-[500px] w-[820px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(54,183,193,0.17)_0%,rgba(20,38,41,0.06)_50%,transparent_75%)] blur-2xl" />
          <div className="pointer-events-none absolute top-24 right-[-180px] h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(243,113,121,0.09)_0%,transparent_70%)] blur-2xl" />

          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              {/* Tactical Eyebrow Badge */}
              <div className="inline-flex items-center gap-2.5 rounded-full border border-[#235E64] bg-[#142629]/80 px-4 py-1.5 text-[11px] font-bold tracking-[0.16em] text-[#83D8DE]">
                <span className="h-2 w-2 rounded-full bg-[#36B7C1] shadow-[0_0_8px_#36B7C1]" />
                <span>{t.hero.badge}</span>
              </div>

              {/* Display Headline */}
              <h1 className="mt-6 font-display text-5xl leading-[0.96] font-bold tracking-wide text-[#F4F5F6] uppercase sm:text-7xl">
                {t.hero.titleLine1}
                <span className="block bg-linear-to-r from-[#36B7C1] via-[#83D8DE] to-[#DBFAFC] bg-clip-text text-transparent">
                  {t.hero.titleAccent}
                </span>
              </h1>

              {/* Subtitle */}
              <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#A8ADB3] sm:text-lg">
                {t.hero.subtitle}
              </p>

              {/* Primary CTAs */}
              <div className="mt-9 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
                <a
                  href={release.downloadUrl}
                  className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#36B7C1] px-7 py-3.5 text-sm font-bold tracking-wide text-[#040507] shadow-[0_0_30px_rgba(54,183,193,0.3)] transition-all duration-200 hover:scale-[1.03] hover:bg-[#57CCD5] sm:w-auto"
                >
                  <Download className="h-4 w-4 stroke-[2.5]" />
                  <span>
                    {t.hero.downloadCta} (v{release.version})
                  </span>
                </a>

                <a
                  href={GITHUB_REPO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2.5 rounded-full border border-[#2E323A] bg-[#14161A] px-7 py-3.5 text-sm font-semibold text-[#F4F5F6] transition-all duration-200 hover:border-[#43848B] hover:bg-[#19262A] sm:w-auto"
                >
                  <Github className="h-4 w-4 text-[#83D8DE]" />
                  <span>{t.hero.sourceCta}</span>
                </a>
              </div>

              {/* Trust & Platform Pills */}
              <div className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium text-[#85878D]">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#36B7C1]" />
                  {t.hero.metaRuntime}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#36B7C1]" />
                  {t.hero.metaNoAdmin}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#36B7C1]" />
                  {t.hero.metaSafe}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#36B7C1]" />
                  {t.hero.metaLangs}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#36B7C1]" />
                  {t.hero.metaLicense}
                </span>
              </div>
            </div>

            {/* INTERACTIVE LIVE WPF APP SIMULATOR */}
            <div id="preview" className="mt-14 scroll-mt-24">
              <div className="mb-3.5 text-center text-xs font-medium text-[#83D8DE]/90">
                ✦ {t.hero.interactiveHint}
              </div>
              <AppPreview />
            </div>
          </div>
        </section>

        {/* OFFICIAL PROMO VIDEO SECTION */}
        <PromoVideoSection />

        {/* FEATURES SECTION */}
        <section
          id="features"
          className="scroll-mt-20 border-b border-[#181A20] bg-[#060709] py-20 sm:py-26"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <div className="text-xs font-bold tracking-[0.18em] text-[#36B7C1]">
                {t.features.eyebrow}
              </div>
              <h2 className="mt-2 font-display text-4xl font-bold tracking-wide text-[#F4F5F6] uppercase sm:text-5xl">
                {t.features.heading}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#85878D]">
                {t.features.description}
              </p>
            </div>

            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {t.features.cards.map((card, idx) => {
                const Icon = FEATURE_ICONS[idx % FEATURE_ICONS.length];
                return (
                  <div
                    key={card.tag}
                    className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#25262B] bg-[#0F1015] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2E737A] hover:bg-[#11171B]"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold tracking-[0.15em] text-[#83D8DE]">
                          {card.tag}
                        </span>
                        <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#235E64] bg-[#142629] text-[#36B7C1] transition-transform duration-200 group-hover:scale-110">
                          <Icon className="h-4 w-4" />
                        </div>
                      </div>

                      <h3 className="mt-4 font-display text-2xl font-bold tracking-wide text-[#F4F5F6]">
                        {card.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#9AA0A6]">
                        {card.desc}
                      </p>
                    </div>

                    <div className="mt-6 h-[2px] w-12 bg-[#25262B] transition-all duration-200 group-hover:w-24 group-hover:bg-[#36B7C1]" />
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ARCHITECTURE & PRIVACY SECTION */}
        <section
          id="architecture"
          className="scroll-mt-20 border-b border-[#181A20] bg-[#08090B] py-20 sm:py-26"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-[1.05fr_1fr] lg:items-start">
              {/* Left: Steps & Philosophy */}
              <div>
                <div className="text-xs font-bold tracking-[0.18em] text-[#36B7C1]">
                  {t.architecture.eyebrow}
                </div>
                <h2 className="mt-2 font-display text-4xl font-bold tracking-wide text-[#F4F5F6] uppercase sm:text-5xl">
                  {t.architecture.heading}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#85878D]">
                  {t.architecture.description}
                </p>

                <div className="mt-8 space-y-4">
                  {t.architecture.steps.map((step) => (
                    <div
                      key={step.num}
                      className="flex gap-4 rounded-2xl border border-[#25262B] bg-[#0F1015] p-5"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#235E64] bg-[#142629] font-display text-lg font-bold text-[#83D8DE]">
                        {step.num}
                      </div>
                      <div>
                        <h3 className="text-base font-bold text-[#F4F5F6]">
                          {step.title}
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-[#85878D]">
                          {step.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right: Transparent Endpoint Map */}
              <div className="rounded-2xl border border-[#25262B] bg-[#0C0E12] p-6 sm:p-7">
                <div className="flex items-center justify-between border-b border-[#1E2127] pb-4">
                  <div className="flex items-center gap-2.5">
                    <Lock className="h-4 w-4 text-[#36B7C1]" />
                    <h3 className="font-display text-2xl font-bold tracking-wide text-[#F4F5F6]">
                      {t.architecture.endpointsTitle}
                    </h3>
                  </div>
                  <Link
                    href="/privacy"
                    className="text-xs font-semibold text-[#83D8DE] hover:underline"
                  >
                    {t.footer.privacyLink} →
                  </Link>
                </div>

                <div className="mt-5 space-y-3">
                  {t.architecture.endpoints.map((ep) => (
                    <div
                      key={ep.target}
                      className="rounded-xl border border-[#22252C] bg-[#13151B] p-4"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <code className="text-xs font-bold text-[#DBFAFC]">
                          {ep.target}
                        </code>
                        <span className="rounded-md border border-[#235E64] bg-[#142629] px-2 py-0.5 text-[10px] font-bold text-[#83D8DE]">
                          {ep.badge}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#85878D]">
                        {ep.purpose}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* DOWNLOAD & BUILD FROM SOURCE SECTION */}
        <section id="download" className="scroll-mt-20 py-20 sm:py-26">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <div className="text-xs font-bold tracking-[0.18em] text-[#36B7C1]">
                {t.download.eyebrow}
              </div>
              <h2 className="mt-2 font-display text-4xl font-bold tracking-wide text-[#F4F5F6] uppercase sm:text-5xl">
                {t.download.heading}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#85878D]">
                {t.download.description}
              </p>
            </div>

            <div className="mt-12 grid gap-6 lg:grid-cols-2">
              {/* Windows Installer Card */}
              <div className="flex flex-col justify-between rounded-2xl border border-[#28666B] bg-linear-to-br from-[#122125] via-[#0E1317] to-[#0F1015] p-7 shadow-[0_0_50px_-15px_rgba(54,183,193,0.18)]">
                <div>
                  <span className="inline-block rounded-md border border-[#2E7D84] bg-[#183237] px-2.5 py-1 text-[10px] font-bold tracking-wider text-[#83D8DE]">
                    {t.download.installerCard.badge}
                  </span>
                  <h3 className="mt-4 font-display text-3xl font-bold tracking-wide text-[#F4F5F6]">
                    {t.download.installerCard.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#A8ADB3]">
                    {t.download.installerCard.desc}
                  </p>

                  <ul className="mt-5 space-y-2.5 text-sm text-[#D4DEE1]">
                    {t.download.installerCard.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#36B7C1]" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8">
                  <div className="flex flex-col gap-3 sm:flex-row">
                    <a
                      href={release.downloadUrl}
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#36B7C1] px-6 py-3.5 text-xs font-bold tracking-wide text-[#040507] transition-all hover:scale-[1.02] hover:bg-[#57CCD5]"
                    >
                      <Download className="h-4 w-4 stroke-[2.5]" />
                      <span>
                        {t.download.installerCard.cta} ValoTools-Setup-
                        {release.version}.exe
                      </span>
                    </a>

                    <a
                      href={GITHUB_RELEASES_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#2C353B] bg-[#14181D] px-5 py-3.5 text-xs font-semibold text-[#D4DEE1] transition-colors hover:border-[#43848B]"
                    >
                      <span>{t.download.installerCard.allReleases}</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>

                  <div className="mt-4 rounded-xl border border-[#252D32] bg-[#0B0E11]/80 p-3.5 text-xs leading-relaxed text-[#85878D]">
                    {t.download.installerCard.signingNote}{" "}
                    <Link
                      href="/code-signing"
                      className="font-semibold text-[#83D8DE] hover:underline"
                    >
                      {t.download.installerCard.signingLink}
                    </Link>
                  </div>
                </div>
              </div>

              {/* Run From Source Card */}
              <div className="flex flex-col justify-between rounded-2xl border border-[#25262B] bg-[#0F1015] p-7">
                <div>
                  <span className="inline-block rounded-md border border-[#2E323A] bg-[#17181D] px-2.5 py-1 text-[10px] font-bold tracking-wider text-[#A8ADB3]">
                    {t.download.sourceCard.badge}
                  </span>
                  <h3 className="mt-4 font-display text-3xl font-bold tracking-wide text-[#F4F5F6]">
                    {t.download.sourceCard.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#85878D]">
                    {t.download.sourceCard.desc}
                  </p>

                  {/* Code Snippet */}
                  <div className="mt-5 overflow-hidden rounded-xl border border-[#252830] bg-[#08090B]">
                    <div className="flex items-center justify-between border-b border-[#1A1C22] bg-[#111318] px-4 py-2">
                      <div className="flex items-center gap-2 text-xs text-[#85878D]">
                        <Terminal className="h-3.5 w-3.5 text-[#36B7C1]" />
                        <span>PowerShell</span>
                      </div>
                      <button
                        type="button"
                        onClick={handleCopySource}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[#292B30] bg-[#17181D] px-2.5 py-1 text-[11px] font-semibold text-[#D4DEE1] transition-colors hover:border-[#36B7C1]"
                      >
                        {copied ? (
                          <>
                            <Check className="h-3 w-3 text-[#36B7C1]" />
                            <span>{t.download.sourceCard.copied}</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" />
                            <span>{t.download.sourceCard.copy}</span>
                          </>
                        )}
                      </button>
                    </div>
                    <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-[#DBFAFC]">
                      <code>{SOURCE_COMMANDS}</code>
                    </pre>
                  </div>
                </div>

                <div className="mt-6 rounded-xl border border-[#22252C] bg-[#14161B] p-4">
                  <div className="text-xs font-medium text-[#A8ADB3]">
                    {t.download.sourceCard.buildHint}
                  </div>
                  <code className="mt-1.5 block font-mono text-xs font-bold text-[#83D8DE]">
                    ./installer/build.ps1
                  </code>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
