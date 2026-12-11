"use client";

import { useEffect } from "react";
import {
  THEME_STORAGE_KEY,
  applyThemeToDocument,
  isValidHexColor,
  type ThemeConfig,
} from "@/lib/theme/theme-config";

export function ThemeSyncClient() {
  useEffect(() => {
    // Sync from API if cookie wasn't present yet (e.g. fresh device fetching Firestore theme)
    let active = true;

    try {
      const raw = localStorage.getItem(THEME_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (
          isValidHexColor(parsed?.primary) &&
          isValidHexColor(parsed?.secondary) &&
          isValidHexColor(parsed?.accent)
        ) {
          applyThemeToDocument(parsed);
        }
      }
    } catch {
      // ignore
    }

    fetch("/api/theme", { headers: { "Cache-Control": "no-store" } })
      .then((res) => res.json())
      .then((data) => {
        if (!active || !data?.ok || !data?.theme) return;
        applyThemeToDocument(data.theme);
        try {
          localStorage.setItem(THEME_STORAGE_KEY, JSON.stringify(data.theme));
        } catch {
          // ignore
        }
      })
      .catch(() => {
        // ignore
      });

    const handleThemeUpdate = (event: Event) => {
      const custom = event as CustomEvent<ThemeConfig>;
      if (custom.detail) {
        applyThemeToDocument(custom.detail);
      }
    };

    window.addEventListener("solidwin-theme-updated", handleThemeUpdate);
    return () => {
      active = false;
      window.removeEventListener("solidwin-theme-updated", handleThemeUpdate);
    };
  }, []);

  return null;
}
