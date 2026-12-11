export interface ThemeConfig {
  primary: string;
  secondary: string;
  accent: string;
  updatedAt?: string;
}

export const THEME_COOKIE_NAME = "solidwin_theme_config";
export const THEME_STORAGE_KEY = "solidwin_theme_config_v1";

export const DEFAULT_THEME: ThemeConfig = {
  primary: "#2a1650",
  secondary: "#3b1d6e",
  accent: "#f2a71b",
};

export const THEME_PRESETS: { name: string; theme: ThemeConfig }[] = [
  {
    name: "Solidwin Purple & Gold (Default)",
    theme: { primary: "#2a1650", secondary: "#3b1d6e", accent: "#f2a71b" },
  },
  {
    name: "Industrial Slate & Amber",
    theme: { primary: "#0f172a", secondary: "#1e293b", accent: "#f59e0b" },
  },
  {
    name: "Corporate Navy & Copper",
    theme: { primary: "#102a43", secondary: "#243b53", accent: "#e67e22" },
  },
  {
    name: "Forest Emerald & Sand",
    theme: { primary: "#064e3b", secondary: "#065f46", accent: "#eab308" },
  },
];

export function isValidHexColor(value: unknown): value is string {
  return typeof value === "string" && /^#[0-9a-fA-F]{6}$/.test(value.trim());
}

function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const clean = hex.replace("#", "");
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return { r, g, b };
}

function rgbToHex(r: number, g: number, b: number): string {
  const clamp = (n: number) => Math.max(0, Math.min(255, Math.round(n)));
  return (
    "#" +
    [clamp(r), clamp(g), clamp(b)]
      .map((v) => v.toString(16).padStart(2, "0"))
      .join("")
  );
}

/** Mix a hex color toward black (amount > 0) or white (amount < 0). */
function mixHex(hex: string, targetHex: string, weight: number): string {
  const a = hexToRgb(hex);
  const b = hexToRgb(targetHex);
  return rgbToHex(
    a.r + (b.r - a.r) * weight,
    a.g + (b.g - a.g) * weight,
    a.b + (b.b - a.b) * weight
  );
}

/**
 * Derives the full Solidwin CSS custom property map from Primary, Secondary, and Accent hex values.
 */
export function deriveThemeCssVars(theme: ThemeConfig): Record<string, string> {
  const primary = isValidHexColor(theme.primary) ? theme.primary : DEFAULT_THEME.primary;
  const secondary = isValidHexColor(theme.secondary) ? theme.secondary : DEFAULT_THEME.secondary;
  const accent = isValidHexColor(theme.accent) ? theme.accent : DEFAULT_THEME.accent;

  const primary900 = mixHex(primary, "#000000", 0.32);
  const primary800 = primary;
  const primary700 = secondary;
  const primary600 = mixHex(secondary, "#ffffff", 0.16);
  const primary100 = mixHex(primary, "#ffffff", 0.88);
  const surfaceTint = mixHex(primary, "#ffffff", 0.94);

  const accent500 = accent;
  const accent600 = mixHex(accent, "#000000", 0.16);
  const accent100 = mixHex(accent, "#ffffff", 0.84);

  return {
    "--color-primary-900": primary900,
    "--color-primary-800": primary800,
    "--color-primary-700": primary700,
    "--color-primary-600": primary600,
    "--color-primary-100": primary100,
    "--color-secondary-500": secondary,
    "--color-surface-tint": surfaceTint,
    "--color-accent-500": accent500,
    "--color-accent-600": accent600,
    "--color-accent-100": accent100,
    "--color-focus": primary600,
  };
}

export function buildThemeCssText(theme: ThemeConfig): string {
  const vars = deriveThemeCssVars(theme);
  const declarations = Object.entries(vars)
    .map(([k, v]) => `${k}: ${v};`)
    .join(" ");
  return `:root { ${declarations} }`;
}

export function parseThemeCookie(raw?: string | null): ThemeConfig | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(decodeURIComponent(raw));
    if (
      isValidHexColor(parsed?.primary) &&
      isValidHexColor(parsed?.secondary) &&
      isValidHexColor(parsed?.accent)
    ) {
      return {
        primary: parsed.primary,
        secondary: parsed.secondary,
        accent: parsed.accent,
        updatedAt: typeof parsed.updatedAt === "string" ? parsed.updatedAt : undefined,
      };
    }
  } catch {
    // ignore malformed cookie
  }
  return null;
}

export function applyThemeToDocument(theme: ThemeConfig): void {
  if (typeof document === "undefined") return;
  const vars = deriveThemeCssVars(theme);
  const root = document.documentElement;
  for (const [key, value] of Object.entries(vars)) {
    root.style.setProperty(key, value);
  }
}
