"use client";

import { useEffect, useState } from "react";
import { Palette, RotateCcw, Save, Check, Sparkles } from "lucide-react";
import {
  DEFAULT_THEME,
  THEME_PRESETS,
  THEME_STORAGE_KEY,
  applyThemeToDocument,
  deriveThemeCssVars,
  isValidHexColor,
  type ThemeConfig,
} from "@/lib/theme/theme-config";
import styles from "@/app/admin/admin.module.css";

interface ThemeCustomizerPanelProps {
  onNotify: (msg: string) => void;
}

export function ThemeCustomizerPanel({ onNotify }: ThemeCustomizerPanelProps) {
  const [theme, setTheme] = useState<ThemeConfig>(DEFAULT_THEME);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/theme", { headers: { "Cache-Control": "no-store" } })
      .then((res) => res.json())
      .then((data) => {
        if (active && data?.ok && data?.theme) {
          setTheme(data.theme);
        }
      })
      .catch(() => {
        // ignore
      });
    return () => {
      active = false;
    };
  }, []);

  const derivedVars = deriveThemeCssVars(theme);

  const handleFieldChange = (key: "primary" | "secondary" | "accent", value: string) => {
    const next = { ...theme, [key]: value };
    setTheme(next);
    setError(null);
    if (
      isValidHexColor(next.primary) &&
      isValidHexColor(next.secondary) &&
      isValidHexColor(next.accent)
    ) {
      applyThemeToDocument(next);
    }
  };

  const handleSaveTheme = async () => {
    if (
      !isValidHexColor(theme.primary) ||
      !isValidHexColor(theme.secondary) ||
      !isValidHexColor(theme.accent)
    ) {
      setError("Please enter valid 6-digit hex codes (e.g. #2a1650).");
      return;
    }
    setSaving(true);
    setError(null);
    try {
      const res = await fetch("/api/theme", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(theme),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.error || "Failed to save theme.");
        return;
      }
      applyThemeToDocument(data.theme);
      try {
        localStorage.setItem(THEME_STORAGE_KEY, JSON.stringify(data.theme));
      } catch {
        // ignore
      }
      window.dispatchEvent(new CustomEvent("solidwin-theme-updated", { detail: data.theme }));
      onNotify("Brand colour theme saved and applied across all pages!");
    } catch {
      setError("Network error while saving theme.");
    } finally {
      setSaving(false);
    }
  };

  const handleReset = async () => {
    setSaving(true);
    setError(null);
    try {
      const res = await fetch("/api/theme", { method: "DELETE" });
      const data = await res.json();
      const resetTheme = data?.theme ?? DEFAULT_THEME;
      setTheme(resetTheme);
      applyThemeToDocument(resetTheme);
      try {
        localStorage.setItem(THEME_STORAGE_KEY, JSON.stringify(resetTheme));
      } catch {
        // ignore
      }
      window.dispatchEvent(new CustomEvent("solidwin-theme-updated", { detail: resetTheme }));
      onNotify("Theme reset to default Solidwin Purple & Gold.");
    } catch {
      setError("Could not reset theme.");
    } finally {
      setSaving(false);
    }
  };

  const colorFields: {
    key: "primary" | "secondary" | "accent";
    label: string;
    hint: string;
  }[] = [
    {
      key: "primary",
      label: "Primary Brand Colour",
      hint: "Used for main headers, hero dark panels, division bars, and primary headings.",
    },
    {
      key: "secondary",
      label: "Secondary Colour",
      hint: "Used for active division tabs, secondary banners, and interactive borders.",
    },
    {
      key: "accent",
      label: "Accent Colour",
      hint: "Used for primary CTA buttons, active tab underlines, and eyebrow highlights.",
    },
  ];

  return (
    <div style={{ display: "grid", gap: 20, gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))" }}>
      {/* Left: Colour Pickers & Presets */}
      <div className={styles.card}>
        <div className={styles.cardHeader}>
          <div>
            <h3 className={styles.cardTitle} style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <Palette size={18} />
              <span>Brand Colour Configuration</span>
            </h3>
            <p className={styles.cardSubtitle}>
              Update primary, secondary, and accent colours across the entire public website without editing code.
            </p>
          </div>
        </div>

        <div className={styles.cardBody} style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          {error && (
            <div
              style={{
                padding: "10px 14px",
                borderRadius: 8,
                background: "#fef2f2",
                color: "#b91c1c",
                border: "1px solid #fecaca",
                fontSize: 13,
                fontWeight: 500,
              }}
            >
              {error}
            </div>
          )}

          {colorFields.map((field) => {
            const val = theme[field.key];
            const validHex = isValidHexColor(val) ? val : "#000000";
            return (
              <div
                key={field.key}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 6,
                  padding: 14,
                  borderRadius: 10,
                  border: "1px solid #e2e8f0",
                  background: "#f8fafc",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
                  <label htmlFor={`theme-${field.key}`} style={{ fontSize: 13.5, fontWeight: 700, color: "#0f172a" }}>
                    {field.label}
                  </label>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <input
                      id={`theme-${field.key}`}
                      type="color"
                      value={validHex}
                      onChange={(e) => handleFieldChange(field.key, e.target.value)}
                      style={{
                        width: 38,
                        height: 32,
                        padding: 0,
                        border: "1px solid #cbd5e1",
                        borderRadius: 6,
                        cursor: "pointer",
                        background: "transparent",
                      }}
                    />
                    <input
                      type="text"
                      value={val}
                      onChange={(e) => handleFieldChange(field.key, e.target.value)}
                      maxLength={7}
                      style={{
                        width: 96,
                        padding: "6px 10px",
                        borderRadius: 6,
                        border: "1px solid #cbd5e1",
                        fontFamily: "monospace",
                        fontSize: 13,
                        fontWeight: 600,
                        color: "#0f172a",
                        background: "#ffffff",
                      }}
                    />
                  </div>
                </div>
                <span style={{ fontSize: 12, color: "#64748b" }}>{field.hint}</span>
              </div>
            );
          })}

          {/* Presets */}
          <div>
            <div style={{ fontSize: 12, fontWeight: 700, color: "#475569", marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.04em" }}>
              Quick Presets
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 8 }}>
              {THEME_PRESETS.map((preset) => {
                const isCurrent =
                  preset.theme.primary.toLowerCase() === theme.primary.toLowerCase() &&
                  preset.theme.secondary.toLowerCase() === theme.secondary.toLowerCase() &&
                  preset.theme.accent.toLowerCase() === theme.accent.toLowerCase();
                return (
                  <button
                    key={preset.name}
                    type="button"
                    onClick={() => {
                      setTheme(preset.theme);
                      applyThemeToDocument(preset.theme);
                      setError(null);
                    }}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 10,
                      padding: "8px 10px",
                      borderRadius: 8,
                      border: isCurrent ? "1.5px solid #310e54" : "1px solid #e2e8f0",
                      background: isCurrent ? "#faf5ff" : "#ffffff",
                      cursor: "pointer",
                      textAlign: "left",
                    }}
                  >
                    <div style={{ display: "flex", gap: 3, flexShrink: 0 }}>
                      <span style={{ width: 12, height: 18, borderRadius: 3, background: preset.theme.primary }} />
                      <span style={{ width: 12, height: 18, borderRadius: 3, background: preset.theme.secondary }} />
                      <span style={{ width: 12, height: 18, borderRadius: 3, background: preset.theme.accent }} />
                    </div>
                    <span style={{ fontSize: 12, fontWeight: 600, color: "#1e293b", flex: 1 }}>
                      {preset.name}
                    </span>
                    {isCurrent && <Check size={14} color="#310e54" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Actions */}
          <div style={{ display: "flex", gap: 10, justifyContent: "flex-end", paddingTop: 6 }}>
            <button
              type="button"
              onClick={handleReset}
              disabled={saving}
              className={styles.actionButton}
              style={{ display: "inline-flex", alignItems: "center", gap: 6 }}
            >
              <RotateCcw size={14} />
              <span>Reset Default</span>
            </button>
            <button
              type="button"
              onClick={handleSaveTheme}
              disabled={saving}
              className={styles.actionButton}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                background: "#310e54",
                color: "#ffffff",
                borderColor: "#310e54",
                padding: "8px 18px",
              }}
            >
              <Save size={14} />
              <span>{saving ? "Saving..." : "Apply & Save Theme"}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Right: Live Preview Card */}
      <div className={styles.card}>
        <div className={styles.cardHeader}>
          <div>
            <h3 className={styles.cardTitle} style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <Sparkles size={18} />
              <span>Live Theme Preview</span>
            </h3>
            <p className={styles.cardSubtitle}>
              Real-time preview of how navigation, hero banners, and buttons will render across all divisions.
            </p>
          </div>
        </div>

        <div className={styles.cardBody} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {/* Mock Header + Division Bar */}
          <div style={{ border: "1px solid #e2e8f0", borderRadius: 10, overflow: "hidden", background: "#ffffff" }}>
            <div
              style={{
                padding: "12px 16px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                borderBottom: "1px solid #e2e8f0",
              }}
            >
              <span style={{ fontWeight: 800, fontSize: 15, color: derivedVars["--color-primary-800"] }}>
                SOLIDWIN
              </span>
              <span
                style={{
                  padding: "6px 14px",
                  borderRadius: 999,
                  fontSize: 12,
                  fontWeight: 700,
                  background: derivedVars["--color-accent-500"],
                  color: derivedVars["--color-primary-900"],
                }}
              >
                Request a Quote →
              </span>
            </div>

            {/* Division Bar */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(4, 1fr)",
                background: derivedVars["--color-primary-900"],
                color: "#ffffff",
                fontSize: 11,
                fontWeight: 700,
              }}
            >
              <div style={{ padding: "10px 8px", borderBottom: `3px solid ${derivedVars["--color-accent-500"]}`, background: derivedVars["--color-secondary-500"] }}>
                CONSTRUCTION
              </div>
              <div style={{ padding: "10px 8px", opacity: 0.85 }}>READY-MIX</div>
              <div style={{ padding: "10px 8px", opacity: 0.85 }}>HARDWARE</div>
              <div style={{ padding: "10px 8px", opacity: 0.85 }}>PRECAST</div>
            </div>

            {/* Mock Split Hero */}
            <div
              style={{
                background: derivedVars["--color-primary-800"],
                color: "#ffffff",
                padding: "24px 20px",
                display: "flex",
                flexDirection: "column",
                gap: 10,
              }}
            >
              <span
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  letterSpacing: "0.06em",
                  color: derivedVars["--color-accent-500"],
                }}
              >
                FEATURED PROJECT / 01
              </span>
              <div style={{ fontSize: 22, fontWeight: 800, lineHeight: 1.15 }}>
                Building spaces for tomorrow.
              </div>
              <div>
                <span
                  style={{
                    display: "inline-block",
                    padding: "7px 14px",
                    borderRadius: 999,
                    fontSize: 12,
                    fontWeight: 700,
                    background: derivedVars["--color-accent-500"],
                    color: derivedVars["--color-primary-900"],
                  }}
                >
                  Read article
                </span>
              </div>
            </div>

            {/* Mock Card */}
            <div style={{ padding: 16, background: "#f8fafc" }}>
              <div
                style={{
                  background: "#ffffff",
                  border: "1px solid #e2e8f0",
                  borderRadius: 8,
                  padding: 14,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: "#0f172a" }}>Ready-Mix Concrete</div>
                  <div style={{ fontSize: 12, color: "#64748b" }}>G15 – G35 grades &amp; batching</div>
                </div>
                <span
                  style={{
                    padding: "6px 12px",
                    borderRadius: 999,
                    fontSize: 12,
                    fontWeight: 600,
                    border: `1.5px solid ${derivedVars["--color-primary-800"]}`,
                    color: derivedVars["--color-primary-800"],
                  }}
                >
                  Explore division
                </span>
              </div>
            </div>
          </div>

          {/* Derived Token Swatches */}
          <div>
            <div style={{ fontSize: 12, fontWeight: 700, color: "#475569", marginBottom: 8 }}>
              Derived CSS Variables
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8, fontSize: 11 }}>
              {[
                ["--color-primary-900", derivedVars["--color-primary-900"]],
                ["--color-primary-800", derivedVars["--color-primary-800"]],
                ["--color-primary-700", derivedVars["--color-primary-700"]],
                ["--color-accent-500", derivedVars["--color-accent-500"]],
                ["--color-accent-600", derivedVars["--color-accent-600"]],
                ["--color-accent-100", derivedVars["--color-accent-100"]],
              ].map(([token, hex]) => (
                <div
                  key={token}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                    padding: "6px 8px",
                    borderRadius: 6,
                    border: "1px solid #e2e8f0",
                    background: "#ffffff",
                  }}
                >
                  <span style={{ width: 14, height: 14, borderRadius: 4, background: hex, border: "1px solid rgba(0,0,0,0.1)", flexShrink: 0 }} />
                  <span style={{ fontFamily: "monospace", color: "#334155", overflow: "hidden", textOverflow: "ellipsis" }}>{hex}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
