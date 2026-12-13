"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import {
  DEFAULT_INSTALLER_URL,
  DEFAULT_VERSION,
  Locale,
  translations,
} from "@/lib/i18n";

interface ReleaseInfo {
  version: string;
  downloadUrl: string;
}

interface LanguageContextValue {
  locale: Locale;
  setLocale: (l: Locale) => void;
  t: (typeof translations)[Locale];
  release: ReleaseInfo;
}

const LanguageContext = createContext<LanguageContextValue>({
  locale: "tr",
  setLocale: () => {},
  t: translations.tr,
  release: {
    version: DEFAULT_VERSION,
    downloadUrl: DEFAULT_INSTALLER_URL,
  },
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("tr");
  const [release, setRelease] = useState<ReleaseInfo>({
    version: DEFAULT_VERSION,
    downloadUrl: DEFAULT_INSTALLER_URL,
  });

  useEffect(() => {
    try {
      const saved = localStorage.getItem("valotools_locale");
      if (saved === "tr" || saved === "en") {
        setLocaleState(saved);
      }
    } catch {
      // ignore storage restrictions
    }

    // Fetch latest release metadata from GitHub Releases (graceful fallback to v1.2.7)
    const controller = new AbortController();
    fetch("https://api.github.com/repos/Aronshire/ValoTools/releases/latest", {
      signal: controller.signal,
      headers: { Accept: "application/vnd.github+json" },
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!data || typeof data.tag_name !== "string") return;
        const cleanVersion = data.tag_name.replace(/^v/i, "");
        const setupAsset = Array.isArray(data.assets)
          ? data.assets.find(
              (a: { name?: string; browser_download_url?: string }) =>
                typeof a.name === "string" &&
                a.name.toLowerCase().endsWith(".exe") &&
                typeof a.browser_download_url === "string"
            )
          : null;

        if (cleanVersion) {
          setRelease({
            version: cleanVersion,
            downloadUrl:
              setupAsset?.browser_download_url ??
              `https://github.com/Aronshire/ValoTools/releases/download/${data.tag_name}/ValoTools-Setup-${cleanVersion}.exe`,
          });
        }
      })
      .catch(() => {
        // Keep v1.2.7 fallback
      });

    return () => controller.abort();
  }, []);

  const setLocale = (next: Locale) => {
    setLocaleState(next);
    try {
      localStorage.setItem("valotools_locale", next);
    } catch {
      // ignore
    }
  };

  return (
    <LanguageContext.Provider
      value={{
        locale,
        setLocale,
        t: translations[locale],
        release,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
