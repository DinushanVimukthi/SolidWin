import { cookies } from "next/headers";
import {
  DEFAULT_THEME,
  THEME_COOKIE_NAME,
  buildThemeCssText,
  parseThemeCookie,
} from "@/lib/theme/theme-config";

export async function ThemeStyleInjector() {
  const cookieStore = await cookies();
  const theme = parseThemeCookie(cookieStore.get(THEME_COOKIE_NAME)?.value) ?? DEFAULT_THEME;
  const css = buildThemeCssText(theme);

  return <style id="solidwin-theme-vars" dangerouslySetInnerHTML={{ __html: css }} />;
}
