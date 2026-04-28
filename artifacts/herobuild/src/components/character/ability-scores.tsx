import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Class } from "../../lib/types";

export interface AbilityScores {
  Strength: number;
  Dexterity: number;
  Constitution: number;
  Intelligence: number;
  Wisdom: number;
  Charisma: number;
}

const STAT_ORDER: (keyof AbilityScores)[] = [
  "Strength", "Dexterity", "Constitution", "Intelligence", "Wisdom", "Charisma"
];

const STAT_ABBR: Record<keyof AbilityScores, string> = {
  Strength: "STR", Dexterity: "DEX", Constitution: "CON",
  Intelligence: "INT", Wisdom: "WIS", Charisma: "CHA",
};

const STAT_DESC: Record<keyof AbilityScores, string> = {
  Strength:     "Power & melee",
  Dexterity:    "Speed & stealth",
  Constitution: "Toughness & HP",
  Intelligence: "Learning & spells",
  Wisdom:       "Perception & will",
  Charisma:     "Influence & presence",
};

const CLASS_PRIORITY: Record<Class, (keyof AbilityScores)[]> = {
  Fighter:  ["Strength", "Constitution", "Dexterity", "Wisdom", "Charisma", "Intelligence"],
  Rogue:    ["Dexterity", "Charisma", "Intelligence", "Constitution", "Wisdom", "Strength"],
  Cleric:   ["Wisdom", "Constitution", "Strength", "Charisma", "Intelligence", "Dexterity"],
  Wizard:   ["Intelligence", "Constitution", "Dexterity", "Wisdom", "Charisma", "Strength"],
};

const CLASS_HINT: Record<Class, string> = {
  Fighter: "Fighters lean on Strength and Constitution — power through punishment.",
  Rogue:   "Rogues live in Dexterity — quick hands, quiet feet, and sharp instincts.",
  Cleric:  "Clerics channel Wisdom — the deeper the faith, the stronger the magic.",
  Wizard:  "Wizards run on Intelligence — every point unlocks more arcane potential.",
};

function modifier(score: number): string {
  const mod = Math.floor((score - 10) / 2);
  return mod >= 0 ? `+${mod}` : `${mod}`;
}

function roll4d6DropLowest(): number {
  const rolls = Array.from({ length: 4 }, () => Math.floor(Math.random() * 6) + 1);
  rolls.sort((a, b) => a - b);
  return rolls[1] + rolls[2] + rolls[3];
}

function generateScores(): number[] {
  return Array.from({ length: 6 }, roll4d6DropLowest).sort((a, b) => b - a);
}

interface AbilityScoresProps {
  charClass: Class;
  accentColor: string;
  scores: AbilityScores | null;
  onScoresChange: (s: AbilityScores) => void;
}

export function AbilityScoresPanel({ charClass, accentColor, scores, onScoresChange }: AbilityScoresProps) {
  const [rolling, setRolling] = useState(false);
  const ac = accentColor;

  const rollScores = useCallback(() => {
    setRolling(true);
    setTimeout(() => {
      const rolled = generateScores();
      const result = {} as AbilityScores;
      STAT_ORDER.forEach((stat, i) => { result[stat] = rolled[i]; });
      onScoresChange(result);
      setRolling(false);
    }, 350);
  }, [onScoresChange]);

  const autoAssign = useCallback(() => {
    setRolling(true);
    setTimeout(() => {
      const rolled = generateScores();
      const priority = CLASS_PRIORITY[charClass];
      const result = {} as AbilityScores;
      priority.forEach((stat, i) => { result[stat] = rolled[i]; });
      onScoresChange(result);
      setRolling(false);
    }, 350);
  }, [charClass, onScoresChange]);

  const primaryStat = CLASS_PRIORITY[charClass][0];

  return (
    <div className="flex flex-col gap-3">

      {/* What are ability scores */}
      <p className="text-xs font-crimson leading-relaxed" style={{ color: "rgba(185,180,205,0.65)" }}>
        Six scores define every character's natural abilities. Each one sets a{" "}
        <span style={{ color: `rgba(${ac},0.8)` }}>modifier</span> (shown below the score)
        — the number actually added to your dice rolls. A score of 10 is average;
        18 is exceptional.
      </p>

      {/* Class hint */}
      <div className="rounded-lg px-3 py-2 flex items-start gap-2"
        style={{ background: `rgba(${ac},0.07)`, border: `1px solid rgba(${ac},0.18)` }}>
        <span className="mt-0.5 flex-shrink-0" style={{ color: `rgba(${ac},0.7)` }}>◈</span>
        <p className="text-xs font-crimson leading-relaxed" style={{ color: `rgba(${ac},0.85)` }}>
          {CLASS_HINT[charClass]}{" "}
          <span className="opacity-60">Auto-Assign places your highest rolls here.</span>
        </p>
      </div>

      {/* Buttons */}
      <div className="flex gap-2">
        <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.95 }}
          onClick={rollScores} disabled={rolling}
          className="flex-1 py-2 rounded-lg border font-cinzel text-xs tracking-wider transition-all duration-200"
          style={{ background: `rgba(${ac},0.1)`, borderColor: `rgba(${ac},0.35)`, color: `rgba(${ac},0.9)` }}
          data-testid="button-roll-stats">
          {rolling ? "Rolling…" : "⚄ Roll Scores"}
        </motion.button>
        <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.95 }}
          onClick={autoAssign} disabled={rolling}
          className="flex-1 py-2 rounded-lg border font-cinzel text-xs tracking-wider transition-all duration-200"
          style={{ background: "rgba(0,0,0,0.3)", borderColor: "rgba(255,255,255,0.1)", color: "rgba(180,180,200,0.7)" }}
          data-testid="button-auto-assign">
          Auto-Assign
        </motion.button>
      </div>

      <p className="text-xs font-crimson italic opacity-35">
        Roll 4d6, drop the lowest die — repeat six times. Auto-Assign prioritises{" "}
        {STAT_ABBR[primaryStat]} for your class.
      </p>

      {/* Score grid */}
      <AnimatePresence mode="wait">
        {scores ? (
          <motion.div key="scores" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid grid-cols-3 gap-1.5">
            {STAT_ORDER.map((stat, i) => {
              const val = scores[stat];
              const mod = modifier(val);
              const isPrimary = CLASS_PRIORITY[charClass][0] === stat;
              return (
                <motion.div key={stat}
                  initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.06 }}
                  className="rounded-lg p-2 text-center relative"
                  style={{
                    background: isPrimary ? `rgba(${ac},0.12)` : "rgba(0,0,0,0.3)",
                    border: `1px solid ${isPrimary ? `rgba(${ac},0.4)` : "rgba(255,255,255,0.06)"}`,
                  }}>
                  {isPrimary && (
                    <div className="absolute -top-1.5 left-1/2 -translate-x-1/2">
                      <span className="text-[8px] font-cinzel px-1.5 py-0.5 rounded-full"
                        style={{ background: `rgba(${ac},0.9)`, color: "rgba(0,0,0,0.85)" }}>
                        primary
                      </span>
                    </div>
                  )}
                  <p className="text-xs font-cinzel tracking-wider mt-1"
                    style={{ color: isPrimary ? `rgba(${ac},0.9)` : "rgba(160,160,180,0.6)" }}>
                    {STAT_ABBR[stat]}
                  </p>
                  <motion.p className="text-xl font-cinzel font-bold leading-tight"
                    style={{ color: isPrimary ? `rgba(${ac},1)` : "rgba(220,215,235,0.85)" }}
                    initial={{ scale: 1.3 }} animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 280, damping: 18, delay: i * 0.06 }}>
                    {rolling ? "?" : val}
                  </motion.p>
                  <p className="text-xs font-crimson font-medium"
                    style={{ color: isPrimary ? `rgba(${ac},0.8)` : "rgba(140,140,160,0.6)" }}>
                    {rolling ? "" : mod}
                  </p>
                  <p className="text-[9px] font-crimson leading-tight mt-0.5"
                    style={{ color: "rgba(130,125,150,0.5)" }}>
                    {STAT_DESC[stat]}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        ) : (
          <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 0.5 }}
            className="rounded-lg p-5 text-center border border-dashed border-white/10">
            <p className="text-xs font-cinzel tracking-widest uppercase mb-1.5"
              style={{ color: "rgba(140,135,160,0.6)" }}>
              No scores yet
            </p>
            <p className="text-xs font-crimson italic text-muted-foreground">
              Roll randomly or let the app assign scores based on your class
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {scores && (
        <p className="text-xs font-crimson italic opacity-35 text-center">
          Modifier = (score − 10) ÷ 2, rounded down — added to relevant dice rolls
        </p>
      )}
    </div>
  );
}

export type { AbilityScores as AbilityScoresType };
