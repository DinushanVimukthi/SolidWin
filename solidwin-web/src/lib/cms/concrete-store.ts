"use client";

import { useEffect, useState, useCallback } from "react";
import { CONCRETE_GRADES, type ConcreteGrade } from "@/data/readyMix";

const GRADES_STORAGE_KEY = "solidwin_concrete_grades_v1";
const GRADES_EVENT = "solidwin-concrete-grades-updated";

export function readConcreteGrades(): ConcreteGrade[] {
  if (typeof window === "undefined") return [...CONCRETE_GRADES];
  try {
    const raw = localStorage.getItem(GRADES_STORAGE_KEY);
    if (!raw) return [...CONCRETE_GRADES];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : [...CONCRETE_GRADES];
  } catch {
    return [...CONCRETE_GRADES];
  }
}

export function saveConcreteGrades(grades: ConcreteGrade[]): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(GRADES_STORAGE_KEY, JSON.stringify(grades));
    window.dispatchEvent(new CustomEvent(GRADES_EVENT, { detail: grades }));
  } catch {
    // ignore
  }
}

export function useConcreteGrades() {
  const [grades, setGrades] = useState<ConcreteGrade[]>([...CONCRETE_GRADES]);

  useEffect(() => {
    setGrades(readConcreteGrades());
    const handler = () => setGrades(readConcreteGrades());
    window.addEventListener(GRADES_EVENT, handler);
    window.addEventListener("storage", handler);
    return () => {
      window.removeEventListener(GRADES_EVENT, handler);
      window.removeEventListener("storage", handler);
    };
  }, []);

  const updateGrades = useCallback((next: ConcreteGrade[]) => {
    saveConcreteGrades(next);
    setGrades(next);
  }, []);

  const resetGrades = useCallback(() => {
    const defaults = [...CONCRETE_GRADES];
    saveConcreteGrades(defaults);
    setGrades(defaults);
  }, []);

  return { grades, updateGrades, resetGrades };
}
