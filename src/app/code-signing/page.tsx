"use client";

import React from "react";
import Link from "next/link";
import {
  AlertTriangle,
  CheckCircle2,
  FileKey2,
  GitBranch,
  Terminal,
  UserCheck,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useLanguage } from "@/components/LanguageProvider";
import { GITHUB_REPO_URL } from "@/lib/i18n";

export default function CodeSigningPage() {
  const { t } = useLanguage();
  const c = t.codeSigningPage;

  return (
    <div className="min-h-screen bg-[#08090B] text-[#F4F5F6]">
      <Navbar />

      <main className="mx-auto max-w-4xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <Link
          href="/"
          className="inline-flex items-center text-xs font-semibold text-[#83D8DE] hover:underline"
        >
          {c.backHome}
        </Link>

        <div className="mt-6">
          <div className="text-xs font-bold tracking-[0.18em] text-[#36B7C1]">
            {c.eyebrow}
          </div>
          <h1 className="mt-2 font-display text-4xl font-bold tracking-wide text-[#F4F5F6] uppercase sm:text-5xl">
            {c.title}
          </h1>
          <p className="mt-2 text-sm text-[#85878D]">{c.subtitle}</p>
        </div>

        {/* Current Unsigned Status Notice */}
        <section className="mt-8 rounded-2xl border border-[#493034] bg-[#25191C]/65 p-6 sm:p-7">
          <div className="flex items-start gap-3.5">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[#F37179]" />
            <div>
              <h2 className="font-display text-2xl font-bold tracking-wide text-[#F4F5F6]">
                {c.statusTitle}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#E5D5D7]">
                {c.statusText}
              </p>
            </div>
          </div>
        </section>

        {/* Team Roles */}
        <section className="mt-6 rounded-2xl border border-[#25262B] bg-[#0F1015] p-6 sm:p-8">
          <div className="flex items-center gap-3">
            <UserCheck className="h-5 w-5 text-[#36B7C1]" />
            <h2 className="font-display text-2xl font-bold tracking-wide text-[#F4F5F6]">
              {c.rolesTitle}
            </h2>
          </div>

          <ul className="mt-5 space-y-3 text-sm leading-relaxed text-[#A8ADB3]">
            {c.rolesItems.map((item, idx) => (
              <li key={idx} className="flex items-start gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#36B7C1]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Release Procedure & Provenance */}
        <section className="mt-6 rounded-2xl border border-[#25262B] bg-[#0F1015] p-6 sm:p-8">
          <div className="flex items-center gap-3">
            <GitBranch className="h-5 w-5 text-[#36B7C1]" />
            <h2 className="font-display text-2xl font-bold tracking-wide text-[#F4F5F6]">
              {c.procedureTitle}
            </h2>
          </div>

          <ul className="mt-5 space-y-3.5 text-sm leading-relaxed text-[#A8ADB3]">
            {c.procedureItems.map((item, idx) => (
              <li key={idx} className="flex items-start gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#36B7C1]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-5 rounded-xl border border-[#22252C] bg-[#14161B] px-4 py-3 text-xs text-[#85878D]">
            GitHub Repository:{" "}
            <a
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#83D8DE] hover:underline"
            >
              {GITHUB_REPO_URL}
            </a>
          </div>
        </section>

        {/* SignPath Integration */}
        <section className="mt-6 rounded-2xl border border-[#25262B] bg-[#0F1015] p-6 sm:p-8">
          <div className="flex items-center gap-3">
            <FileKey2 className="h-5 w-5 text-[#36B7C1]" />
            <h2 className="font-display text-2xl font-bold tracking-wide text-[#F4F5F6]">
              {c.signpathTitle}
            </h2>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-[#A8ADB3]">
            {c.signpathText}
          </p>
        </section>

        {/* Local signtool.exe Support */}
        <section className="mt-6 rounded-2xl border border-[#25262B] bg-[#0F1015] p-6 sm:p-8">
          <div className="flex items-center gap-3">
            <Terminal className="h-5 w-5 text-[#36B7C1]" />
            <h2 className="font-display text-2xl font-bold tracking-wide text-[#F4F5F6]">
              {c.localSignTitle}
            </h2>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-[#A8ADB3]">
            {c.localSignText}
          </p>
        </section>

        {/* SHA-256 Digest Verification */}
        <section className="mt-6 rounded-2xl border border-[#235E64] bg-[#142629]/45 p-6 sm:p-7">
          <div className="flex items-start gap-3.5">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#36B7C1]" />
            <div>
              <h2 className="font-display text-2xl font-bold tracking-wide text-[#F4F5F6]">
                {c.verifyTitle}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#D4DEE1]">
                {c.verifyText}
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
