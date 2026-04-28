import { useState, useCallback } from "react";
import { CharacterData, Race, Class } from "../lib/types";

export function useCharacter() {
  const [character, setCharacter] = useState<CharacterData>({
    name: "Nameless Hero",
    race: "Human",
    charClass: "Fighter",
    background: "Folk Hero",
    traits: ["Brave", "Loyal"],
  });

  const updateCharacter = useCallback((updates: Partial<CharacterData>) => {
    setCharacter((prev) => ({ ...prev, ...updates }));
  }, []);

  const resetCharacter = useCallback(() => {
    setCharacter({
      name: "Nameless Hero",
      race: "Human",
      charClass: "Fighter",
      background: "Folk Hero",
      traits: ["Brave", "Loyal"],
    });
  }, []);

  return { character, updateCharacter, resetCharacter };
}
