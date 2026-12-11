import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { db } from "@/lib/firebase/config";
import {
  DEFAULT_THEME,
  THEME_COOKIE_NAME,
  isValidHexColor,
  parseThemeCookie,
  type ThemeConfig,
} from "@/lib/theme/theme-config";

const SETTINGS_COLLECTION = "solidwin_settings";
const THEME_DOC_ID = "theme";

export async function GET() {
  const cookieStore = await cookies();
  const fromCookie = parseThemeCookie(cookieStore.get(THEME_COOKIE_NAME)?.value);
  if (fromCookie) {
    return NextResponse.json({ ok: true, theme: fromCookie });
  }

  if (db) {
    try {
      const snap = await getDoc(doc(db, SETTINGS_COLLECTION, THEME_DOC_ID));
      if (snap.exists()) {
        const data = snap.data();
        if (
          isValidHexColor(data.primary) &&
          isValidHexColor(data.secondary) &&
          isValidHexColor(data.accent)
        ) {
          const theme: ThemeConfig = {
            primary: data.primary,
            secondary: data.secondary,
            accent: data.accent,
            updatedAt: data.updatedAt,
          };
          return NextResponse.json({ ok: true, theme });
        }
      }
    } catch {
      // Fallback gracefully to default theme
    }
  }

  return NextResponse.json({ ok: true, theme: DEFAULT_THEME });
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { primary, secondary, accent } = body ?? {};

    if (!isValidHexColor(primary) || !isValidHexColor(secondary) || !isValidHexColor(accent)) {
      return NextResponse.json(
        { ok: false, error: "Primary, secondary, and accent must be valid 6-digit hex colors (e.g. #2a1650)." },
        { status: 400 }
      );
    }

    const theme: ThemeConfig = {
      primary: primary.trim().toLowerCase(),
      secondary: secondary.trim().toLowerCase(),
      accent: accent.trim().toLowerCase(),
      updatedAt: new Date().toISOString(),
    };

    if (db) {
      try {
        await setDoc(doc(db, SETTINGS_COLLECTION, THEME_DOC_ID), theme, { merge: true });
      } catch {
        // Non-fatal in offline/local dev; cookie & localStorage still persist
      }
    }

    const res = NextResponse.json({ ok: true, theme });
    res.cookies.set(THEME_COOKIE_NAME, encodeURIComponent(JSON.stringify(theme)), {
      path: "/",
      maxAge: 60 * 60 * 24 * 365,
      sameSite: "lax",
      httpOnly: false,
    });
    return res;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request payload" }, { status: 400 });
  }
}

export async function DELETE() {
  const theme: ThemeConfig = {
    ...DEFAULT_THEME,
    updatedAt: new Date().toISOString(),
  };

  if (db) {
    try {
      await setDoc(doc(db, SETTINGS_COLLECTION, THEME_DOC_ID), theme, { merge: true });
    } catch {
      // ignore
    }
  }

  const res = NextResponse.json({ ok: true, theme });
  res.cookies.delete(THEME_COOKIE_NAME);
  return res;
}
