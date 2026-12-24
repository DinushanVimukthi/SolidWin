"use client";

import { createContext, useContext, useEffect, useState } from "react";

export type AdminTheme = "light" | "dark";

interface AdminThemeContextValue {
  theme: AdminTheme;
  toggleTheme: () => void;
  setTheme: (theme: AdminTheme) => void;
}

const STORAGE_KEY = "solidwin_admin_theme";

const AdminThemeContext = createContext<AdminThemeContextValue>({
  theme: "light",
  toggleTheme: () => {},
  setTheme: () => {},
});

export function AdminThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<AdminTheme>("light");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY) as AdminTheme | null;
      if (saved === "dark" || saved === "light") {
        setThemeState(saved);
        document.documentElement.dataset.adminTheme = saved;
      } else {
        document.documentElement.dataset.adminTheme = "light";
      }
    } catch {
      // ignore storage errors
    }
    return () => {
      delete document.documentElement.dataset.adminTheme;
    };
  }, []);

  const setTheme = (next: AdminTheme) => {
    setThemeState(next);
    document.documentElement.dataset.adminTheme = next;
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ignore storage errors
    }
  };

  const toggleTheme = () => setTheme(theme === "dark" ? "light" : "dark");

  return (
    <AdminThemeContext.Provider value={{ theme, toggleTheme, setTheme }}>
      {children}
    </AdminThemeContext.Provider>
  );
}

export function useAdminTheme() {
  return useContext(AdminThemeContext);
}
