import { useState, useCallback, useEffect } from "react";
import { ForgedHero } from "../lib/types";

const STORAGE_KEY = "herobuild_saved_heroes";

export function useSavedHeroes() {
  const [heroes, setHeroes] = useState<ForgedHero[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as ForgedHero[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(heroes));
    } catch {
    }
  }, [heroes]);

  const saveHero = useCallback((hero: ForgedHero) => {
    setHeroes((prev) => {
      const filtered = prev.filter((h) => h.id !== hero.id);
      return [hero, ...filtered].slice(0, 20);
    });
  }, []);

  const deleteHero = useCallback((id: string) => {
    setHeroes((prev) => prev.filter((h) => h.id !== id));
  }, []);

  return { heroes, saveHero, deleteHero };
}
