import { motion } from "framer-motion";
import { ForgedHero, RACE_COLORS, CLASS_COLORS, RACE_THEME } from "../../lib/types";
import { AbilityScores } from "./ability-scores";

interface ForgeResultProps {
  hero: ForgedHero;
  scores: AbilityScores | null;
  onSave: () => void;
  onCopy: () => void;
  onReset: () => void;
  onForgeAgain: () => void;
  saved: boolean;
}

const STAT_ORDER: (keyof AbilityScores)[] = [
  "Strength", "Dexterity", "Constitution", "Intelligence", "Wisdom", "Charisma"
];
const STAT_ABBR: Record<keyof AbilityScores, string> = {
  Strength: "STR", Dexterity: "DEX", Constitution: "CON",
  Intelligence: "INT", Wisdom: "WIS", Charisma: "CHA",
};

function modStr(score: number): string {
  const mod = Math.floor((score - 10) / 2);
  return mod >= 0 ? `+${mod}` : `${mod}`;
}

export function ForgeResult({ hero, scores, onSave, onCopy, onReset, onForgeAgain, saved }: ForgeResultProps) {
  const { character } = hero;
  const rc = RACE_COLORS[character.race];
  const cc = CLASS_COLORS[character.charClass];
  const theme = RACE_THEME[character.race];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative rounded-2xl overflow-hidden"
      style={{
        background: `linear-gradient(160deg, rgba(${rc},0.08) 0%, rgba(8,8,16,0.97) 35%, rgba(${cc},0.05) 100%)`,
        border: `1px solid rgba(${rc},0.4)`,
        boxShadow: `0 0 40px rgba(${rc},0.12), 0 0 80px rgba(${cc},0.06)`,
      }}
      data-testid="forge-result"
    >
      <div className="absolute top-0 left-0 right-0 h-[2px]"
        style={{ background: `linear-gradient(to right, transparent, rgba(${rc},0.9), rgba(${cc},0.6), transparent)` }} />

      <div className="relative p-5 z-10 space-y-4">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-xl font-cinzel font-bold text-white leading-tight">{character.name || "Nameless Hero"}</h2>
            <p className="text-xs font-crimson italic mt-0.5" style={{ color: `rgba(${rc},0.9)` }}>
              {character.race} {character.charClass} · {character.background}
            </p>
            <div className="flex flex-wrap gap-1 mt-1.5">
              {character.traits.map((t) => (
                <span key={t} className="text-xs px-2 py-0.5 rounded-full font-cinzel tracking-wide"
                  style={{ background: `rgba(${cc},0.1)`, border: `1px solid rgba(${cc},0.25)`, color: `rgba(${cc},0.9)` }}>
                  {t}
                </span>
              ))}
            </div>
          </div>
          <div className="px-2.5 py-1 rounded-lg text-xs font-cinzel tracking-wider flex-shrink-0"
            style={{ background: `rgba(${rc},0.12)`, border: `1px solid rgba(${rc},0.3)`, color: theme.accent }}>
            {theme.label}
          </div>
        </div>

        {/* Ability Scores mini */}
        {scores && (
          <div>
            <p className="text-xs font-cinzel tracking-widest uppercase mb-2" style={{ color: `rgba(${rc},0.5)` }}>Ability Scores</p>
            <div className="grid grid-cols-6 gap-1">
              {STAT_ORDER.map((stat) => (
                <div key={stat} className="rounded p-1 text-center"
                  style={{ background: "rgba(0,0,0,0.35)", border: `1px solid rgba(${rc},0.08)` }}>
                  <p className="text-[9px] font-cinzel" style={{ color: `rgba(${rc},0.5)` }}>{STAT_ABBR[stat]}</p>
                  <p className="text-sm font-cinzel font-bold text-white">{scores[stat]}</p>
                  <p className="text-[9px] font-crimson" style={{ color: `rgba(${rc},0.6)` }}>{modStr(scores[stat])}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Sections */}
        {[
          { label: "Appearance", content: hero.appearance },
          { label: "Backstory", content: hero.backstory },
          { label: "Personality", content: hero.personality },
        ].map(({ label, content }) => (
          <div key={label} className="rounded-lg p-3"
            style={{ background: "rgba(0,0,0,0.3)", border: `1px solid rgba(${rc},0.1)` }}>
            <p className="text-xs font-cinzel tracking-widest uppercase mb-1" style={{ color: `rgba(${rc},0.5)` }}>{label}</p>
            <p className="text-sm font-crimson leading-relaxed" style={{ color: "rgba(215,210,230,0.85)" }}>{content}</p>
          </div>
        ))}

        {/* Heroic feature */}
        <div className="rounded-lg p-3"
          style={{ background: `rgba(${cc},0.08)`, border: `1px solid rgba(${cc},0.25)` }}>
          <p className="text-xs font-cinzel tracking-widest uppercase mb-1" style={{ color: `rgba(${cc},0.7)` }}>
            ✦ Signature Ability
          </p>
          <p className="text-sm font-crimson leading-relaxed" style={{ color: "rgba(225,220,240,0.9)" }}>{hero.heroicFeature}</p>
        </div>

        {/* Flaw */}
        <div className="rounded-lg p-3"
          style={{ background: "rgba(180,40,60,0.07)", border: "1px solid rgba(180,40,60,0.2)" }}>
          <p className="text-xs font-cinzel tracking-widest uppercase mb-1" style={{ color: "rgba(200,80,80,0.7)" }}>
            ⚠ Flaw
          </p>
          <p className="text-sm font-crimson leading-relaxed" style={{ color: "rgba(215,200,200,0.85)" }}>{hero.flaw}</p>
        </div>

        {/* Party role */}
        <div className="rounded-lg p-3"
          style={{ background: "rgba(0,0,0,0.3)", border: `1px solid rgba(${rc},0.1)` }}>
          <p className="text-xs font-cinzel tracking-widest uppercase mb-1" style={{ color: `rgba(${rc},0.5)` }}>Party Role</p>
          <p className="text-sm font-crimson leading-relaxed" style={{ color: "rgba(215,210,230,0.85)" }}>{hero.partyRole}</p>
        </div>

        {/* Action buttons */}
        <div className="grid grid-cols-2 gap-2 pt-1">
          {[
            { label: saved ? "✓ Saved" : "Save Hero", action: onSave, primary: true, testId: "button-save-hero" },
            { label: "Copy Summary", action: onCopy, primary: false, testId: "button-copy-summary" },
            { label: "Forge Again", action: onForgeAgain, primary: false, testId: "button-forge-again" },
            { label: "Reset", action: onReset, primary: false, testId: "button-reset" },
          ].map(({ label, action, primary, testId }) => (
            <motion.button key={label} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
              onClick={action}
              className="py-2 rounded-lg border font-cinzel text-xs tracking-wider transition-all duration-200"
              style={{
                background: primary ? `rgba(${rc},0.18)` : "rgba(0,0,0,0.3)",
                borderColor: primary ? `rgba(${rc},0.5)` : "rgba(255,255,255,0.08)",
                color: primary ? `rgba(${rc},1)` : "rgba(180,180,200,0.7)",
                boxShadow: primary ? `0 0 12px rgba(${rc},0.2)` : "none",
              }}
              data-testid={testId}>
              {label}
            </motion.button>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
