"use client";

import React, { useMemo, useState } from "react";
import { ValoToolsLogo } from "@/components/Navbar";
import { useLanguage } from "@/components/LanguageProvider";
import { Locale, SUPPORTED_LOCALES } from "@/lib/i18n";
import {
  DEFAULT_SELECTED_PLAYER_ID,
  LIVE_MATCH_MAP,
  LIVE_MATCH_PLAYERS,
  SnapshotArsenal,
  SnapshotMatchPlayer,
  SnapshotWeaponSlot,
} from "@/lib/liveMatchSnapshot";

type AppTab = "agents" | "agentLoadouts" | "loadouts" | "messages";
type RoleKey = "ALL" | "Duelist" | "Initiator" | "Controller" | "Sentinel";

interface DemoAgent {
  uuid: string;
  name: string;
  roleKey: Exclude<RoleKey, "ALL">;
  owned: boolean;
}

const DEMO_AGENTS: DemoAgent[] = [
  { uuid: "add6443a-41bd-e414-f6ad-e58d267f4e95", name: "Jett", roleKey: "Duelist", owned: true },
  { uuid: "22697a3d-45bf-8dd7-4fec-84a9e28c69d7", name: "Chamber", roleKey: "Sentinel", owned: true },
  { uuid: "1dbf2edd-4729-0984-3115-daa5eed44993", name: "Clove", roleKey: "Controller", owned: true },
  { uuid: "a3bfb853-43b2-7238-a4f1-ad90e9e46bcc", name: "Reyna", roleKey: "Duelist", owned: true },
  { uuid: "f94c3b30-42be-e959-889c-5aa313dba261", name: "Raze", roleKey: "Duelist", owned: true },
  { uuid: "eb93336a-449b-9c1b-0a54-a891f7921d69", name: "Phoenix", roleKey: "Duelist", owned: true },
  { uuid: "7f94d92c-4234-0a36-9646-3a87eb8b5c89", name: "Yoru", roleKey: "Duelist", owned: true },
  { uuid: "8e253930-4c05-31dd-1b6c-968525494517", name: "Omen", roleKey: "Controller", owned: true },
  { uuid: "9f0d8ba9-4140-b941-57d3-a7ad57c6b417", name: "Brimstone", roleKey: "Controller", owned: true },
  { uuid: "707eab51-4836-f488-046a-cda6bf494859", name: "Viper", roleKey: "Controller", owned: true },
  { uuid: "320b2a48-4d9b-a075-30f1-1f93a9b638fa", name: "Sova", roleKey: "Initiator", owned: true },
  { uuid: "dade69b4-4f5a-8528-247b-219e5a1facd6", name: "Fade", roleKey: "Initiator", owned: true },
  { uuid: "e370fa57-4757-3604-3648-499e1f642d3f", name: "Gekko", roleKey: "Initiator", owned: true },
  { uuid: "569fdd95-4d10-43ab-ca70-79becc718b46", name: "Sage", roleKey: "Sentinel", owned: true },
  { uuid: "1e58de9c-4950-5125-93e9-a0aee9f98746", name: "Killjoy", roleKey: "Sentinel", owned: true },
  { uuid: "efba5359-4016-a1e5-7626-b1ae76895940", name: "Vyse", roleKey: "Sentinel", owned: false },
];

// Exact UI strings mirrored from Services/Loc.cs across TR, EN, DE, RU
const APP_UI = {
  tr: {
    subtitle: "LOCAL CLIENT",
    control: "KONTROL",
    langHeader: "DİL",
    navAgents: "Ajan seçimi",
    navAgentLoadouts: "Ajan Skinleri",
    navSkins: "Oyuncu Skinleri",
    navMessages: "Mesaj Geçmişi",
    curVer: "MEVCUT SÜRÜM",
    updHint: "Güncellemeleri kontrol edebilirsin.",
    updOk: "En güncel sürümü kullanıyorsun.",
    updBtn: "GÜNCELLEMEYİ KONTROL ET",
    connHeader: "BAĞLANTI",
    connActive: "VALORANT ALGILANDI",
    connSub: "VALORANT oturumu bağlı",
    rpcOff: "Rich Presence kapalı",
    agentsBc: "VALOTOOLS  /  AJANLAR",
    agentsTitle: "Ajan kontrolü",
    activeAgent: "AKTİF AJAN",
    lockHint: "Maç bulunduğunda seçtiğin ajan kilitlenir.",
    catalogTitle: "Ajanlar",
    catalogSub: "Oynamak istediğin ajanı seç.",
    agentsCount: "AJAN",
    searchAgent: "Ajan ara...",
    roleAll: "TÜMÜ",
    roleDuelist: "DÜELLOCU",
    roleInitiator: "ÖNCÜ",
    roleController: "KONTROL",
    roleSentinel: "GÖZCÜ",
    roleTitles: {
      Duelist: "Düellocu",
      Initiator: "Öncü",
      Controller: "Kontrol Uzmanı",
      Sentinel: "Gözcü",
    },
    locked: "KİLİTLİ",
    statusReady: "HAZIR",
    statusWatching: "İZLENİYOR",
    regionAuto: "BÖLGE  •  EU (OTOMATİK ALGILANDI)",
    detailReady: "Ajanını seç ve izlemeyi başlat. Bölge otomatik algılanır.",
    detailWatching: "Ajan seçimi ekranı bekleniyor...",
    btnStart: "İZLEMEYİ BAŞLAT  →",
    btnStop: "İZLEMEYİ DURDUR  ■",
    loadoutBc: "VALOTOOLS  /  AJAN SKİNLERİ",
    loadoutTitle: "Ajan Skinleri",
    autoApply: "OTOMATİK UYGULA",
    presetProfiles: "AJAN PROFİLLERİ",
    presetBadge: "PROFİL",
    savedSummary: (n: number) => `${n} kayıtlı ajan profili`,
    customCount: (n: number) =>
      n > 0
        ? `${n} silah bu ajan için özelleştirildi`
        : "Henüz özel skin atanmadı • Silaha tıkla veya oyundakini kaydet",
    btnCapture: "OYUNDAKİNİ KAYDET",
    btnApplyNow: "ŞİMDİ UYGULA",
    btnReset: "SIFIRLA",
    toastCaptured: (a: string) => `${a} için oyundaki dizilim kaydedildi`,
    toastApplied: (a: string) => `${a} skin profili oyuna uygulandı`,
    toastReset: (a: string) => `${a} skin profili sıfırlandı`,
    pickerOwned: (n: number) => `SAHİP OLUNAN SKİNLER (${n})`,
    pickerBuddy: "SİLAH UĞURU",
    buddyNone: "Uğur takma (Kaldır)",
    btnAssign: "BU SİLAHA ATA",
    btnClearWeapon: "ATAMAYI KALDIR",
    btnClose: "KAPAT",
    clickToEdit: "Düzenlemek için tıkla",
    skinsBc: "VALOTOOLS  /  OYUNCU SKİNLERİ",
    skinsTitle: "Oyuncu Skinleri",
    matchActive: "Maç aktif • 10 oyuncu",
    catSidearms: "BEYLİK SİLAHLAR",
    catSmgs: "HAFİF MAKİNELİLER",
    catShotguns: "POMPALI TÜFEKLER",
    catMelee: "YAKIN DÖVÜŞ SİLAHI",
    catRifles: "TÜFEKLER",
    catSnipers: "KESKİN NİŞANCI TÜFEKLERİ",
    catHeavies: "MAKİNELİ TÜFEKLER",
    buddyFmt: (b: string) => (b ? `Uğur: ${b}` : "Uğur takılı değil"),
    chatBc: "VALOTOOLS  /  MESAJLAR",
    chatTitle: "Mesaj Geçmişi",
    chatMemBadge: "127.0.0.1 • Yalnızca Bellekte",
    chatListHeader: "GÖRÜŞMELER",
    btnRefresh: "YENİLE",
    chatThreadHeader: "KONUŞMA",
    chatFooterNote:
      "Mesaj içerikleri yalnızca bir konuşmayı seçtiğinizde yerel Riot Client'tan okunur; diske kaydedilmez.",
  },
  en: {
    subtitle: "LOCAL CLIENT",
    control: "CONTROL",
    langHeader: "LANGUAGE",
    navAgents: "Agent Select",
    navAgentLoadouts: "Agent Loadouts",
    navSkins: "Player Skins",
    navMessages: "Chat History",
    curVer: "CURRENT VERSION",
    updHint: "You can check for updates.",
    updOk: "You are using the latest version.",
    updBtn: "CHECK FOR UPDATES",
    connHeader: "CONNECTION",
    connActive: "VALORANT DETECTED",
    connSub: "VALORANT session active",
    rpcOff: "Rich Presence disabled",
    agentsBc: "VALOTOOLS  /  AGENTS",
    agentsTitle: "Agent Control",
    activeAgent: "ACTIVE AGENT",
    lockHint: "Your selected agent will be locked when a match is found.",
    catalogTitle: "Agents",
    catalogSub: "Select the agent you want to play.",
    agentsCount: "AGENTS",
    searchAgent: "Search agent...",
    roleAll: "ALL",
    roleDuelist: "DUELIST",
    roleInitiator: "INITIATOR",
    roleController: "CONTROLLER",
    roleSentinel: "SENTINEL",
    roleTitles: {
      Duelist: "Duelist",
      Initiator: "Initiator",
      Controller: "Controller",
      Sentinel: "Sentinel",
    },
    locked: "LOCKED",
    statusReady: "READY",
    statusWatching: "MONITORING",
    regionAuto: "REGION  •  EU (AUTO-DETECTED)",
    detailReady: "Select your agent and start monitoring. Region is detected automatically.",
    detailWatching: "Waiting for agent select screen...",
    btnStart: "START MONITORING  →",
    btnStop: "STOP MONITORING  ■",
    loadoutBc: "VALOTOOLS  /  AGENT LOADOUTS",
    loadoutTitle: "Agent Loadouts",
    autoApply: "AUTO-APPLY",
    presetProfiles: "AGENT PROFILES",
    presetBadge: "PRESET",
    savedSummary: (n: number) => `${n} saved agent presets`,
    customCount: (n: number) =>
      n > 0
        ? `${n} weapons customized for this agent`
        : "No custom skins assigned yet • Click a weapon or save in-game loadout",
    btnCapture: "SAVE IN-GAME",
    btnApplyNow: "APPLY NOW",
    btnReset: "RESET",
    toastCaptured: (a: string) => `Saved in-game loadout for ${a}`,
    toastApplied: (a: string) => `Applied ${a} skin preset to game`,
    toastReset: (a: string) => `Reset ${a} skin preset`,
    pickerOwned: (n: number) => `OWNED SKINS (${n})`,
    pickerBuddy: "GUN BUDDY",
    buddyNone: "No buddy (Remove)",
    btnAssign: "ASSIGN TO WEAPON",
    btnClearWeapon: "CLEAR OVERRIDE",
    btnClose: "CLOSE",
    clickToEdit: "Click to customize",
    skinsBc: "VALOTOOLS  /  PLAYER SKINS",
    skinsTitle: "Player Skins",
    matchActive: "Match active • 10 players",
    catSidearms: "SIDEARMS",
    catSmgs: "SMGS",
    catShotguns: "SHOTGUNS",
    catMelee: "MELEE",
    catRifles: "RIFLES",
    catSnipers: "SNIPER RIFLES",
    catHeavies: "MACHINE GUNS",
    buddyFmt: (b: string) => (b ? `Buddy: ${b}` : "No gun buddy equipped"),
    chatBc: "VALOTOOLS  /  MESSAGES",
    chatTitle: "Chat History",
    chatMemBadge: "127.0.0.1 • In-Memory Only",
    chatListHeader: "CONVERSATIONS",
    btnRefresh: "REFRESH",
    chatThreadHeader: "CONVERSATION",
    chatFooterNote:
      "Messages are fetched from your local Riot Client only when selected and stay strictly in memory.",
  },
  de: {
    subtitle: "LOKALER CLIENT",
    control: "STEUERUNG",
    langHeader: "SPRACHE",
    navAgents: "Agentenauswahl",
    navAgentLoadouts: "Agenten-Loadouts",
    navSkins: "Spieler-Skins",
    navMessages: "Chatverlauf",
    curVer: "AKTUELLE VERSION",
    updHint: "Du kannst nach Updates suchen.",
    updOk: "Du verwendest die neueste Version.",
    updBtn: "NACH UPDATES SUCHEN",
    connHeader: "VERBINDUNG",
    connActive: "VALORANT ERKANNT",
    connSub: "VALORANT-Sitzung verbunden",
    rpcOff: "Rich Presence deaktiviert",
    agentsBc: "VALOTOOLS  /  AGENTEN",
    agentsTitle: "Agentensteuerung",
    activeAgent: "AKTIVER AGENT",
    lockHint: "Dein gewählter Agent wird eingeloggt, sobald ein Match gefunden wird.",
    catalogTitle: "Agenten",
    catalogSub: "Wähle den Agenten aus, den du spielen möchtest.",
    agentsCount: "AGENTEN",
    searchAgent: "Agent suchen...",
    roleAll: "ALLE",
    roleDuelist: "DUELLANT",
    roleInitiator: "INITIATOR",
    roleController: "TAKTIKER",
    roleSentinel: "WÄCHTER",
    roleTitles: {
      Duelist: "Duellant",
      Initiator: "Initiator",
      Controller: "Taktiker",
      Sentinel: "Wächter",
    },
    locked: "GESPERRT",
    statusReady: "BEREIT",
    statusWatching: "ÜBERWACHUNG",
    regionAuto: "REGION  •  EU (AUTOMATISCH ERKANNT)",
    detailReady: "Wähle deinen Agenten und starte die Überwachung.",
    detailWatching: "Warte auf den Agentenauswahl-Bildschirm...",
    btnStart: "ÜBERWACHUNG STARTEN  →",
    btnStop: "ÜBERWACHUNG STOPPEN  ■",
    loadoutBc: "VALOTOOLS  /  AGENTEN-LOADOUTS",
    loadoutTitle: "Agenten-Loadouts",
    autoApply: "AUTO-ANWENDEN",
    presetProfiles: "AGENTENPROFILE",
    presetBadge: "PROFIL",
    savedSummary: (n: number) => `${n} gespeicherte Profile`,
    customCount: (n: number) =>
      n > 0
        ? `${n} Waffen für diesen Agenten angepasst`
        : "Noch keine Skins zugewiesen • Waffe anklicken oder In-Game-Loadout speichern",
    btnCapture: "IN-GAME SPEICHERN",
    btnApplyNow: "JETZT ANWENDEN",
    btnReset: "ZURÜCKSETZEN",
    toastCaptured: (a: string) => `Aktives Loadout für ${a} gespeichert`,
    toastApplied: (a: string) => `Skin-Profil für ${a} angewendet`,
    toastReset: (a: string) => `Skin-Profil für ${a} zurückgesetzt`,
    pickerOwned: (n: number) => `FREIGESCHALTETE SKINS (${n})`,
    pickerBuddy: "WAFFENTALISMAN",
    buddyNone: "Kein Talisman (Entfernen)",
    btnAssign: "WAFFE ZUWEISEN",
    btnClearWeapon: "ZUWEISUNG LÖSCHEN",
    btnClose: "SCHLIESSEN",
    clickToEdit: "Klicken zum Anpassen",
    skinsBc: "VALOTOOLS  /  SPIELER-SKINS",
    skinsTitle: "Spieler-Skins",
    matchActive: "Match aktiv • 10 Spieler",
    catSidearms: "SEITENWAFFEN",
    catSmgs: "MASCHINENPISTOLEN",
    catShotguns: "SCHROTFLINTEN",
    catMelee: "NAHKAMPF",
    catRifles: "GEWEHRE",
    catSnipers: "PRÄZISIONSGEWEHRE",
    catHeavies: "MASCHINENGEWEHRE",
    buddyFmt: (b: string) => (b ? `Talisman: ${b}` : "Kein Talisman ausgerüstet"),
    chatBc: "VALOTOOLS  /  NACHRICHTEN",
    chatTitle: "Chatverlauf",
    chatMemBadge: "127.0.0.1 • Nur im Speicher",
    chatListHeader: "UNTERHALTUNGEN",
    btnRefresh: "NEU LADEN",
    chatThreadHeader: "UNTERHALTUNG",
    chatFooterNote:
      "Nachrichten werden erst nach Auswahl vom lokalen Riot Client gelesen und nicht gespeichert.",
  },
  ru: {
    subtitle: "ЛОКАЛЬНЫЙ КЛИЕНТ",
    control: "УПРАВЛЕНИЕ",
    langHeader: "ЯЗЫК",
    navAgents: "Выбор агента",
    navAgentLoadouts: "Снаряжение агентов",
    navSkins: "Скины игроков",
    navMessages: "История чата",
    curVer: "ТЕКУЩАЯ ВЕРСИЯ",
    updHint: "Можно проверить наличие обновлений.",
    updOk: "У вас установлена последняя версия.",
    updBtn: "ПРОВЕРИТЬ ОБНОВЛЕНИЯ",
    connHeader: "ПОДКЛЮЧЕНИЕ",
    connActive: "VALORANT ОБНАРУЖЕН",
    connSub: "Сессия VALORANT активна",
    rpcOff: "Rich Presence отключён",
    agentsBc: "VALOTOOLS  /  АГЕНТЫ",
    agentsTitle: "Управление агентом",
    activeAgent: "АКТИВНЫЙ АГЕНТ",
    lockHint: "Выбранный агент будет закреплён, когда найдётся матч.",
    catalogTitle: "Агенты",
    catalogSub: "Выберите агента, за которого хотите играть.",
    agentsCount: "АГЕНТОВ",
    searchAgent: "Поиск агента...",
    roleAll: "ВСЕ",
    roleDuelist: "ДУЭЛЯНТ",
    roleInitiator: "ЗАЧИНЩИК",
    roleController: "СПЕЦИАЛИСТ",
    roleSentinel: "СТРАЖ",
    roleTitles: {
      Duelist: "Дуэлянт",
      Initiator: "Зачинщик",
      Controller: "Специалист",
      Sentinel: "Страж",
    },
    locked: "ЗАКРЫТ",
    statusReady: "ГОТОВО",
    statusWatching: "ОТСЛЕЖИВАНИЕ",
    regionAuto: "РЕГИОН  •  EU (АВТООПРЕДЕЛЕНИЕ)",
    detailReady: "Выберите агента и запустите отслеживание.",
    detailWatching: "Ожидание экрана выбора агента...",
    btnStart: "НАЧАТЬ ОТСЛЕЖИВАНИЕ  →",
    btnStop: "ОСТАНОВИТЬ  ■",
    loadoutBc: "VALOTOOLS  /  СНАРЯЖЕНИЕ АГЕНТОВ",
    loadoutTitle: "Снаряжение агентов",
    autoApply: "АВТОПРИМЕНЕНИЕ",
    presetProfiles: "ПРОФИЛИ АГЕНТОВ",
    presetBadge: "ПРОФИЛЬ",
    savedSummary: (n: number) => `Профилей: ${n}`,
    customCount: (n: number) =>
      n > 0
        ? `Настроено оружия: ${n}`
        : "Скины ещё не назначены • Нажмите на оружие или сохраните из игры",
    btnCapture: "СОХРАНИТЬ ИЗ ИГРЫ",
    btnApplyNow: "ПРИМЕНИТЬ",
    btnReset: "СБРОСИТЬ",
    toastCaptured: (a: string) => `Снаряжение из игры сохранено для ${a}`,
    toastApplied: (a: string) => `Профиль скинов ${a} применён`,
    toastReset: (a: string) => `Профиль скинов ${a} сброшен`,
    pickerOwned: (n: number) => `КУПЛЕННЫЕ СКИНЫ (${n})`,
    pickerBuddy: "БРЕЛОК",
    buddyNone: "Без брелока (Убрать)",
    btnAssign: "НАЗНАЧИТЬ",
    btnClearWeapon: "СБРОСИТЬ ОРУЖИЕ",
    btnClose: "ЗАКРЫТЬ",
    clickToEdit: "Нажмите для настройки",
    skinsBc: "VALOTOOLS  /  СКИНЫ ИГРОКОВ",
    skinsTitle: "Скины игроков",
    matchActive: "Матч активен • 10 игроков",
    catSidearms: "ЛИЧНОЕ ОРУЖИЕ",
    catSmgs: "ПИСТОЛЕТЫ-ПУЛЕМЁТЫ",
    catShotguns: "ДРОБОВИКИ",
    catMelee: "ХОЛОДНОЕ ОРУЖИЕ",
    catRifles: "ШТУРМОВЫЕ ВИНТОВКИ",
    catSnipers: "СНАЙПЕРСКИЕ ВИНТОВКИ",
    catHeavies: "ПУЛЕМЁТЫ",
    buddyFmt: (b: string) => (b ? `Брелок: ${b}` : "Брелок не установлен"),
    chatBc: "VALOTOOLS  /  СООБЩЕНИЯ",
    chatTitle: "История чата",
    chatMemBadge: "127.0.0.1 • Только в памяти",
    chatListHeader: "БЕСЕДЫ",
    btnRefresh: "ОБНОВИТЬ",
    chatThreadHeader: "ДИАЛОГ",
    chatFooterNote:
      "Сообщения запрашиваются из локального Riot Client только при выборе беседы и не сохраняются на диск.",
  },
} as const;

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
        body: "Haven maçı bittiğinde tekrar girelim mi? Jett skin profilini hazırladın mı?",
        outgoing: false,
      },
      {
        id: "m2",
        sender: "Sen",
        time: "16:53",
        body: "Evet, Ajan Skinleri'nden Jett için otomatik uygulamayı açtım, lobiye geliyorum.",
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

function cloneArsenal(arsenal: SnapshotArsenal, stripCustom = false): SnapshotArsenal {
  const mapGroup = (slots: SnapshotWeaponSlot[]) =>
    slots.map((s) =>
      stripCustom
        ? {
            ...s,
            skinName: `Standart ${s.weaponLabel}`,
            isCustomSkin: false,
            buddyName: "",
            buddyImage: null,
          }
        : { ...s }
    );
  return {
    sidearms: mapGroup(arsenal.sidearms),
    smgs: mapGroup(arsenal.smgs),
    shotguns: mapGroup(arsenal.shotguns),
    melee: mapGroup(arsenal.melee),
    rifles: mapGroup(arsenal.rifles),
    snipers: mapGroup(arsenal.snipers),
    heavies: mapGroup(arsenal.heavies),
  };
}

function countCustomWeapons(arsenal: SnapshotArsenal): number {
  const all = [
    ...arsenal.sidearms,
    ...arsenal.smgs,
    ...arsenal.shotguns,
    ...arsenal.melee,
    ...arsenal.rifles,
    ...arsenal.snipers,
    ...arsenal.heavies,
  ];
  return all.filter((s) => s.isCustomSkin || Boolean(s.buddyImage)).length;
}

function WeaponTile({
  slot,
  buddyLine,
  editHint,
  onClick,
}: {
  slot: SnapshotWeaponSlot;
  buddyLine: string;
  editHint?: string;
  onClick?: () => void;
}) {
  return (
    <div
      onClick={onClick}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={
        onClick
          ? (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onClick();
              }
            }
          : undefined
      }
      className={`group relative overflow-visible ${onClick ? "cursor-pointer" : ""}`}
    >
      {/* ArsenalDarkToolTip on Hover */}
      <div className="pointer-events-none invisible absolute bottom-full left-1/2 z-30 mb-1.5 w-max max-w-[230px] -translate-x-1/2 rounded-lg border border-[#235E64] bg-[#14161A] px-2.5 py-1.5 opacity-0 shadow-xl transition-all duration-150 group-hover:visible group-hover:opacity-100">
        <div className="text-[9px] font-bold tracking-wider text-[#36B7C1]">
          {slot.weaponLabel}
        </div>
        <div className="mt-0.5 text-[11px] leading-snug font-semibold text-[#F4F5F6]">
          {slot.skinName || slot.weaponLabel}
        </div>
        <div className="mt-0.5 text-[9.5px] text-[#85878D]">{buddyLine}</div>
        {editHint && (
          <div className="mt-1 text-[9px] font-semibold text-[#7AD4DC]">
            {editHint}
          </div>
        )}
      </div>

      {/* Tile Surface matching Dashboard.xaml ArsenalWeaponTemplate */}
      <div
        className={`relative flex h-[66px] flex-col justify-between overflow-hidden rounded-[4px] border bg-[#17181D] p-1.5 transition-all duration-150 group-hover:border-[#36B7C1] group-hover:bg-[#142629] ${
          onClick && slot.isCustomSkin ? "border-[#265A61]" : "border-[#292B30]"
        }`}
      >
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
          <div className="pointer-events-none absolute inset-x-3 top-3 bottom-3 flex items-center justify-center">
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
            className="pointer-events-none absolute right-1.5 bottom-1.5 z-10 h-6.5 w-6.5 object-contain drop-shadow-[0_2px_4px_rgba(0,0,0,0.75)]"
          />
        )}

        {/* Bottom Weapon Label + Decorative Ticks */}
        <div className="relative z-10 mt-auto">
          <div className="truncate pr-8 pl-0.5 text-[8.5px] font-semibold tracking-wide text-[#85878D] group-hover:text-[#C9D2D5]">
            {slot.weaponLabel}
          </div>
          <div className="mt-0.5 grid grid-cols-[1fr_20px_1fr] items-center px-0.5">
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
  const { locale, setLocale, release } = useLanguage();
  const ui = APP_UI[locale];

  // Open on the brand-new v1.2.8 "agentLoadouts" or "loadouts" tab — let's default to "loadouts" or "agentLoadouts"?
  // Having "agentLoadouts" & "loadouts" right beside each other: let's keep "loadouts" or "agentLoadouts"!
  // Let's open on "agentLoadouts" so visitors immediately see the new v1.2.8 Ajan Skinleri editor (with real match skins preloaded for Jett, Chamber, Clove!) and can click Oyuncu Skinleri anytime!
  const [activeTab, setActiveTab] = useState<AppTab>("agentLoadouts");
  const [selectedAgent, setSelectedAgent] = useState<DemoAgent>(DEMO_AGENTS[0]);
  const [roleFilter, setRoleFilter] = useState<RoleKey>("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [isMonitoring, setIsMonitoring] = useState(false);
  const [discordRpc, setDiscordRpc] = useState(true);
  const [updateChecked, setUpdateChecked] = useState(false);

  // Live Match Player Skins state
  const initialPlayer =
    LIVE_MATCH_PLAYERS.find((p) => p.id === DEFAULT_SELECTED_PLAYER_ID) ??
    LIVE_MATCH_PLAYERS[0];
  const [selectedPlayer, setSelectedPlayer] =
    useState<SnapshotMatchPlayer>(initialPlayer);

  // Agent Loadouts (Ajan Skinleri v1.2.8) state: seed Jett, Chamber, Clove with real match presets!
  const [autoApplyLoadout, setAutoApplyLoadout] = useState(true);
  const [selectedLoadoutAgent, setSelectedLoadoutAgent] = useState<DemoAgent>(
    DEMO_AGENTS[0]
  );
  const [agentPresets, setAgentPresets] = useState<
    Record<string, SnapshotArsenal>
  >(() => {
    const initial: Record<string, SnapshotArsenal> = {};
    const jettMatch = LIVE_MATCH_PLAYERS.find((p) => p.id === "blue-1");
    const chamberMatch = LIVE_MATCH_PLAYERS.find((p) => p.id === "blue-2");
    const cloveMatch = LIVE_MATCH_PLAYERS.find((p) => p.id === "red-1");
    if (jettMatch) initial[DEMO_AGENTS[0].uuid] = cloneArsenal(jettMatch.arsenal);
    if (chamberMatch)
      initial[DEMO_AGENTS[1].uuid] = cloneArsenal(chamberMatch.arsenal);
    if (cloveMatch)
      initial[DEMO_AGENTS[2].uuid] = cloneArsenal(cloveMatch.arsenal);
    return initial;
  });
  const [loadoutActionNote, setLoadoutActionNote] = useState<string | null>(
    null
  );

  // Skin & Buddy Picker Modal state for Ajan Skinleri
  const [editingSlot, setEditingSlot] = useState<{
    groupKey: keyof SnapshotArsenal;
    weaponLabel: string;
    current: SnapshotWeaponSlot;
  } | null>(null);
  const [pickerChoiceSkin, setPickerChoiceSkin] = useState<{
    skinName: string;
    skinImage: string | null;
    isCustomSkin: boolean;
  } | null>(null);
  const [pickerChoiceBuddy, setPickerChoiceBuddy] = useState<{
    buddyName: string;
    buddyImage: string | null;
  }>({ buddyName: "", buddyImage: null });

  const [selectedConv, setSelectedConv] = useState<DemoConversation>(
    DEMO_CONVERSATIONS[0]
  );

  // Build catalog of owned skins & buddies per weapon from the match snapshot for the interactive picker
  const skinCatalogByWeapon = useMemo(() => {
    const byWeapon = new Map<
      string,
      { skinName: string; skinImage: string | null; isCustomSkin: boolean }[]
    >();
    const buddiesMap = new Map<
      string,
      { buddyName: string; buddyImage: string }
    >();

    for (const p of LIVE_MATCH_PLAYERS) {
      const allSlots = [
        ...p.arsenal.sidearms,
        ...p.arsenal.smgs,
        ...p.arsenal.shotguns,
        ...p.arsenal.melee,
        ...p.arsenal.rifles,
        ...p.arsenal.snipers,
        ...p.arsenal.heavies,
      ];
      for (const s of allSlots) {
        const list = byWeapon.get(s.weaponLabel) ?? [];
        if (!list.some((x) => x.skinName === s.skinName)) {
          list.push({
            skinName: s.skinName,
            skinImage: s.skinImage,
            isCustomSkin: s.isCustomSkin,
          });
        }
        byWeapon.set(s.weaponLabel, list);
        if (s.buddyName && s.buddyImage && !buddiesMap.has(s.buddyName)) {
          buddiesMap.set(s.buddyName, {
            buddyName: s.buddyName,
            buddyImage: s.buddyImage,
          });
        }
      }
    }
    return {
      byWeapon,
      buddies: Array.from(buddiesMap.values()),
    };
  }, []);

  const baseDefaultArsenal = useMemo(
    () => cloneArsenal(LIVE_MATCH_PLAYERS[0].arsenal, true),
    []
  );

  const currentAgentArsenal =
    agentPresets[selectedLoadoutAgent.uuid] ?? baseDefaultArsenal;
  const savedPresetsCount = useMemo(
    () =>
      Object.values(agentPresets).filter((a) => countCustomWeapons(a) > 0)
        .length,
    [agentPresets]
  );
  const currentAgentCustomCount = countCustomWeapons(currentAgentArsenal);

  const openWeaponPicker = (
    groupKey: keyof SnapshotArsenal,
    slot: SnapshotWeaponSlot
  ) => {
    setEditingSlot({ groupKey, weaponLabel: slot.weaponLabel, current: slot });
    setPickerChoiceSkin({
      skinName: slot.skinName,
      skinImage: slot.skinImage,
      isCustomSkin: slot.isCustomSkin,
    });
    setPickerChoiceBuddy({
      buddyName: slot.buddyName,
      buddyImage: slot.buddyImage,
    });
  };

  const handleAssignWeaponOverride = () => {
    if (!editingSlot || !pickerChoiceSkin) return;
    setAgentPresets((prev) => {
      const base = cloneArsenal(
        prev[selectedLoadoutAgent.uuid] ?? baseDefaultArsenal
      );
      base[editingSlot.groupKey] = base[editingSlot.groupKey].map((s) =>
        s.weaponLabel === editingSlot.weaponLabel
          ? {
              ...s,
              skinName: pickerChoiceSkin.skinName,
              skinImage: pickerChoiceSkin.skinImage ?? s.skinImage,
              isCustomSkin: pickerChoiceSkin.isCustomSkin,
              buddyName: pickerChoiceBuddy.buddyName,
              buddyImage: pickerChoiceBuddy.buddyImage,
            }
          : s
      );
      return { ...prev, [selectedLoadoutAgent.uuid]: base };
    });
    setEditingSlot(null);
  };

  const handleClearWeaponOverride = () => {
    if (!editingSlot) return;
    setAgentPresets((prev) => {
      const base = cloneArsenal(
        prev[selectedLoadoutAgent.uuid] ?? baseDefaultArsenal
      );
      base[editingSlot.groupKey] = base[editingSlot.groupKey].map((s) =>
        s.weaponLabel === editingSlot.weaponLabel
          ? {
              ...s,
              skinName: `Standart ${s.weaponLabel}`,
              isCustomSkin: false,
              buddyName: "",
              buddyImage: null,
            }
          : s
      );
      return { ...prev, [selectedLoadoutAgent.uuid]: base };
    });
    setEditingSlot(null);
  };

  const handleCaptureInGame = () => {
    const source = cloneArsenal(selectedPlayer.arsenal);
    setAgentPresets((prev) => ({
      ...prev,
      [selectedLoadoutAgent.uuid]: source,
    }));
    setLoadoutActionNote(ui.toastCaptured(selectedLoadoutAgent.name));
  };

  const handleApplyPresetNow = () => {
    setLoadoutActionNote(ui.toastApplied(selectedLoadoutAgent.name));
  };

  const handleResetPreset = () => {
    setAgentPresets((prev) => {
      const next = { ...prev };
      delete next[selectedLoadoutAgent.uuid];
      return next;
    });
    setLoadoutActionNote(ui.toastReset(selectedLoadoutAgent.name));
  };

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

  return (
    <div className="mx-auto w-full max-w-6xl">
      {/* Outer WPF Window Frame matching Dashboard.xaml v1.2.8 (#08090B + custom #060709 WindowChrome titlebar) */}
      <div className="overflow-hidden rounded-2xl border border-[#252830] bg-[#08090B] shadow-[0_30px_90px_-15px_rgba(0,0,0,0.85),0_0_55px_-12px_rgba(54,183,193,0.18)]">
        {/* Custom Dark Titlebar matching Dashboard.xaml WindowChrome */}
        <div className="flex h-9 items-center justify-between border-b border-[#181A20] bg-[#060709] pl-3.5 select-none">
          <div className="flex items-center gap-2">
            <ValoToolsLogo className="h-4 w-4" />
            <span className="text-xs font-medium text-[#A8ADB3]">
              ValoTools
            </span>
          </div>
          <div className="flex h-full items-center text-[#696C74]">
            <span className="flex h-full w-11 items-center justify-center text-xs transition-colors hover:bg-[#14171D] hover:text-[#F4F5F6]">
              ─
            </span>
            <span className="flex h-full w-11 items-center justify-center text-[10px] transition-colors hover:bg-[#14171D] hover:text-[#F4F5F6]">
              ▢
            </span>
            <span className="flex h-full w-11.5 items-center justify-center text-xs transition-colors hover:bg-[#C42B1C] hover:text-white">
              ✕
            </span>
          </div>
        </div>

        {/* Main WPF Grid: Fixed window height across all 4 tabs */}
        <div className="grid grid-cols-1 lg:h-[768px] lg:grid-cols-[215px_1fr] lg:grid-rows-[minmax(0,1fr)]">
          {/* LEFT SIDEBAR */}
          <aside className="flex min-h-0 flex-col justify-between border-b border-[#1C1D21] p-4 lg:border-r lg:border-b-0">
            <div>
              {/* App Identity */}
              <div className="flex items-center gap-2.5 pb-3.5">
                <ValoToolsLogo className="h-9 w-9 shrink-0" />
                <div>
                  <div className="font-display text-lg leading-none font-bold tracking-wide text-[#F4F5F6]">
                    VALOTOOLS
                  </div>
                  <div className="mt-1 text-[9px] font-semibold tracking-wider text-[#85878D]">
                    {ui.subtitle}
                  </div>
                </div>
              </div>

              <div className="h-px bg-[#292B30]" />

              <div className="mt-3.5 mb-2 px-2.5 text-[10px] font-semibold tracking-wider text-[#696C74]">
                {ui.control}
              </div>

              {/* 4 Navigation Buttons matching Dashboard.xaml v1.2.8 */}
              <div className="grid grid-cols-2 gap-1 sm:grid-cols-4 lg:flex lg:flex-col">
                {(
                  [
                    { id: "agents", icon: "◈", label: ui.navAgents },
                    { id: "agentLoadouts", icon: "✦", label: ui.navAgentLoadouts },
                    { id: "loadouts", icon: "▤", label: ui.navSkins },
                    { id: "messages", icon: "✉", label: ui.navMessages },
                  ] as { id: AppTab; icon: string; label: string }[]
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex min-w-0 cursor-pointer items-center justify-center gap-1.5 rounded-lg border px-2 py-2 text-left text-[11px] font-semibold transition-all lg:justify-start lg:gap-2.5 lg:px-3 lg:text-xs ${
                      activeTab === tab.id
                        ? "border-[#235E64] bg-[#142629] text-[#F4F5F6]"
                        : "border-transparent bg-transparent text-[#A8ADB3] hover:bg-[#121419]"
                    }`}
                  >
                    <span
                      className={
                        activeTab === tab.id
                          ? "shrink-0 text-sm text-[#36B7C1]"
                          : "shrink-0 text-sm text-[#8A9196]"
                      }
                    >
                      {tab.icon}
                    </span>
                    <span className="truncate">{tab.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Bottom Cards: Language Selector + Update Card + Connection Card */}
            <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-3 lg:grid-cols-1">
              {/* NEW v1.2.8 Language Selector Card (TR | EN | DE | RU) */}
              <div className="rounded-[12px] border border-[#282A30] bg-[#111216] px-2.5 py-2">
                <div className="mb-1.5 px-0.5 text-[9px] font-semibold tracking-wider text-[#75777E]">
                  {ui.langHeader}
                </div>
                <div className="grid grid-cols-4 gap-1">
                  {SUPPORTED_LOCALES.map((lang: Locale) => (
                    <button
                      key={lang}
                      type="button"
                      onClick={() => setLocale(lang)}
                      className={`cursor-pointer rounded-[6px] border py-1 text-[9.5px] font-bold uppercase transition-colors ${
                        locale === lang
                          ? "border-[#36B7C1] bg-[#183237] text-[#DBFAFC]"
                          : "border-[#2C3037] bg-[#17191E] text-[#9BA1A8] hover:border-[#48747A] hover:bg-[#1E292D]"
                      }`}
                    >
                      {lang}
                    </button>
                  ))}
                </div>
              </div>

              {/* Update Card */}
              <div className="rounded-[13px] border border-[#28666B] bg-[#142124] p-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-[9px] font-bold tracking-wider text-[#83D8DE]">
                    {ui.curVer}
                  </span>
                  <span className="font-display text-base font-bold text-[#F4F5F6]">
                    v{release.version}
                  </span>
                </div>
                <p className="my-1.5 text-[10px] leading-snug text-[#9DB5B7]">
                  {updateChecked ? ui.updOk : ui.updHint}
                </p>
                <button
                  type="button"
                  onClick={() => setUpdateChecked(true)}
                  className="w-full cursor-pointer rounded-[7px] bg-[#24686E] py-1.5 text-[9px] font-bold tracking-wider text-[#F4F5F6] transition-colors hover:bg-[#31848B]"
                >
                  {ui.updBtn}
                </button>
              </div>

              {/* Connection & Discord RPC Card */}
              <div className="rounded-[13px] border border-[#282A30] bg-[#111216] p-2.5">
                <div className="text-[9px] font-semibold tracking-wider text-[#75777E]">
                  {ui.connHeader}
                </div>
                <div className="mt-1.5 flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#36B7C1] shadow-[0_0_8px_#36B7C1]" />
                  <span className="truncate text-[10px] font-semibold text-[#DBFAFC]">
                    {ui.connActive}
                  </span>
                </div>
                <div className="mt-0.5 pl-4 text-[10px] text-[#9BA1A8]">
                  {ui.connSub}
                </div>

                <div className="my-2 h-px bg-[#282A30]" />

                <div className="flex items-center justify-between">
                  <span className="text-[9px] font-semibold text-[#85878D]">
                    DISCORD RPC
                  </span>
                  <button
                    type="button"
                    onClick={() => setDiscordRpc((v) => !v)}
                    aria-label="Toggle Discord RPC"
                    className={`relative h-5.5 w-10.5 cursor-pointer rounded-full border transition-colors ${
                      discordRpc
                        ? "border-[#3B929A] bg-[#183237]"
                        : "border-[#383D45] bg-[#25292F]"
                    }`}
                  >
                    <span
                      className={`absolute top-0.5 left-0.5 h-4 w-4 rounded-full bg-[#E8ECEF] transition-transform ${
                        discordRpc ? "translate-x-5 bg-[#83D8DE]" : "translate-x-0"
                      }`}
                    />
                  </button>
                </div>
                <div className="mt-1 flex items-center gap-2">
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      discordRpc ? "bg-[#36B7C1]" : "bg-[#777A82]"
                    }`}
                  />
                  <span className="truncate text-[9px] text-[#85878D]">
                    {discordRpc
                      ? `${formatAgentLabel(LIVE_MATCH_MAP)} • ${formatAgentLabel(selectedPlayer.agentName)}`
                      : ui.rpcOff}
                  </span>
                </div>
              </div>
            </div>
          </aside>

          {/* RIGHT STAGE (#040507 rounded-[17px]) — Fixed height on mobile & desktop */}
          <div className="relative m-2.5 flex h-[650px] min-h-0 flex-col justify-between overflow-hidden rounded-[17px] border border-[#1C1D21] bg-[#040507] sm:h-[700px] lg:h-auto">
            {/* TAB 1: AJAN SEÇİMİ */}
            {activeTab === "agents" && (
              <>
                <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-b border-[#15171C] px-6 py-4">
                  <div>
                    <div className="text-[10px] font-semibold tracking-wider text-[#85878D]">
                      {ui.agentsBc}
                    </div>
                    <h3 className="font-display text-3xl font-bold tracking-wide text-[#F4F5F6]">
                      {ui.agentsTitle}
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
                      {isMonitoring ? ui.statusWatching : ui.statusReady}
                    </span>
                  </div>
                </div>

                <div className="grid min-h-0 flex-1 grid-cols-1 gap-5 overflow-y-auto p-6 md:grid-cols-[260px_1fr] md:overflow-hidden">
                  <div className="relative flex min-h-0 flex-col justify-between overflow-hidden rounded-[15px] border border-[#2C3035] bg-linear-to-br from-[#14191C] via-[#0F1116] to-[#102024] p-5">
                    <div className="relative z-10 flex items-center justify-between">
                      <span className="text-[10px] font-semibold tracking-wider text-[#85878D]">
                        {ui.activeAgent}
                      </span>
                      <span className="text-[9px] font-semibold text-[#686B72]">
                        01 / PROFILE
                      </span>
                    </div>

                    <div className="relative my-4 flex h-48 items-center justify-center">
                      <div className="pointer-events-none absolute h-44 w-44 rounded-full bg-[radial-gradient(circle,rgba(40,105,109,0.52)_0%,rgba(21,53,57,0.25)_55%,transparent_100%)]" />
                      <span className="pointer-events-none absolute font-display text-[150px] leading-none font-bold text-[#203337]/45 select-none">
                        V
                      </span>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={`https://media.valorant-api.com/agents/${selectedAgent.uuid}/displayicon.png`}
                        alt={selectedAgent.name}
                        className="relative z-10 h-36 w-36 rounded-2xl border border-[#2B585E]/50 bg-[#101C20]/60 object-contain p-2 shadow-lg"
                      />
                    </div>

                    <div className="relative z-10">
                      <div className="text-[11px] font-bold tracking-wider text-[#36B7C1] uppercase">
                        {ui.roleTitles[selectedAgent.roleKey]}
                      </div>
                      <div className="font-display text-4xl font-bold tracking-wide text-[#F4F5F6] uppercase">
                        {selectedAgent.name}
                      </div>
                      <p className="mt-1 text-[11px] text-[#85878D]">
                        {ui.lockHint}
                      </p>
                    </div>
                  </div>

                  <div className="flex min-h-0 flex-col">
                    <div className="flex items-end justify-between">
                      <div>
                        <div className="font-display text-2xl font-bold text-[#F4F5F6]">
                          {ui.catalogTitle}
                        </div>
                        <div className="text-xs text-[#85878D]">
                          {ui.catalogSub}
                        </div>
                      </div>
                      <span className="text-[11px] font-bold text-[#85878D]">
                        {filteredAgents.length} {ui.agentsCount}
                      </span>
                    </div>

                    <div className="mt-3 flex h-10 items-center rounded-[10px] border border-[#2B2D33] bg-[#16171C] px-3">
                      <span className="mr-2.5 text-base text-[#36B7C1]">⌕</span>
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder={ui.searchAgent}
                        className="w-full bg-transparent text-xs text-[#F4F5F6] placeholder-[#777A82] focus:outline-none"
                      />
                    </div>

                    <div className="mt-2.5 grid grid-cols-5 gap-1.5">
                      {(
                        [
                          { key: "ALL", label: ui.roleAll },
                          { key: "Duelist", label: ui.roleDuelist },
                          { key: "Initiator", label: ui.roleInitiator },
                          { key: "Controller", label: ui.roleController },
                          { key: "Sentinel", label: ui.roleSentinel },
                        ] as { key: RoleKey; label: string }[]
                      ).map((chip) => (
                        <button
                          key={chip.key}
                          type="button"
                          onClick={() => setRoleFilter(chip.key)}
                          className={`cursor-pointer truncate rounded-[7px] border px-1 py-1.5 text-[10px] font-semibold transition-colors ${
                            roleFilter === chip.key
                              ? "border-[#3B929A] bg-[#183237] text-[#DBFAFC]"
                              : "border-[#30343A] bg-[#17191E] text-[#A7ADB4] hover:border-[#48747A] hover:bg-[#1E292D]"
                          }`}
                        >
                          {chip.label}
                        </button>
                      ))}
                    </div>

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
                                {ui.roleTitles[agent.roleKey]}
                              </span>

                              {!agent.owned && (
                                <div className="absolute inset-1 flex flex-col items-center justify-center rounded-lg bg-[#0A0B0E]/85">
                                  <span className="text-sm">🔒</span>
                                  <span className="mt-0.5 text-[8px] font-bold text-[#D4D5D8]">
                                    {ui.locked}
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

                <div className="relative shrink-0 overflow-hidden border-t border-[#25262B] bg-[#0F1015] px-6 py-4">
                  {isMonitoring && (
                    <div className="animate-activity-line absolute top-0 left-0 h-[2px] w-48 bg-[#36B7C1]" />
                  )}
                  <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                    <div>
                      <div className="text-[11px] font-bold tracking-wider text-[#36B7C1]">
                        {ui.regionAuto}
                      </div>
                      <div className="mt-1 text-xs text-[#85878D]">
                        {isMonitoring ? ui.detailWatching : ui.detailReady}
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
                      {isMonitoring ? ui.btnStop : ui.btnStart}
                    </button>
                  </div>
                </div>
              </>
            )}

            {/* TAB 2 (NEW v1.2.8): AJAN SKİNLERİ (PER-AGENT SKIN PRESETS & PICKER) */}
            {activeTab === "agentLoadouts" && (
              <div className="relative flex min-h-0 flex-1 flex-col">
                {/* Header */}
                <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-b border-[#15171C] px-6 py-3.5">
                  <div>
                    <div className="text-[10px] font-semibold tracking-wider text-[#85878D]">
                      {ui.loadoutBc}
                    </div>
                    <h3 className="font-display text-3xl font-bold tracking-wide text-[#F4F5F6]">
                      {ui.loadoutTitle}
                    </h3>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <div className="flex items-center gap-2.5 rounded-full border border-[#303238] bg-[#14161A] px-3 py-1">
                      <span className="text-[9.5px] font-bold text-[#C9D2D5]">
                        {ui.autoApply}
                      </span>
                      <button
                        type="button"
                        onClick={() => setAutoApplyLoadout((v) => !v)}
                        aria-label="Toggle Auto Apply Loadout"
                        className={`relative h-5.5 w-10.5 cursor-pointer rounded-full border transition-colors ${
                          autoApplyLoadout
                            ? "border-[#3B929A] bg-[#183237]"
                            : "border-[#383D45] bg-[#25292F]"
                        }`}
                      >
                        <span
                          className={`absolute top-0.5 left-0.5 h-4 w-4 rounded-full bg-[#E8ECEF] transition-transform ${
                            autoApplyLoadout
                              ? "translate-x-5 bg-[#83D8DE]"
                              : "translate-x-0"
                          }`}
                        />
                      </button>
                    </div>

                    <div className="flex items-center gap-2 rounded-full border border-[#303238] bg-[#14161A] px-3.5 py-1.5">
                      <span className="h-2 w-2 rounded-full bg-[#36B7C1]" />
                      <span className="text-[10px] font-semibold text-[#C9D2D5]">
                        {ui.savedSummary(savedPresetsCount)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Body: Left Agent Profiles + Right Action Bar & Interactive 4-Column Arsenal */}
                <div className="grid min-h-0 flex-1 grid-cols-1 gap-4 overflow-y-auto p-5 md:grid-cols-[205px_1fr] md:overflow-hidden">
                  {/* Left: Agent Profiles List */}
                  <div className="flex min-h-0 flex-col overflow-hidden rounded-[15px] border border-[#2C3035] bg-linear-to-br from-[#14191C] via-[#0F1116] to-[#102024] p-3">
                    <div className="mb-2 px-1 text-[10px] font-semibold tracking-wider text-[#85878D]">
                      {ui.presetProfiles}
                    </div>
                    <div className="min-h-0 flex-1 space-y-1.5 overflow-y-auto pr-0.5">
                      {DEMO_AGENTS.filter((a) => a.owned).map((ag) => {
                        const hasPreset =
                          Boolean(agentPresets[ag.uuid]) &&
                          countCustomWeapons(agentPresets[ag.uuid]) > 0;
                        const active = selectedLoadoutAgent.uuid === ag.uuid;
                        return (
                          <button
                            key={ag.uuid}
                            type="button"
                            onClick={() => {
                              setSelectedLoadoutAgent(ag);
                              setLoadoutActionNote(null);
                            }}
                            className={`flex w-full cursor-pointer items-center gap-2 rounded-[9px] border px-2 py-1.5 text-left transition-colors ${
                              active
                                ? "border-[#36B7C1] bg-[#142629]"
                                : "border-[#252B31] bg-[#12161B] hover:border-[#3E7C83] hover:bg-[#182529]"
                            }`}
                          >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={`https://media.valorant-api.com/agents/${ag.uuid}/displayicon.png`}
                              alt={ag.name}
                              className="h-7 w-7 shrink-0 rounded-[6px] border border-[#294850] bg-[#17272C] object-cover"
                            />
                            <div className="min-w-0 flex-1">
                              <div className="truncate text-[11px] font-semibold text-[#F4F5F6]">
                                {ag.name}
                              </div>
                              <div className="truncate text-[9px] text-[#7E868E]">
                                {ui.roleTitles[ag.roleKey]}
                              </div>
                            </div>
                            {hasPreset && (
                              <span className="shrink-0 rounded-[5px] border border-[#2E7D86] bg-[#183237] px-1.5 py-0.5 text-[7.5px] font-bold text-[#9CE8EE]">
                                {ui.presetBadge}
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Right: Action Bar + 4-Column Click-to-Customize Arsenal */}
                  <div className="flex min-h-0 flex-col">
                    {/* Action Bar */}
                    <div className="mb-2.5 flex shrink-0 flex-wrap items-center justify-between gap-2 rounded-[12px] border border-[#292B30] bg-[#14161A] px-3 py-2">
                      <div className="flex min-w-0 items-center gap-2.5">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={`https://media.valorant-api.com/agents/${selectedLoadoutAgent.uuid}/displayicon.png`}
                          alt={selectedLoadoutAgent.name}
                          className="h-8 w-8 shrink-0 rounded-[8px] border border-[#235E64] bg-[#142629] object-cover"
                        />
                        <div className="min-w-0">
                          <div className="font-display text-xl leading-none font-bold text-[#F4F5F6]">
                            {selectedLoadoutAgent.name.toUpperCase()}
                          </div>
                          <div className="mt-0.5 truncate text-[10px] text-[#85878D]">
                            {loadoutActionNote ??
                              ui.customCount(currentAgentCustomCount)}
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-1.5">
                        <button
                          type="button"
                          onClick={handleCaptureInGame}
                          className="cursor-pointer rounded-[8px] border border-[#343941] bg-[#181B20] px-2.5 py-1.5 text-[9.5px] font-bold text-[#E6ECEE] transition-colors hover:border-[#36B7C1] hover:bg-[#1C3136]"
                        >
                          {ui.btnCapture}
                        </button>
                        <button
                          type="button"
                          onClick={handleApplyPresetNow}
                          className="cursor-pointer rounded-[8px] border border-[#2F7F87] bg-[#173338] px-2.5 py-1.5 text-[9.5px] font-bold text-[#E4FCFE] transition-colors hover:border-[#36B7C1] hover:bg-[#1E434A]"
                        >
                          {ui.btnApplyNow}
                        </button>
                        <button
                          type="button"
                          onClick={handleResetPreset}
                          className="cursor-pointer rounded-[8px] border border-[#4C2E34] bg-[#1F1618] px-2.5 py-1.5 text-[9.5px] font-bold text-[#F0B7BC] transition-colors hover:border-[#E46B75]"
                        >
                          {ui.btnReset}
                        </button>
                      </div>
                    </div>

                    {/* Interactive 4-Column Arsenal */}
                    <div className="min-h-0 flex-1 overflow-x-hidden overflow-y-auto rounded-[14px] border border-[#25262B] bg-[#0F1015] p-3">
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
                        <div className="space-y-1.5">
                          <div className="truncate pb-0.5 text-center font-display text-[15px] font-bold text-[#F4F5F6]">
                            {ui.catSidearms}
                          </div>
                          {currentAgentArsenal.sidearms.map((slot) => (
                            <WeaponTile
                              key={slot.weaponLabel}
                              slot={slot}
                              buddyLine={ui.buddyFmt(slot.buddyName)}
                              editHint={ui.clickToEdit}
                              onClick={() => openWeaponPicker("sidearms", slot)}
                            />
                          ))}
                        </div>

                        <div className="space-y-1.5">
                          <div className="truncate pb-0.5 text-center font-display text-[15px] font-bold text-[#F4F5F6]">
                            {ui.catSmgs}
                          </div>
                          {currentAgentArsenal.smgs.map((slot) => (
                            <WeaponTile
                              key={slot.weaponLabel}
                              slot={slot}
                              buddyLine={ui.buddyFmt(slot.buddyName)}
                              editHint={ui.clickToEdit}
                              onClick={() => openWeaponPicker("smgs", slot)}
                            />
                          ))}
                          <div className="truncate pt-1 pb-0.5 text-center font-display text-[15px] font-bold text-[#F4F5F6]">
                            {ui.catShotguns}
                          </div>
                          {currentAgentArsenal.shotguns.map((slot) => (
                            <WeaponTile
                              key={slot.weaponLabel}
                              slot={slot}
                              buddyLine={ui.buddyFmt(slot.buddyName)}
                              editHint={ui.clickToEdit}
                              onClick={() => openWeaponPicker("shotguns", slot)}
                            />
                          ))}
                          <div className="truncate pt-1 pb-0.5 text-center font-display text-[15px] font-bold text-[#F4F5F6]">
                            {ui.catMelee}
                          </div>
                          {currentAgentArsenal.melee.map((slot) => (
                            <WeaponTile
                              key={slot.weaponLabel}
                              slot={slot}
                              buddyLine={ui.buddyFmt(slot.buddyName)}
                              editHint={ui.clickToEdit}
                              onClick={() => openWeaponPicker("melee", slot)}
                            />
                          ))}
                        </div>

                        <div className="space-y-1.5">
                          <div className="truncate pb-0.5 text-center font-display text-[15px] font-bold text-[#F4F5F6]">
                            {ui.catRifles}
                          </div>
                          {currentAgentArsenal.rifles.map((slot) => (
                            <WeaponTile
                              key={slot.weaponLabel}
                              slot={slot}
                              buddyLine={ui.buddyFmt(slot.buddyName)}
                              editHint={ui.clickToEdit}
                              onClick={() => openWeaponPicker("rifles", slot)}
                            />
                          ))}
                        </div>

                        <div className="space-y-1.5">
                          <div className="truncate pb-0.5 text-center font-display text-[15px] font-bold text-[#F4F5F6]">
                            {ui.catSnipers}
                          </div>
                          {currentAgentArsenal.snipers.map((slot) => (
                            <WeaponTile
                              key={slot.weaponLabel}
                              slot={slot}
                              buddyLine={ui.buddyFmt(slot.buddyName)}
                              editHint={ui.clickToEdit}
                              onClick={() => openWeaponPicker("snipers", slot)}
                            />
                          ))}
                          <div className="truncate pt-1 pb-0.5 text-center font-display text-[15px] font-bold text-[#F4F5F6]">
                            {ui.catHeavies}
                          </div>
                          {currentAgentArsenal.heavies.map((slot) => (
                            <WeaponTile
                              key={slot.weaponLabel}
                              slot={slot}
                              buddyLine={ui.buddyFmt(slot.buddyName)}
                              editHint={ui.clickToEdit}
                              onClick={() => openWeaponPicker("heavies", slot)}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Skin & Gun Buddy Picker Modal Overlay matching Dashboard.xaml WeaponPickerOverlay */}
                {editingSlot && (
                  <div className="absolute inset-0 z-40 flex items-center justify-center bg-[#050608]/85 p-4 backdrop-blur-xs">
                    <div className="flex max-h-full w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-[#28666B] bg-[#0F1015] p-5 shadow-2xl">
                      <div className="flex items-start justify-between gap-3 border-b border-[#1E2128] pb-3">
                        <div>
                          <div className="text-[9.5px] font-bold tracking-wider text-[#83D8DE]">
                            {selectedLoadoutAgent.name.toUpperCase()} •{" "}
                            {ui.pickerOwned(
                              (
                                skinCatalogByWeapon.byWeapon.get(
                                  editingSlot.weaponLabel
                                ) ?? []
                              ).length
                            )}
                          </div>
                          <div className="font-display text-2xl font-bold text-[#F4F5F6]">
                            {editingSlot.weaponLabel}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => setEditingSlot(null)}
                          className="cursor-pointer rounded-lg border border-[#343941] bg-[#181B20] px-2.5 py-1 text-xs font-bold text-[#E6ECEE] hover:border-[#36B7C1]"
                        >
                          ✕
                        </button>
                      </div>

                      <div className="mt-3 grid min-h-0 flex-1 grid-cols-1 gap-3 overflow-y-auto sm:grid-cols-[1.45fr_1fr]">
                        {/* Skins Grid */}
                        <div className="max-h-64 space-y-2 overflow-y-auto rounded-xl border border-[#25282F] bg-[#13151A] p-2.5">
                          {(
                            skinCatalogByWeapon.byWeapon.get(
                              editingSlot.weaponLabel
                            ) ?? []
                          ).map((sk) => {
                            const selected =
                              pickerChoiceSkin?.skinName === sk.skinName;
                            return (
                              <button
                                key={sk.skinName}
                                type="button"
                                onClick={() => setPickerChoiceSkin(sk)}
                                className={`flex w-full cursor-pointer flex-col justify-between rounded-[9px] border p-2.5 text-left transition-colors ${
                                  selected
                                    ? "border-[#36B7C1] bg-[#142629]"
                                    : "border-[#2A2D35] bg-[#171920] hover:border-[#40878F]"
                                }`}
                              >
                                {sk.skinImage && (
                                  // eslint-disable-next-line @next/next/no-img-element
                                  <img
                                    src={sk.skinImage}
                                    alt={sk.skinName}
                                    className="mx-auto h-11 object-contain"
                                  />
                                )}
                                <div className="mt-1.5 truncate text-[10.5px] font-semibold text-[#F4F5F6]">
                                  {sk.skinName}
                                </div>
                              </button>
                            );
                          })}
                        </div>

                        {/* Buddy Selector */}
                        <div className="flex max-h-64 flex-col overflow-hidden rounded-xl border border-[#25282F] bg-[#13151A] p-2.5">
                          <div className="mb-2 text-[9.5px] font-bold tracking-wider text-[#85878D]">
                            {ui.pickerBuddy}
                          </div>
                          <div className="min-h-0 flex-1 space-y-1.5 overflow-y-auto">
                            <button
                              type="button"
                              onClick={() =>
                                setPickerChoiceBuddy({
                                  buddyName: "",
                                  buddyImage: null,
                                })
                              }
                              className={`w-full cursor-pointer rounded-lg border px-2.5 py-1.5 text-left text-[10px] font-semibold ${
                                !pickerChoiceBuddy.buddyImage
                                  ? "border-[#36B7C1] bg-[#142629] text-[#F4F5F6]"
                                  : "border-[#2A2D35] bg-[#171920] text-[#A8ADB3]"
                              }`}
                            >
                              {ui.buddyNone}
                            </button>
                            {skinCatalogByWeapon.buddies.map((b) => {
                              const active =
                                pickerChoiceBuddy.buddyName === b.buddyName;
                              return (
                                <button
                                  key={b.buddyName}
                                  type="button"
                                  onClick={() => setPickerChoiceBuddy(b)}
                                  className={`flex w-full cursor-pointer items-center gap-2 rounded-lg border px-2 py-1.5 text-left ${
                                    active
                                      ? "border-[#36B7C1] bg-[#142629]"
                                      : "border-[#2A2D35] bg-[#171920] hover:border-[#40878F]"
                                  }`}
                                >
                                  {/* eslint-disable-next-line @next/next/no-img-element */}
                                  <img
                                    src={b.buddyImage}
                                    alt={b.buddyName}
                                    className="h-6 w-6 shrink-0 object-contain"
                                  />
                                  <span className="truncate text-[10px] font-semibold text-[#E6ECEE]">
                                    {b.buddyName}
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      </div>

                      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#1E2128] pt-3">
                        <button
                          type="button"
                          onClick={handleClearWeaponOverride}
                          className="cursor-pointer rounded-[8px] border border-[#4C2E34] bg-[#1F1618] px-3 py-1.5 text-[10px] font-bold text-[#F0B7BC] hover:border-[#E46B75]"
                        >
                          {ui.btnClearWeapon}
                        </button>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setEditingSlot(null)}
                            className="cursor-pointer rounded-[8px] border border-[#343941] bg-[#181B20] px-3 py-1.5 text-[10px] font-bold text-[#E6ECEE]"
                          >
                            {ui.btnClose}
                          </button>
                          <button
                            type="button"
                            onClick={handleAssignWeaponOverride}
                            className="cursor-pointer rounded-[8px] border border-[#36B7C1] bg-[#1B4D53] px-3.5 py-1.5 text-[10px] font-bold text-white hover:bg-[#24666E]"
                          >
                            {ui.btnAssign}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* TAB 3: OYUNCU SKİNLERİ (LIVE MATCH ANONYMIZED DATA) */}
            {activeTab === "loadouts" && (
              <div className="flex min-h-0 flex-1 flex-col">
                <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-b border-[#15171C] px-6 py-3.5">
                  <div>
                    <div className="text-[10px] font-semibold tracking-wider text-[#85878D]">
                      {ui.skinsBc}
                    </div>
                    <h3 className="font-display text-3xl font-bold tracking-wide text-[#F4F5F6]">
                      {ui.skinsTitle}
                    </h3>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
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
                        {ui.matchActive} • {formatAgentLabel(LIVE_MATCH_MAP)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* BLUE & RED Team Rows (5v5 Anonymized — Agent Names Only) */}
                <div className="shrink-0 space-y-1.5 px-6 pt-3">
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
                              className="h-6 w-6 shrink-0 rounded-[6px] border border-[#235E64] bg-[#142629] object-cover"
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
                              className="h-6 w-6 shrink-0 rounded-[6px] border border-[#493034] bg-[#25191C] object-cover"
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

                {/* 4-Column VALORANT Arsenal Grid */}
                <div className="relative m-6 mt-3 min-h-0 flex-1 overflow-x-hidden overflow-y-auto rounded-[14px] border border-[#25262B] bg-[#0F1015] p-3.5">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    <div className="space-y-1.5">
                      <div className="truncate pb-0.5 text-center font-display text-[16px] font-bold tracking-wide text-[#F4F5F6]">
                        {ui.catSidearms}
                      </div>
                      {selectedPlayer.arsenal.sidearms.map((slot) => (
                        <WeaponTile
                          key={slot.weaponLabel}
                          slot={slot}
                          buddyLine={ui.buddyFmt(slot.buddyName)}
                        />
                      ))}
                    </div>

                    <div className="space-y-1.5">
                      <div className="truncate pb-0.5 text-center font-display text-[16px] font-bold tracking-wide text-[#F4F5F6]">
                        {ui.catSmgs}
                      </div>
                      {selectedPlayer.arsenal.smgs.map((slot) => (
                        <WeaponTile
                          key={slot.weaponLabel}
                          slot={slot}
                          buddyLine={ui.buddyFmt(slot.buddyName)}
                        />
                      ))}

                      <div className="truncate pt-1.5 pb-0.5 text-center font-display text-[16px] font-bold tracking-wide text-[#F4F5F6]">
                        {ui.catShotguns}
                      </div>
                      {selectedPlayer.arsenal.shotguns.map((slot) => (
                        <WeaponTile
                          key={slot.weaponLabel}
                          slot={slot}
                          buddyLine={ui.buddyFmt(slot.buddyName)}
                        />
                      ))}

                      <div className="truncate pt-1.5 pb-0.5 text-center font-display text-[16px] font-bold tracking-wide text-[#F4F5F6]">
                        {ui.catMelee}
                      </div>
                      {selectedPlayer.arsenal.melee.map((slot) => (
                        <WeaponTile
                          key={slot.weaponLabel}
                          slot={slot}
                          buddyLine={ui.buddyFmt(slot.buddyName)}
                        />
                      ))}
                    </div>

                    <div className="space-y-1.5">
                      <div className="truncate pb-0.5 text-center font-display text-[16px] font-bold tracking-wide text-[#F4F5F6]">
                        {ui.catRifles}
                      </div>
                      {selectedPlayer.arsenal.rifles.map((slot) => (
                        <WeaponTile
                          key={slot.weaponLabel}
                          slot={slot}
                          buddyLine={ui.buddyFmt(slot.buddyName)}
                        />
                      ))}
                    </div>

                    <div className="space-y-1.5">
                      <div className="truncate pb-0.5 text-center font-display text-[16px] font-bold tracking-wide text-[#F4F5F6]">
                        {ui.catSnipers}
                      </div>
                      {selectedPlayer.arsenal.snipers.map((slot) => (
                        <WeaponTile
                          key={slot.weaponLabel}
                          slot={slot}
                          buddyLine={ui.buddyFmt(slot.buddyName)}
                        />
                      ))}

                      <div className="truncate pt-1.5 pb-0.5 text-center font-display text-[16px] font-bold tracking-wide text-[#F4F5F6]">
                        {ui.catHeavies}
                      </div>
                      {selectedPlayer.arsenal.heavies.map((slot) => (
                        <WeaponTile
                          key={slot.weaponLabel}
                          slot={slot}
                          buddyLine={ui.buddyFmt(slot.buddyName)}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 4: MESAJ GEÇMİŞİ */}
            {activeTab === "messages" && (
              <div className="flex min-h-0 flex-1 flex-col">
                <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-b border-[#15171C] px-6 py-4">
                  <div>
                    <div className="text-[10px] font-semibold tracking-wider text-[#85878D]">
                      {ui.chatBc}
                    </div>
                    <h3 className="font-display text-3xl font-bold tracking-wide text-[#F4F5F6]">
                      {ui.chatTitle}
                    </h3>
                  </div>

                  <div className="flex items-center gap-2 rounded-full border border-[#303238] bg-[#14161A] px-3.5 py-1.5">
                    <span className="h-2 w-2 rounded-full bg-[#36B7C1]" />
                    <span className="text-[10px] font-semibold text-[#C9D2D5]">
                      {ui.chatMemBadge}
                    </span>
                  </div>
                </div>

                <div className="grid min-h-0 flex-1 grid-cols-1 gap-5 overflow-y-auto p-6 md:grid-cols-[270px_1fr] md:overflow-hidden">
                  <div className="flex min-h-0 flex-col overflow-y-auto rounded-[15px] border border-[#2C3035] bg-linear-to-br from-[#14191C] via-[#0F1116] to-[#102024] p-4">
                    <div className="mb-3 flex items-center justify-between">
                      <span className="text-[10px] font-semibold tracking-wider text-[#85878D]">
                        {ui.chatListHeader}
                      </span>
                      <span className="rounded-md border border-[#343941] bg-[#181B20] px-2 py-0.5 text-[9.5px] font-semibold text-[#D4DEE1]">
                        ↻ {ui.btnRefresh}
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

                  <div className="flex min-h-0 flex-col justify-between overflow-hidden rounded-[14px] border border-[#25262B] bg-[#0F1015] p-5">
                    <div className="flex min-h-0 flex-1 flex-col">
                      <div className="mb-4 flex shrink-0 items-end justify-between border-b border-[#1C1E24] pb-3">
                        <div>
                          <div className="text-[10px] font-semibold tracking-wider text-[#85878D]">
                            {ui.chatThreadHeader}
                          </div>
                          <div className="font-display text-2xl font-bold text-[#F4F5F6]">
                            {selectedConv.displayName}
                          </div>
                        </div>
                        <span className="text-[10px] text-[#747B82]">
                          GET /chat/v6/messages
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
                      {ui.chatFooterNote}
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
