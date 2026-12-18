"use client";

import React, { useEffect, useRef, useState } from "react";
import { Play, Volume2 } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { Locale } from "@/lib/i18n";

type VideoLang = "tr" | "en";

const VIDEO_COPY: Record<
  Locale,
  {
    eyebrow: string;
    heading: string;
    description: string;
    playLabel: string;
    audioLabel: string;
    chapters: { time: number; stamp: string; label: string }[];
  }
> = {
  tr: {
    eyebrow: "VALOTOOLS / TANITIM VİDEOSU",
    heading: "50 SANİYEDE VALOTOOLS v1.2.8",
    description:
      "Otomatik ajan kilitleme, her ajana özel skin profilleri, 5v5 canlı maç cephaneliği ve sıfır bellek müdahaleli yerel mimariyi tek videoda izleyin.",
    playLabel: "Tanıtım Videosunu Oynat",
    audioLabel: "Video Dili",
    chapters: [
      { time: 0, stamp: "0:00", label: "Açılış" },
      { time: 7.5, stamp: "0:07", label: "Ajan Seçimi" },
      { time: 15.4, stamp: "0:15", label: "Ajan Skinleri" },
      { time: 24.2, stamp: "0:24", label: "Oyuncu Skinleri" },
      { time: 32.4, stamp: "0:32", label: "Güvenlik & 4 Dil" },
    ],
  },
  en: {
    eyebrow: "VALOTOOLS / OFFICIAL TRAILER",
    heading: "VALOTOOLS v1.2.8 IN 50 SECONDS",
    description:
      "Watch instant agent locking, per-agent skin presets, live 5v5 match loadouts, and zero-memory local safety in action.",
    playLabel: "Play Official Trailer",
    audioLabel: "Video Audio",
    chapters: [
      { time: 0, stamp: "0:00", label: "Intro" },
      { time: 7.4, stamp: "0:07", label: "Agent Select" },
      { time: 15.5, stamp: "0:15", label: "Agent Loadouts" },
      { time: 24.7, stamp: "0:24", label: "Player Skins" },
      { time: 33.3, stamp: "0:33", label: "Safety & 4 Languages" },
    ],
  },
  de: {
    eyebrow: "VALOTOOLS / OFFIZIELLER TRAILER",
    heading: "VALOTOOLS v1.2.8 IN 50 SEKUNDEN",
    description:
      "Erlebe automatisches Agenten-Locking, Agenten-Loadouts, Live-5v5-Spieler-Skins und 100 % lokale Sicherheit im Überblick.",
    playLabel: "Trailer abspielen",
    audioLabel: "Videosprache",
    chapters: [
      { time: 0, stamp: "0:00", label: "Intro" },
      { time: 7.4, stamp: "0:07", label: "Agentenauswahl" },
      { time: 15.5, stamp: "0:15", label: "Agenten-Loadouts" },
      { time: 24.7, stamp: "0:24", label: "Spieler-Skins" },
      { time: 33.3, stamp: "0:33", label: "Sicherheit & 4 Sprachen" },
    ],
  },
  ru: {
    eyebrow: "VALOTOOLS / ОФИЦИАЛЬНЫЙ ТРЕЙЛЕР",
    heading: "VALOTOOLS v1.2.8 ЗА 50 СЕКУНД",
    description:
      "Смотрите автовыбор агента, профили скинов агентов, скины игроков 5v5 в матче и локальную безопасность в одном ролике.",
    playLabel: "Смотреть трейлер",
    audioLabel: "Язык видео",
    chapters: [
      { time: 0, stamp: "0:00", label: "Вступление" },
      { time: 7.4, stamp: "0:07", label: "Выбор агента" },
      { time: 15.5, stamp: "0:15", label: "Снаряжение агентов" },
      { time: 24.7, stamp: "0:24", label: "Скины игроков" },
      { time: 33.3, stamp: "0:33", label: "Безопасность и 4 языка" },
    ],
  },
};

export function PromoVideoSection() {
  const { locale } = useLanguage();
  const copy = VIDEO_COPY[locale];

  const [videoLang, setVideoLang] = useState<VideoLang>(
    locale === "tr" ? "tr" : "en"
  );
  const [hasStarted, setHasStarted] = useState(false);
  const [activeChapter, setActiveChapter] = useState(0);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  // Sync default video language when site language changes (before playback starts)
  useEffect(() => {
    setVideoLang(locale === "tr" ? "tr" : "en");
    setHasStarted(false);
    setActiveChapter(0);
  }, [locale]);

  const videoSrc =
    videoLang === "tr"
      ? "/videos/valotools-promo-tr.mp4"
      : "/videos/valotools-promo-en.mp4";
  const posterSrc =
    videoLang === "tr"
      ? "/videos/promo-poster-tr.jpg"
      : "/videos/promo-poster-en.jpg";

  const handlePlayOverlay = () => {
    setHasStarted(true);
    if (videoRef.current) {
      videoRef.current.play().catch(() => {});
    }
  };

  const handleJumpChapter = (time: number, idx: number) => {
    setActiveChapter(idx);
    setHasStarted(true);
    if (videoRef.current) {
      videoRef.current.currentTime = time;
      videoRef.current.play().catch(() => {});
    }
  };

  const handleSwitchVideoLang = (nextLang: VideoLang) => {
    if (nextLang === videoLang) return;
    setVideoLang(nextLang);
    setHasStarted(false);
    setActiveChapter(0);
  };

  const handleTimeUpdate = () => {
    const t = videoRef.current?.currentTime ?? 0;
    let currentIdx = 0;
    copy.chapters.forEach((ch, idx) => {
      if (t >= ch.time - 0.3) currentIdx = idx;
    });
    setActiveChapter(currentIdx);
  };

  return (
    <section
      id="video"
      className="scroll-mt-20 border-b border-[#181A20] bg-[#07090C] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header Row */}
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <div className="text-xs font-bold tracking-[0.18em] text-[#36B7C1]">
              {copy.eyebrow}
            </div>
            <h2 className="mt-2 font-display text-4xl font-bold tracking-wide text-[#F4F5F6] uppercase sm:text-5xl">
              {copy.heading}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#85878D]">
              {copy.description}
            </p>
          </div>

          {/* Video Audio Language Switcher */}
          <div className="flex items-center gap-2.5 self-start rounded-xl border border-[#252830] bg-[#0F1116] px-3 py-2 sm:self-end">
            <Volume2 className="h-4 w-4 text-[#36B7C1]" />
            <span className="text-xs font-semibold text-[#85878D]">
              {copy.audioLabel}:
            </span>
            <div className="flex items-center rounded-lg border border-[#292B30] bg-[#08090B] p-0.5">
              <button
                type="button"
                onClick={() => handleSwitchVideoLang("tr")}
                className={`cursor-pointer rounded-md px-2.5 py-1 text-[11px] font-bold transition-colors ${
                  videoLang === "tr"
                    ? "bg-[#183237] text-[#DBFAFC]"
                    : "text-[#85878D] hover:text-[#F4F5F6]"
                }`}
              >
                TR
              </button>
              <button
                type="button"
                onClick={() => handleSwitchVideoLang("en")}
                className={`cursor-pointer rounded-md px-2.5 py-1 text-[11px] font-bold transition-colors ${
                  videoLang === "en"
                    ? "bg-[#183237] text-[#DBFAFC]"
                    : "text-[#85878D] hover:text-[#F4F5F6]"
                }`}
              >
                EN
              </button>
            </div>
          </div>
        </div>

        {/* Video Cinema Frame */}
        <div className="relative mt-9 overflow-hidden rounded-2xl border border-[#28666B]/60 bg-[#040507] shadow-[0_30px_90px_-15px_rgba(0,0,0,0.88),0_0_65px_-15px_rgba(54,183,193,0.22)]">
          <div className="relative aspect-video w-full bg-[#040507]">
            <video
              key={videoSrc}
              ref={videoRef}
              src={videoSrc}
              poster={posterSrc}
              controls={hasStarted}
              playsInline
              preload="metadata"
              onPlay={() => setHasStarted(true)}
              onTimeUpdate={handleTimeUpdate}
              className="h-full w-full object-cover"
            />

            {/* Custom Glowing Play Overlay before start */}
            {!hasStarted && (
              <button
                type="button"
                onClick={handlePlayOverlay}
                aria-label={copy.playLabel}
                className="group absolute inset-0 flex cursor-pointer flex-col items-center justify-center bg-[#040507]/35 transition-colors duration-200 hover:bg-[#040507]/20"
              >
                <div className="flex h-20 w-20 items-center justify-center rounded-full border border-[#60C5CD]/70 bg-[#142629]/90 text-[#DBFAFC] shadow-[0_0_50px_rgba(54,183,193,0.5)] backdrop-blur-md transition-transform duration-200 group-hover:scale-110 group-hover:bg-[#36B7C1] group-hover:text-[#040507]">
                  <Play className="ml-1 h-8 w-8 fill-current" />
                </div>
                <span className="mt-4 rounded-full border border-[#28666B] bg-[#0B1215]/90 px-4 py-1.5 text-xs font-bold tracking-wider text-[#DBFAFC] uppercase backdrop-blur-md">
                  {copy.playLabel}
                </span>
              </button>
            )}
          </div>
        </div>

        {/* Clickable Feature Chapter Pills */}
        <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-5">
          {copy.chapters.map((ch, idx) => {
            const isActive = hasStarted && activeChapter === idx;
            return (
              <button
                key={ch.stamp}
                type="button"
                onClick={() => handleJumpChapter(ch.time, idx)}
                className={`flex cursor-pointer items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left transition-all ${
                  isActive
                    ? "border-[#36B7C1] bg-[#142629] text-[#DBFAFC]"
                    : "border-[#22252C] bg-[#0F1015] text-[#A8ADB3] hover:border-[#346C73] hover:bg-[#131C20]"
                }`}
              >
                <span className="truncate text-xs font-semibold">{ch.label}</span>
                <span className="shrink-0 font-mono text-[10.5px] font-bold text-[#36B7C1]">
                  {ch.stamp}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
