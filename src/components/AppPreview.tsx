"use client";

import React, { useMemo, useState } from "react";
import { ValoToolsLogo } from "@/components/Navbar";
import { useLanguage } from "@/components/LanguageProvider";
import {
  DEFAULT_SELECTED_PLAYER_ID,
  LIVE_MATCH_MAP,
  LIVE_MATCH_PLAYERS,
  SnapshotMatchPlayer,
  SnapshotWeaponSlot,
} from "@/lib/liveMatchSnapshot";

type AppTab = "agents" | "loadouts" | "messages";
type RoleKey = "ALL" | "Duelist" | "Initiator" | "Controller" | "Sentinel";

interface DemoAgent {
  uuid: string;
  name: string;
  roleKey: Exclude<RoleKey, "ALL">;
  roleTr: string;
  owned: boolean;
}

const DEMO_AGENTS: DemoAgent[] = [
  {
    uuid: "add6443a-41bd-e414-f6ad-e58d267f4e95",
    name: "Jett",
    roleKey: "Duelist",
    roleTr: "Düellocu",
    owned: true,
  },
  {
    uuid: "a3bfb853-43b2-7238-a4f1-ad90e9e46bcc",
    name: "Reyna",
    roleKey: "Duelist",
    roleTr: "Düellocu",
    owned: true,
  },
  {
    uuid: "f94c3b30-42be-e959-889c-5aa313dba261",
    name: "Raze",
    roleKey: "Duelist",
    roleTr: "Düellocu",
    owned: true,
  },
  {
    uuid: "eb93336a-449b-9c1b-0a54-a891f7921d69",
    name: "Phoenix",
    roleKey: "Duelist",
    roleTr: "Düellocu",
    owned: true,
  },
  {
    uuid: "7f94d92c-4234-0a36-9646-3a87eb8b5c89",
    name: "Yoru",
    roleKey: "Duelist",
    roleTr: "Düellocu",
    owned: true,
  },
  {
    uuid: "8e253930-4c05-31dd-1b6c-968525494517",
    name: "Omen",
    roleKey: "Controller",
    roleTr: "Kontrol Uzmanı",
    owned: true,
  },
  {
    uuid: "1dbf2edd-4729-0984-3115-daa5eed44993",
    name: "Clove",
    roleKey: "Controller",
    roleTr: "Kontrol Uzmanı",
    owned: true,
  },
  {
    uuid: "9f0d8ba9-4140-b941-57d3-a7ad57c6b417",
    name: "Brimstone",
    roleKey: "Controller",
    roleTr: "Kontrol Uzmanı",
    owned: true,
  },
  {
    uuid: "707eab51-4836-f488-046a-cda6bf494859",
    name: "Viper",
    roleKey: "Controller",
    roleTr: "Kontrol Uzmanı",
    owned: true,
  },
  {
    uuid: "320b2a48-4d9b-a075-30f1-1f93a9b638fa",
    name: "Sova",
    roleKey: "Initiator",
    roleTr: "Öncü",
    owned: true,
  },
  {
    uuid: "dade69b4-4f5a-8528-247b-219e5a1facd6",
    name: "Fade",
    roleKey: "Initiator",
    roleTr: "Öncü",
    owned: true,
  },
  {
    uuid: "e370fa57-4757-3604-3648-499e1f642d3f",
    name: "Gekko",
    roleKey: "Initiator",
    roleTr: "Öncü",
    owned: true,
  },
  {
    uuid: "569fdd95-4d10-43ab-ca70-79becc718b46",
    name: "Sage",
    roleKey: "Sentinel",
    roleTr: "Gözcü",
    owned: true,
  },
  {
    uuid: "22697a3d-45bf-8dd7-4fec-84a9e28c69d7",
    name: "Chamber",
    roleKey: "Sentinel",
    roleTr: "Gözcü",
    owned: true,
  },
  {
    uuid: "1e58de9c-4950-5125-93e9-a0aee9f98746",
    name: "Killjoy",
    roleKey: "Sentinel",
    roleTr: "Gözcü",
    owned: true,
  },
  {
    uuid: "efba5359-4016-a1e5-7626-b1ae76895940",
    name: "Vyse",
    roleKey: "Sentinel",
    roleTr: "Gözcü",
    owned: false,
  },
];

interface DemoConversation {
  id: string;
  initials: string;
  displayName: string;
  subtitle: string;
  unread: number;
  messages: {
    id: string;
    sender: string;
    time: string;
    body: string;
    outgoing: boolean;
  }[];
}

const DEMO_CONVERSATIONS: DemoConversation[] = [
  {
    id: "c1",
    initials: "T1",
    displayName: "Takım Arkadaşı",
    subtitle: "Birebir mesajlaşma",
    unread: 2,
    messages: [
      {
        id: "m1",
        sender: "Takım Arkadaşı",
        time: "16:52",
        body: "Haven maçı bittiğinde tekrar girelim mi? Smoke'lar hazırdı.",
        outgoing: false,
      },
      {
        id: "m2",
        sender: "Sen",
        time: "16:53",
        body: "Olur, ValoTools üzerinden Jett izlemeyi açtım bile, lobiye geliyorum.",
        outgoing: true,
      },
      {
        id: "m3",
        sender: "Takım Arkadaşı",
        time: "16:54",
        body: "Süper, Oyuncu Skinleri sekmesinden maçtaki skinlere de bakabiliyoruz.",
        outgoing: false,
      },
    ],
  },
  {
    id: "c2",
    initials: "GS",
    displayName: "Grup sohbeti",
    subtitle: "Grup sohbeti • 5 katılımcı",
    unread: 0,
    messages: [
      {
        id: "m4",
        sender: "Sova",
        time: "16:48",
        body: "C Long için görüş oku atacağım, Jett dash hazır olsun.",
        outgoing: false,
      },
      {
        id: "m5",
        sender: "Sen",
        time: "16:49",
        body: "Tamamdır, smoke iner inmez giriyorum.",
        outgoing: true,
      },
    ],
  },
];

function formatAgentLabel(name: string) {
  if (!name) return "Ajan";
  return name.charAt(0).toUpperCase() + name.slice(1).toLowerCase();
}

function WeaponTile({ slot }: { slot: SnapshotWeaponSlot }) {
  const hasBuddy = Boolean(slot.buddyImage);

  return (
    <div className="group relative overflow-visible">
      {/* ArsenalDarkToolTip on Hover */}
      <div className="pointer-events-none invisible absolute bottom-full left-1/2 z-30 mb-1.5 w-max max-w-[230px] -translate-x-1/2 rounded-lg border border-[#235E64] bg-[#14161A] px-2.5 py-1.5 opacity-0 shadow-xl transition-all duration-150 group-hover:visible group-hover:opacity-100">
        <div className="text-[9px] font-bold tracking-wider text-[#36B7C1]">
          {slot.weaponLabel}
        </div>
        <div className="mt-0.5 text-[11px] leading-snug font-semibold text-[#F4F5F6]">
          {slot.skinName || slot.weaponLabel}
        </div>
        <div className="mt-0.5 text-[9.5px] text-[#85878D]">
          {hasBuddy ? `Uğur: ${slot.buddyName}` : "Uğur takılı değil"}
        </div>
      </div>

      {/* Tile Surface matching Dashboard.xaml ArsenalWeaponTemplate */}
      <div className="relative flex h-[68px] flex-col justify-between overflow-hidden rounded-[4px] border border-[#292B30] bg-[#17181D] p-1.5 transition-all duration-150 group-hover:border-[#36B7C1] group-hover:bg-[#142629]">
        {/* Ambient Glow */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(40,105,109,0.34),transparent_72%)] opacity-30 transition-opacity duration-150 group-hover:opacity-90" />

        {/* Top-left Skin Name Pill */}
        <div className="relative z-10 flex items-start justify-between gap-1">
          {slot.isCustomSkin ? (
            <span className="max-w-[92%] truncate rounded-[4px] border border-[#235E64] bg-[#142629]/90 px-1.5 py-0.5 text-[8.5px] font-semibold text-[#DBFAFC] transition-opacity">
              {slot.skinName}
            </span>
          ) : (
            <span className="px-1 text-[8.5px] text-transparent select-none">
              •
            </span>
          )}
        </div>

        {/* Center Real Weapon Skin Render */}
        {slot.skinImage && (
          <div className="pointer-events-none absolute inset-x-3 top-3.5 bottom-3.5 flex items-center justify-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={slot.skinImage}
              alt={slot.skinName}
              loading="lazy"
              className="max-h-full max-w-full object-contain drop-shadow-[0_4px_8px_rgba(0,0,0,0.55)] transition-transform duration-200 group-hover:scale-[1.055]"
            />
          </div>
        )}

        {/* Gun Buddy Render (Bottom-Right matching BuddyArt) */}
        {slot.buddyImage && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={slot.buddyImage}
            alt={slot.buddyName}
            loading="lazy"
            className="pointer-events-none absolute right-1.5 bottom-1.5 z-10 h-7 w-7 object-contain drop-shadow-[0_2px_4px_rgba(0,0,0,0.75)]"
          />
        )}

        {/* Bottom Weapon Label + Decorative Ticks */}
        <div className="relative z-10 mt-auto">
          <div className="truncate pr-8 pl-0.5 text-[9px] font-semibold tracking-wide text-[#85878D] group-hover:text-[#C9D2D5]">
            {slot.weaponLabel}
          </div>
          <div className="mt-0.5 grid grid-cols-[1fr_22px_1fr] items-center px-0.5">
            <span className="h-[1.5px] bg-[#383B43]/75 transition-colors group-hover:bg-[#36B7C1]" />
            <span />
            <span className="h-[1.5px] bg-[#383B43]/75 transition-colors group-hover:bg-[#36B7C1]" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function AppPreview() {
  const { release } = useLanguage();
  // Open directly on "loadouts" ("Oyuncu Skinleri") so the live match skins are immediately visible,
  // while keeping all 3 tabs clickable!
  const [activeTab, setActiveTab] = useState<AppTab>("loadouts");
  const [selectedAgent, setSelectedAgent] = useState<DemoAgent>(DEMO_AGENTS[0]);
  const [roleFilter, setRoleFilter] = useState<RoleKey>("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [isMonitoring, setIsMonitoring] = useState(false);
  const [discordRpc, setDiscordRpc] = useState(true);
  const [updateStatus, setUpdateStatus] = useState<string>(
    "Güncellemeleri kontrol edebilirsin."
  );

  const initialPlayer =
    LIVE_MATCH_PLAYERS.find((p) => p.id === DEFAULT_SELECTED_PLAYER_ID) ??
    LIVE_MATCH_PLAYERS[0];

  const [selectedPlayer, setSelectedPlayer] =
    useState<SnapshotMatchPlayer>(initialPlayer);
  const [selectedConv, setSelectedConv] = useState<DemoConversation>(
    DEMO_CONVERSATIONS[0]
  );

  const filteredAgents = useMemo(() => {
    return DEMO_AGENTS.filter((agent) => {
      const matchesRole = roleFilter === "ALL" || agent.roleKey === roleFilter;
      const matchesQuery =
        !searchQuery.trim() ||
        agent.name.toLowerCase().includes(searchQuery.trim().toLowerCase());
      return matchesRole && matchesQuery;
    });
  }, [roleFilter, searchQuery]);

  const blueTeam = useMemo(
    () => LIVE_MATCH_PLAYERS.filter((p) => p.team === "BLUE"),
    []
  );
  const redTeam = useMemo(
    () => LIVE_MATCH_PLAYERS.filter((p) => p.team === "RED"),
    []
  );

  const handleCheckUpdate = () => {
    setUpdateStatus(`SHA-256 doğrulandı • v${release.version} güncel.`);
  };

  return (
    <div className="mx-auto w-full max-w-6xl">
      {/* Outer WPF Window Frame matching Dashboard.xaml (#08090B) */}
      <div className="overflow-hidden rounded-2xl border border-[#252830] bg-[#08090B] shadow-[0_30px_90px_-15px_rgba(0,0,0,0.85),0_0_55px_-12px_rgba(54,183,193,0.18)]">
        {/* Windows 11 Dark Titlebar */}
        <div className="flex h-9 items-center justify-between border-b border-[#181A20] bg-[#060709] px-4 select-none">
          <div className="flex items-center gap-2">
            <ValoToolsLogo className="h-4 w-4" />
            <span className="text-xs font-medium text-[#A8ADB3]">
              ValoTools
            </span>
          </div>
          <div className="flex items-center gap-3 text-[#696C74]">
            <span className="text-xs">─</span>
            <span className="text-[10px]">▢</span>
            <span className="text-xs">✕</span>
          </div>
        </div>

        {/* Main WPF Grid: Fixed window height across all tabs */}
        <div className="grid grid-cols-1 lg:h-[756px] lg:grid-cols-[215px_1fr] lg:grid-rows-[minmax(0,1fr)]">
          {/* LEFT SIDEBAR */}
          <aside className="flex min-h-0 flex-col justify-between border-b border-[#1C1D21] p-4 lg:border-r lg:border-b-0">
            <div>
              {/* App Identity */}
              <div className="flex items-center gap-2.5 pb-4">
                <ValoToolsLogo className="h-9 w-9 shrink-0" />
                <div>
                  <div className="font-display text-lg leading-none font-bold tracking-wide text-[#F4F5F6]">
                    VALOTOOLS
                  </div>
                  <div className="mt-1 text-[9px] font-semibold tracking-wider text-[#85878D]">
                    LOCAL CLIENT
                  </div>
                </div>
              </div>

              <div className="h-px bg-[#292B30]" />

              <div className="mt-4 mb-2.5 px-2.5 text-[10px] font-semibold tracking-wider text-[#696C74]">
                KONTROL
              </div>

              {/* Navigation Buttons */}
              <div className="grid grid-cols-3 gap-1.5 lg:flex lg:flex-col">
                <button
                  type="button"
                  onClick={() => setActiveTab("agents")}
                  className={`flex min-w-0 cursor-pointer items-center justify-center gap-1.5 rounded-lg border px-2 py-2.5 text-left text-[11px] font-semibold transition-all lg:justify-start lg:gap-2.5 lg:px-3 lg:text-xs ${
                    activeTab === "agents"
                      ? "border-[#235E64] bg-[#142629] text-[#F4F5F6]"
                      : "border-transparent bg-transparent text-[#A8ADB3] hover:bg-[#121419]"
                  }`}
                >
                  <span
                    className={
                      activeTab === "agents"
                        ? "shrink-0 text-sm text-[#36B7C1]"
                        : "shrink-0 text-sm text-[#8A9196]"
                    }
                  >
                    ◈
                  </span>
                  <span className="truncate">Ajan seçimi</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab("loadouts")}
                  className={`flex min-w-0 cursor-pointer items-center justify-center gap-1.5 rounded-lg border px-2 py-2.5 text-left text-[11px] font-semibold transition-all lg:justify-start lg:gap-2.5 lg:px-3 lg:text-xs ${
                    activeTab === "loadouts"
                      ? "border-[#235E64] bg-[#142629] text-[#F4F5F6]"
                      : "border-transparent bg-transparent text-[#A8ADB3] hover:bg-[#121419]"
                  }`}
                >
                  <span
                    className={
                      activeTab === "loadouts"
                        ? "shrink-0 text-sm text-[#36B7C1]"
                        : "shrink-0 text-sm text-[#8A9196]"
                    }
                  >
                    ▤
                  </span>
                  <span className="truncate">Oyuncu Skinleri</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab("messages")}
                  className={`flex min-w-0 cursor-pointer items-center justify-center gap-1.5 rounded-lg border px-2 py-2.5 text-left text-[11px] font-semibold transition-all lg:justify-start lg:gap-2.5 lg:px-3 lg:text-xs ${
                    activeTab === "messages"
                      ? "border-[#235E64] bg-[#142629] text-[#F4F5F6]"
                      : "border-transparent bg-transparent text-[#A8ADB3] hover:bg-[#121419]"
                  }`}
                >
                  <span
                    className={
                      activeTab === "messages"
                        ? "shrink-0 text-sm text-[#36B7C1]"
                        : "shrink-0 text-sm text-[#8A9196]"
                    }
                  >
                    ✉
                  </span>
                  <span className="truncate">Mesaj Geçmişi</span>
                </button>
              </div>
            </div>

            {/* Bottom Cards: Update Card & Connection Card */}
            <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
              {/* Update Card */}
              <div className="rounded-[13px] border border-[#28666B] bg-[#142124] p-3">
                <div className="flex items-center justify-between">
                  <span className="text-[9px] font-bold tracking-wider text-[#83D8DE]">
                    MEVCUT SÜRÜM
                  </span>
                  <span className="font-display text-base font-bold text-[#F4F5F6]">
                    v{release.version}
                  </span>
                </div>
                <p className="my-2 text-[10px] leading-snug text-[#9DB5B7]">
                  {updateStatus}
                </p>
                <button
                  type="button"
                  onClick={handleCheckUpdate}
                  className="w-full cursor-pointer rounded-[7px] bg-[#24686E] py-1.5 text-[9px] font-bold tracking-wider text-[#F4F5F6] transition-colors hover:bg-[#31848B]"
                >
                  GÜNCELLEMEYİ KONTROL ET
                </button>
              </div>

              {/* Connection & Discord RPC Card */}
              <div className="rounded-[13px] border border-[#282A30] bg-[#111216] p-3">
                <div className="text-[9px] font-semibold tracking-wider text-[#75777E]">
                  BAĞLANTI
                </div>
                <div className="mt-2 flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#36B7C1] shadow-[0_0_8px_#36B7C1]" />
                  <span className="text-[10px] font-semibold text-[#DBFAFC]">
                    MAÇ AKTİF
                  </span>
                </div>
                <div className="mt-1 pl-4 text-[10px] text-[#9BA1A8]">
                  VALORANT oturumu bağlı
                </div>

                <div className="my-2.5 h-px bg-[#282A30]" />

                <div className="flex items-center justify-between">
                  <span className="text-[9px] font-semibold text-[#85878D]">
                    DISCORD RPC
                  </span>
                  <button
                    type="button"
                    onClick={() => setDiscordRpc((v) => !v)}
                    aria-label="Toggle Discord RPC"
                    className={`relative h-6 w-11 cursor-pointer rounded-full border transition-colors ${
                      discordRpc
                        ? "border-[#3B929A] bg-[#183237]"
                        : "border-[#383D45] bg-[#25292F]"
                    }`}
                  >
                    <span
                      className={`absolute top-0.5 left-0.5 h-4.5 w-4.5 rounded-full bg-[#E8ECEF] transition-transform ${
                        discordRpc ? "translate-x-5 bg-[#83D8DE]" : "translate-x-0"
                      }`}
                    />
                  </button>
                </div>
                <div className="mt-1.5 flex items-center gap-2">
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      discordRpc ? "bg-[#36B7C1]" : "bg-[#777A82]"
                    }`}
                  />
                  <span className="truncate text-[9px] text-[#85878D]">
                    {discordRpc
                      ? `${formatAgentLabel(LIVE_MATCH_MAP)} • ${formatAgentLabel(selectedPlayer.agentName)}`
                      : "Rich Presence kapalı"}
                  </span>
                </div>
              </div>
            </div>
          </aside>

          {/* RIGHT STAGE (#040507 rounded-[17px]) — Fixed height on mobile & desktop */}
          <div className="m-2.5 flex h-[640px] min-h-0 flex-col justify-between overflow-hidden rounded-[17px] border border-[#1C1D21] bg-[#040507] sm:h-[690px] lg:h-auto">
            {/* TAB 1: AJAN SEÇİMİ */}
            {activeTab === "agents" && (
              <>
                {/* Top Header */}
                <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-b border-[#15171C] px-6 py-4">
                  <div>
                    <div className="text-[10px] font-semibold tracking-wider text-[#85878D]">
                      VALOTOOLS / AGENTS
                    </div>
                    <h3 className="font-display text-3xl font-bold tracking-wide text-[#F4F5F6]">
                      Ajan kontrolü
                    </h3>
                  </div>

                  <div className="flex items-center gap-2.5 rounded-full border border-[#303238] bg-[#14161A] px-3.5 py-1.5">
                    <span className="relative flex h-2.5 w-2.5">
                      {isMonitoring && (
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#36B7C1] opacity-75" />
                      )}
                      <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#36B7C1]" />
                    </span>
                    <span className="text-[11px] font-semibold text-[#F4F5F6]">
                      {isMonitoring ? "PREGAME İZLENİYOR" : "OTURUM HAZIR"}
                    </span>
                  </div>
                </div>

                {/* Middle Grid: Selected Agent Profile + Agent Catalog */}
                <div className="grid min-h-0 flex-1 grid-cols-1 gap-5 overflow-y-auto p-6 md:grid-cols-[260px_1fr] md:overflow-hidden">
                  {/* Selected Agent Card */}
                  <div className="relative flex min-h-0 flex-col justify-between overflow-hidden rounded-[15px] border border-[#2C3035] bg-linear-to-br from-[#14191C] via-[#0F1116] to-[#102024] p-5">
                    <div className="relative z-10 flex items-center justify-between">
                      <span className="text-[10px] font-semibold tracking-wider text-[#85878D]">
                        AKTİF AJAN
                      </span>
                      <span className="text-[9px] font-semibold text-[#686B72]">
                        01 / PROFILE
                      </span>
                    </div>

                    {/* Portrait / Radial Glow + Watermark */}
                    <div className="relative my-4 flex h-48 items-center justify-center">
                      <div className="pointer-events-none absolute h-44 w-44 rounded-full bg-[radial-gradient(circle,rgba(40,105,109,0.52)_0%,rgba(21,53,57,0.25)_55%,transparent_100%)]" />
                      <span className="pointer-events-none absolute font-display text-[150px] leading-none font-bold text-[#203337]/45 select-none">
                        V
                      </span>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={`https://media.valorant-api.com/agents/${selectedAgent.uuid}/displayicon.png`}
                        alt={selectedAgent.name}
                        className="relative z-10 h-36 w-36 rounded-2xl border border-[#2B585E]/50 bg-[#101C20]/60 object-contain p-2 shadow-lg transition-transform duration-300"
                      />
                    </div>

                    <div className="relative z-10">
                      <div className="text-[11px] font-bold tracking-wider text-[#36B7C1] uppercase">
                        {selectedAgent.roleTr}
                      </div>
                      <div className="font-display text-4xl font-bold tracking-wide text-[#F4F5F6] uppercase">
                        {selectedAgent.name}
                      </div>
                      <p className="mt-1 text-[11px] text-[#85878D]">
                        Maç bulunduğunda seçtiğin ajan kilitlenir.
                      </p>
                    </div>
                  </div>

                  {/* Right Column: Search, Role Chips, Agent Wrap Grid */}
                  <div className="flex min-h-0 flex-col">
                    <div className="flex items-end justify-between">
                      <div>
                        <div className="font-display text-2xl font-bold text-[#F4F5F6]">
                          Ajanlar
                        </div>
                        <div className="text-xs text-[#85878D]">
                          Oynamak istediğin ajanı seç.
                        </div>
                      </div>
                      <span className="text-[11px] font-bold text-[#85878D]">
                        {filteredAgents.length} AJAN
                      </span>
                    </div>

                    {/* Search Input */}
                    <div className="mt-3 flex h-10 items-center rounded-[10px] border border-[#2B2D33] bg-[#16171C] px-3">
                      <span className="mr-2.5 text-base text-[#36B7C1]">⌕</span>
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Ajan ara..."
                        className="w-full bg-transparent text-xs text-[#F4F5F6] placeholder-[#777A82] focus:outline-none"
                      />
                    </div>

                    {/* Role Filter Chips */}
                    <div className="mt-2.5 grid grid-cols-5 gap-1.5">
                      {(
                        [
                          { key: "ALL", label: "TÜMÜ" },
                          { key: "Duelist", label: "DÜELLOCU" },
                          { key: "Initiator", label: "ÖNCÜ" },
                          { key: "Controller", label: "KONTROL" },
                          { key: "Sentinel", label: "GÖZCÜ" },
                        ] as { key: RoleKey; label: string }[]
                      ).map((chip) => (
                        <button
                          key={chip.key}
                          type="button"
                          onClick={() => setRoleFilter(chip.key)}
                          className={`cursor-pointer rounded-[7px] border py-1.5 text-[10px] font-semibold transition-colors ${
                            roleFilter === chip.key
                              ? "border-[#3B929A] bg-[#183237] text-[#DBFAFC]"
                              : "border-[#30343A] bg-[#17191E] text-[#A7ADB4] hover:border-[#48747A] hover:bg-[#1E292D]"
                          }`}
                        >
                          {chip.label}
                        </button>
                      ))}
                    </div>

                    {/* Scrollable Agent Cards */}
                    <div className="mt-2.5 min-h-0 flex-1 overflow-y-auto rounded-[14px] border border-[#25262B] bg-[#0F1015] p-3">
                      <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-4 xl:grid-cols-5">
                        {filteredAgents.map((agent) => {
                          const isSelected = selectedAgent.uuid === agent.uuid;
                          return (
                            <button
                              key={agent.uuid}
                              type="button"
                              disabled={!agent.owned}
                              onClick={() => agent.owned && setSelectedAgent(agent)}
                              className={`group relative flex flex-col items-center rounded-[11px] border p-2.5 transition-all duration-150 ${
                                !agent.owned
                                  ? "cursor-not-allowed border-[#292B30] bg-[#17181D] opacity-55"
                                  : isSelected
                                  ? "cursor-pointer border-[#36B7C1] bg-[#142629] shadow-[0_0_18px_rgba(54,183,193,0.16)]"
                                  : "cursor-pointer border-[#292B30] bg-[#17181D] hover:scale-[1.04] hover:border-[#3B929A]"
                              }`}
                            >
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img
                                src={`https://media.valorant-api.com/agents/${agent.uuid}/displayicon.png`}
                                alt={agent.name}
                                loading="lazy"
                                className="h-14 w-14 rounded-lg object-contain"
                              />
                              <span className="mt-1.5 text-xs font-bold text-[#F4F5F6]">
                                {agent.name}
                              </span>
                              <span className="truncate text-[9px] text-[#85878D]">
                                {agent.roleTr}
                              </span>

                              {!agent.owned && (
                                <div className="absolute inset-1 flex flex-col items-center justify-center rounded-lg bg-[#0A0B0E]/85">
                                  <span className="text-sm">🔒</span>
                                  <span className="mt-0.5 text-[8px] font-bold text-[#D4D5D8]">
                                    KİLİTLİ
                                  </span>
                                </div>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bottom Monitoring Bar */}
                <div className="relative shrink-0 overflow-hidden border-t border-[#25262B] bg-[#0F1015] px-6 py-4">
                  {isMonitoring && (
                    <div className="animate-activity-line absolute top-0 left-0 h-[2px] w-48 bg-[#36B7C1]" />
                  )}
                  <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                    <div>
                      <div className="text-[11px] font-bold tracking-wider text-[#36B7C1]">
                        BÖLGE • EU (GLZ OTURUMUNDAN OTOMATİK ALGILANDI)
                      </div>
                      <div className="mt-1 text-xs text-[#85878D]">
                        {isMonitoring
                          ? `${selectedAgent.name} için ajan seçim ekranı bekleniyor...`
                          : `${selectedAgent.name} seçildi. İzlemeyi başlattığında maç girişinde otomatik kilitlenir.`}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setIsMonitoring((v) => !v)}
                      className={`cursor-pointer rounded-full px-6 py-3 text-xs font-bold tracking-wider transition-all duration-150 hover:scale-[1.03] ${
                        isMonitoring
                          ? "border border-[#E46B75] bg-[#281A1E] text-[#FFD7DA]"
                          : "bg-[#36B7C1] text-[#040507]"
                      }`}
                    >
                      {isMonitoring
                        ? "İZLEMEYİ DURDUR"
                        : "İZLEMEYİ BAŞLAT  →"}
                    </button>
                  </div>
                </div>
              </>
            )}

            {/* TAB 2: OYUNCU SKİNLERİ (LIVE MATCH ANONYMIZED DATA) */}
            {activeTab === "loadouts" && (
              <div className="flex min-h-0 flex-1 flex-col">
                {/* Header */}
                <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-b border-[#15171C] px-6 py-4">
                  <div>
                    <div className="text-[10px] font-semibold tracking-wider text-[#85878D]">
                      VALOTOOLS / OYUNCU SKİNLERİ
                    </div>
                    <h3 className="font-display text-3xl font-bold tracking-wide text-[#F4F5F6]">
                      Oyuncu Skinleri
                    </h3>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    {/* Selected Agent Header Badge (Player Name Hidden) */}
                    <div
                      className={`flex items-center gap-2 rounded-full border px-3 py-1 ${
                        selectedPlayer.team === "BLUE"
                          ? "border-[#235E64] bg-[#142629]"
                          : "border-[#493034] bg-[#25191C]"
                      }`}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={selectedPlayer.agentIconUrl}
                        alt={selectedPlayer.agentName}
                        className="h-5 w-5 rounded-full object-cover"
                      />
                      <span className="text-[11px] font-semibold text-[#F4F5F6]">
                        {formatAgentLabel(selectedPlayer.agentName)}
                      </span>
                      <span
                        className={`text-[10px] font-bold ${
                          selectedPlayer.team === "BLUE"
                            ? "text-[#83D8DE]"
                            : "text-[#EB8888]"
                        }`}
                      >
                        {selectedPlayer.team}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 rounded-full border border-[#303238] bg-[#14161A] px-3.5 py-1.5">
                      <span className="h-2 w-2 rounded-full bg-[#36B7C1]" />
                      <span className="text-[10px] font-semibold text-[#C9D2D5]">
                        Aktif Maç • {formatAgentLabel(LIVE_MATCH_MAP)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* BLUE & RED Team Rows (5v5 Anonymized — Agent Names Only) */}
                <div className="shrink-0 space-y-1.5 px-6 pt-3">
                  {/* BLUE Row */}
                  <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-[58px_1fr]">
                    <div className="flex items-center justify-center rounded-lg border border-[#235E64] bg-[#142629] py-1 font-display text-xs font-bold tracking-wider text-[#83D8DE]">
                      BLUE
                    </div>
                    <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-5">
                      {blueTeam.map((p) => {
                        const active = selectedPlayer.id === p.id;
                        return (
                          <button
                            key={p.id}
                            type="button"
                            onClick={() => setSelectedPlayer(p)}
                            className={`flex cursor-pointer items-center gap-2 rounded-lg border px-2 py-1.5 text-left transition-colors ${
                              active
                                ? "border-[#36B7C1] bg-[#142629]"
                                : "border-[#292B30] bg-[#17181D] hover:border-[#3B929A] hover:bg-[#1B2528]"
                            }`}
                          >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={p.agentIconUrl}
                              alt={p.agentName}
                              className="h-6.5 w-6.5 shrink-0 rounded-[6px] border border-[#235E64] bg-[#142629] object-cover"
                            />
                            <div className="min-w-0">
                              <div className="truncate text-[11px] font-semibold text-[#F4F5F6]">
                                {formatAgentLabel(p.agentName)}
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* RED Row */}
                  <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-[58px_1fr]">
                    <div className="flex items-center justify-center rounded-lg border border-[#493034] bg-[#25191C] py-1 font-display text-xs font-bold tracking-wider text-[#EB8888]">
                      RED
                    </div>
                    <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-5">
                      {redTeam.map((p) => {
                        const active = selectedPlayer.id === p.id;
                        return (
                          <button
                            key={p.id}
                            type="button"
                            onClick={() => setSelectedPlayer(p)}
                            className={`flex cursor-pointer items-center gap-2 rounded-lg border px-2 py-1.5 text-left transition-colors ${
                              active
                                ? "border-[#E46B75] bg-[#281A1E]"
                                : "border-[#292B30] bg-[#17181D] hover:border-[#7A424A] hover:bg-[#22191C]"
                            }`}
                          >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={p.agentIconUrl}
                              alt={p.agentName}
                              className="h-6.5 w-6.5 shrink-0 rounded-[6px] border border-[#493034] bg-[#25191C] object-cover"
                            />
                            <div className="min-w-0">
                              <div className="truncate text-[11px] font-semibold text-[#F4F5F6]">
                                {formatAgentLabel(p.agentName)}
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* 4-Column VALORANT Arsenal Grid matching Dashboard.xaml */}
                <div className="relative m-6 mt-3 min-h-0 flex-1 overflow-x-hidden overflow-y-auto rounded-[14px] border border-[#25262B] bg-[#0F1015] p-3.5">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {/* Column 1: BEYLİK SİLAHLAR */}
                    <div className="space-y-1.5">
                      <div className="pb-0.5 text-center font-display text-[17px] font-bold tracking-wide text-[#F4F5F6]">
                        BEYLİK SİLAHLAR
                      </div>
                      {selectedPlayer.arsenal.sidearms.map((slot) => (
                        <WeaponTile key={slot.weaponLabel} slot={slot} />
                      ))}
                    </div>

                    {/* Column 2: HAFİF MAKİNELİLER / POMPALI TÜFEKLER / YAKIN DÖVÜŞ SİLAHI */}
                    <div className="space-y-1.5">
                      <div className="pb-0.5 text-center font-display text-[17px] font-bold tracking-wide text-[#F4F5F6]">
                        HAFİF MAKİNELİLER
                      </div>
                      {selectedPlayer.arsenal.smgs.map((slot) => (
                        <WeaponTile key={slot.weaponLabel} slot={slot} />
                      ))}

                      <div className="pt-1.5 pb-0.5 text-center font-display text-[17px] font-bold tracking-wide text-[#F4F5F6]">
                        POMPALI TÜFEKLER
                      </div>
                      {selectedPlayer.arsenal.shotguns.map((slot) => (
                        <WeaponTile key={slot.weaponLabel} slot={slot} />
                      ))}

                      <div className="pt-1.5 pb-0.5 text-center font-display text-[17px] font-bold tracking-wide text-[#F4F5F6]">
                        YAKIN DÖVÜŞ SİLAHI
                      </div>
                      {selectedPlayer.arsenal.melee.map((slot) => (
                        <WeaponTile key={slot.weaponLabel} slot={slot} />
                      ))}
                    </div>

                    {/* Column 3: TÜFEKLER */}
                    <div className="space-y-1.5">
                      <div className="pb-0.5 text-center font-display text-[17px] font-bold tracking-wide text-[#F4F5F6]">
                        TÜFEKLER
                      </div>
                      {selectedPlayer.arsenal.rifles.map((slot) => (
                        <WeaponTile key={slot.weaponLabel} slot={slot} />
                      ))}
                    </div>

                    {/* Column 4: KESKİN NİŞANCI TÜFEKLERİ / MAKİNELİ TÜFEKLER */}
                    <div className="space-y-1.5">
                      <div className="pb-0.5 text-center font-display text-[17px] font-bold tracking-wide text-[#F4F5F6]">
                        KESKİN NİŞANCI TÜFEKLERİ
                      </div>
                      {selectedPlayer.arsenal.snipers.map((slot) => (
                        <WeaponTile key={slot.weaponLabel} slot={slot} />
                      ))}

                      <div className="pt-1.5 pb-0.5 text-center font-display text-[17px] font-bold tracking-wide text-[#F4F5F6]">
                        MAKİNELİ TÜFEKLER
                      </div>
                      {selectedPlayer.arsenal.heavies.map((slot) => (
                        <WeaponTile key={slot.weaponLabel} slot={slot} />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 3: MESAJ GEÇMİŞİ */}
            {activeTab === "messages" && (
              <div className="flex min-h-0 flex-1 flex-col">
                {/* Header */}
                <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-b border-[#15171C] px-6 py-4">
                  <div>
                    <div className="text-[10px] font-semibold tracking-wider text-[#85878D]">
                      VALOTOOLS / MESAJLAR
                    </div>
                    <h3 className="font-display text-3xl font-bold tracking-wide text-[#F4F5F6]">
                      Mesaj Geçmişi
                    </h3>
                  </div>

                  <div className="flex items-center gap-2 rounded-full border border-[#303238] bg-[#14161A] px-3.5 py-1.5">
                    <span className="h-2 w-2 rounded-full bg-[#36B7C1]" />
                    <span className="text-[10px] font-semibold text-[#C9D2D5]">
                      127.0.0.1 • Yalnızca Bellekte (Kaydedilmez)
                    </span>
                  </div>
                </div>

                {/* Split View: Conversations + Chat Thread */}
                <div className="grid min-h-0 flex-1 grid-cols-1 gap-5 overflow-y-auto p-6 md:grid-cols-[270px_1fr] md:overflow-hidden">
                  {/* Left: Conversations */}
                  <div className="flex min-h-0 flex-col overflow-y-auto rounded-[15px] border border-[#2C3035] bg-linear-to-br from-[#14191C] via-[#0F1116] to-[#102024] p-4">
                    <div className="mb-3 flex items-center justify-between">
                      <span className="text-[10px] font-semibold tracking-wider text-[#85878D]">
                        GÖRÜŞMELER
                      </span>
                      <span className="rounded-md border border-[#343941] bg-[#181B20] px-2 py-0.5 text-[9.5px] font-semibold text-[#D4DEE1]">
                        ↻ YENİLE
                      </span>
                    </div>

                    <div className="space-y-2">
                      {DEMO_CONVERSATIONS.map((conv) => {
                        const active = selectedConv.id === conv.id;
                        return (
                          <button
                            key={conv.id}
                            type="button"
                            onClick={() => setSelectedConv(conv)}
                            className={`flex w-full cursor-pointer items-center gap-2.5 rounded-[10px] border p-2.5 text-left transition-colors ${
                              active
                                ? "border-[#347A80] bg-[#183237]"
                                : "border-[#252D32] bg-[#11161A] hover:border-[#31585D]"
                            }`}
                          >
                            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#31585D] bg-[#1C3438] font-display text-sm font-bold text-[#9CE4E8]">
                              {conv.initials}
                            </div>
                            <div className="min-w-0 flex-1">
                              <div className="truncate text-[11px] font-semibold text-[#E8ECEF]">
                                {conv.displayName}
                              </div>
                              <div className="truncate text-[9px] text-[#777F86]">
                                {conv.subtitle}
                              </div>
                            </div>
                            {conv.unread > 0 && (
                              <span className="rounded-full bg-[#235E64] px-2 py-0.5 text-[9px] font-bold text-[#E9FFFF]">
                                {conv.unread}
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Right: Selected Conversation Thread */}
                  <div className="flex min-h-0 flex-col justify-between overflow-hidden rounded-[14px] border border-[#25262B] bg-[#0F1015] p-5">
                    <div className="flex min-h-0 flex-1 flex-col">
                      <div className="mb-4 flex shrink-0 items-end justify-between border-b border-[#1C1E24] pb-3">
                        <div>
                          <div className="text-[10px] font-semibold tracking-wider text-[#85878D]">
                            KONUŞMA
                          </div>
                          <div className="font-display text-2xl font-bold text-[#F4F5F6]">
                            {selectedConv.displayName}
                          </div>
                        </div>
                        <span className="text-[10px] text-[#747B82]">
                          GET /chat/v6/messages (Yerel Oturum)
                        </span>
                      </div>

                      <div className="min-h-0 flex-1 space-y-2.5 overflow-y-auto">
                        {selectedConv.messages.map((msg) => (
                          <div
                            key={msg.id}
                            className={`flex ${
                              msg.outgoing ? "justify-end" : "justify-start"
                            }`}
                          >
                            <div
                              className={`max-w-md rounded-xl border px-3.5 py-2.5 ${
                                msg.outgoing
                                  ? "border-[#28595E] bg-[#183237]"
                                  : "border-[#2A3037] bg-[#171B20]"
                              }`}
                            >
                              <div className="mb-1 flex items-center justify-between gap-4">
                                <span
                                  className={`text-[10px] font-bold ${
                                    msg.outgoing
                                      ? "text-[#A5E5E8]"
                                      : "text-[#79C9D0]"
                                  }`}
                                >
                                  {msg.sender}
                                </span>
                                <span className="text-[9px] text-[#737A82]">
                                  {msg.time}
                                </span>
                              </div>
                              <p className="text-xs leading-relaxed text-[#E5E8EA]">
                                {msg.body}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="mt-6 rounded-lg border border-[#1E2528] bg-[#12161A] px-3 py-2 text-[10.5px] text-[#85878D]">
                      Mesaj içerikleri yalnızca bir konuşmayı seçtiğinizde yerel Riot Client&apos;tan okunur; diske kaydedilmez veya dışarı aktarılmaz.
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
