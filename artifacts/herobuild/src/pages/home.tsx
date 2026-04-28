import { useMemo, useState, useCallback, useEffect, useRef } from "react";
import { useCharacter } from "../hooks/use-character";
import { useTypewriter } from "../hooks/use-typewriter";
import { useSavedHeroes } from "../hooks/use-saved-heroes";
import { VisualBuilder } from "../components/character/visual-builder";
import { DiceRoller } from "../components/character/dice-roller";
import { AbilityScoresPanel, AbilityScores } from "../components/character/ability-scores";
import { ForgeResult } from "../components/character/forge-result";
import { SavedHeroes } from "../components/character/saved-heroes";
import { motion, AnimatePresence } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Race, Class, ForgedHero,
  ALL_RACES, RACE_COLORS, CLASS_COLORS,
  RACE_THEME, CLASS_THEME,
  RACE_ICONS, CLASS_ICONS,
  TRAITS, BACKGROUNDS,
} from "../lib/types";
import { generateLore } from "../lib/lore";
import { forgeCharacter } from "../lib/forge";

type ForgeState = "idle" | "forging" | "forged";
type RightTab = "chronicle" | "dice";

const FORGE_STEPS = [
  "Gathering essence…",
  "Shaping lineage…",
  "Binding class path…",
  "Forging hero…",
];

function FloatingOrbs() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {[...Array(5)].map((_, i) => (
        <motion.div key={i} className="absolute rounded-full"
          style={{
            width: 180 + i * 60, height: 180 + i * 60,
            left: `${10 + i * 18}%`, top: `${15 + i * 12}%`,
            background: `radial-gradient(circle, rgba(${i % 2 === 0 ? "212,175,55" : "148,100,255"}, 0.04) 0%, transparent 70%)`,
            filter: "blur(30px)",
          }}
          animate={{ y: [0, -20, 0], x: [0, i % 2 === 0 ? 12 : -12, 0], opacity: [0.4, 0.7, 0.4] }}
          transition={{ duration: 8 + i * 1.5, repeat: Infinity, ease: "easeInOut", delay: i * 0.8 }} />
      ))}
    </div>
  );
}

function ForgeOverlay({ step, raceColor, classColor }: { step: number; raceColor: string; classColor: string }) {
  const particles = Array.from({ length: 24 });
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden"
      style={{ background: "rgba(4,4,10,0.92)", backdropFilter: "blur(8px)" }}
    >
      {/* Rising particles */}
      {particles.map((_, i) => {
        const x = 20 + (i / particles.length) * 60;
        const dur = 1.5 + Math.random() * 2;
        const size = 2 + (i % 4);
        const color = i % 3 === 0 ? raceColor : i % 3 === 1 ? classColor : "212,175,55";
        return (
          <motion.div key={i} className="absolute rounded-full pointer-events-none"
            style={{ width: size, height: size, left: `${x}%`, bottom: "10%", background: `rgba(${color},0.8)` }}
            animate={{ y: [-20, -(220 + Math.random() * 200)], x: [(Math.random() - 0.5) * 60], opacity: [0, 0.9, 0] }}
            transition={{ duration: dur, repeat: Infinity, delay: i * 0.12, ease: "easeOut" }} />
        );
      })}

      {/* Pulsing glow ring */}
      <motion.div className="absolute w-64 h-64 rounded-full pointer-events-none"
        style={{ background: `radial-gradient(circle, rgba(${raceColor},0.14) 0%, transparent 70%)`, filter: "blur(20px)" }}
        animate={{ scale: [1, 1.3, 1], opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }} />

      {/* Step text */}
      <div className="relative z-10 text-center px-8">
        <motion.div className="mb-6"
          animate={{ rotate: [0, 360] }} transition={{ duration: 6, repeat: Infinity, ease: "linear" }}>
          <span className="text-4xl" style={{ color: `rgba(${raceColor},0.9)` }}>⬡</span>
        </motion.div>
        <AnimatePresence mode="wait">
          <motion.p key={step}
            initial={{ opacity: 0, y: 14, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.94 }}
            transition={{ duration: 0.32 }}
            className="text-lg font-cinzel tracking-[0.2em]"
            style={{ color: `rgba(${raceColor},1)`, textShadow: `0 0 24px rgba(${raceColor},0.6)` }}>
            {FORGE_STEPS[step]}
          </motion.p>
        </AnimatePresence>
        <div className="flex justify-center gap-1.5 mt-4">
          {FORGE_STEPS.map((_, i) => (
            <motion.div key={i} className="h-1 rounded-full"
              style={{ background: `rgba(${raceColor},${i <= step ? 0.9 : 0.2})` }}
              animate={{ width: i <= step ? 20 : 8 }}
              transition={{ duration: 0.3 }} />
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export function Home() {
  const { character, updateCharacter, resetCharacter } = useCharacter();
  const { heroes, saveHero, deleteHero } = useSavedHeroes();

  const [forgeState, setForgeState] = useState<ForgeState>("idle");
  const [forgeStep, setForgeStep] = useState(0);
  const [forgedHero, setForgedHero] = useState<ForgedHero | null>(null);
  const [heroSaved, setHeroSaved] = useState(false);
  const [rightTab, setRightTab] = useState<RightTab>("chronicle");
  const [abilityScores, setAbilityScores] = useState<AbilityScores | null>(null);
  const pendingHeroRef = useRef<ForgedHero | null>(null);

  const raceTheme = RACE_THEME[character.race];
  const classTheme = CLASS_THEME[character.charClass];
  const raceColor = RACE_COLORS[character.race];
  const classColor = CLASS_COLORS[character.charClass];
  const accentBorder = `rgba(${raceColor}, 0.35)`;

  const loreText = useMemo(
    () => generateLore(character.name, character.race, character.charClass, character.traits, character.background),
    [character.name, character.race, character.charClass, character.traits, character.background]
  );
  const typedLore = useTypewriter(loreText, 22);

  const handleForge = useCallback(() => {
    if (forgeState !== "idle") return;
    setForgeStep(0);
    setForgeState("forging");
    setHeroSaved(false);

    const heroData: ForgedHero = {
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      character: { ...character },
      ...forgeCharacter(character),
    };
    pendingHeroRef.current = heroData;

    let step = 0;
    const interval = setInterval(() => {
      step++;
      if (step < FORGE_STEPS.length) {
        setForgeStep(step);
      } else {
        clearInterval(interval);
        setTimeout(() => {
          setForgedHero(pendingHeroRef.current);
          setForgeState("forged");
        }, 300);
      }
    }, 540);
  }, [forgeState, character]);

  const handleSave = useCallback(() => {
    if (forgedHero) {
      saveHero(forgedHero);
      setHeroSaved(true);
    }
  }, [forgedHero, saveHero]);

  const handleCopy = useCallback(() => {
    if (!forgedHero) return;
    const { character: c, appearance, backstory, personality, heroicFeature, flaw, partyRole } = forgedHero;
    const text = [
      `${c.name || "Nameless Hero"} — ${c.race} ${c.charClass} (${c.background})`,
      `Traits: ${c.traits.join(", ") || "None"}`,
      ``,
      `APPEARANCE\n${appearance}`,
      ``,
      `BACKSTORY\n${backstory}`,
      ``,
      `PERSONALITY\n${personality}`,
      ``,
      `SIGNATURE ABILITY\n${heroicFeature}`,
      ``,
      `FLAW\n${flaw}`,
      ``,
      `PARTY ROLE\n${partyRole}`,
    ].join("\n");
    navigator.clipboard.writeText(text).catch(() => {});
  }, [forgedHero]);

  const handleReset = useCallback(() => {
    setForgeState("idle");
    setForgedHero(null);
    setHeroSaved(false);
    resetCharacter();
    setAbilityScores(null);
  }, [resetCharacter]);

  const handleForgeAgain = useCallback(() => {
    setForgeState("idle");
    setForgedHero(null);
    setHeroSaved(false);
  }, []);

  const handleLoadHero = useCallback((hero: ForgedHero) => {
    updateCharacter(hero.character);
    setForgedHero(hero);
    setHeroSaved(true);
    setForgeState("forged");
  }, [updateCharacter]);

  const handleRaceSelect = useCallback((r: Race) => {
    updateCharacter({ race: r });
    if (forgeState === "forged") {
      setForgeState("idle");
      setForgedHero(null);
    }
  }, [updateCharacter, forgeState]);

  const handleClassSelect = useCallback((c: Class) => {
    updateCharacter({ charClass: c });
    if (forgeState === "forged") {
      setForgeState("idle");
      setForgedHero(null);
    }
  }, [updateCharacter, forgeState]);

  return (
    <div className="min-h-screen bg-background text-foreground font-sans relative overflow-x-hidden">
      <FloatingOrbs />

      {/* Forge Animation Overlay */}
      <AnimatePresence>
        {forgeState === "forging" && (
          <ForgeOverlay step={forgeStep} raceColor={raceColor} classColor={classColor} />
        )}
      </AnimatePresence>

      <div className="relative z-10 flex flex-col md:flex-row min-h-screen p-4 md:p-5 gap-4 max-w-[1400px] mx-auto w-full">

        {/* ── LEFT PANEL ─────────────────────────────── */}
        <motion.aside
          initial={{ opacity: 0, x: -28 }} animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="w-full md:w-[310px] flex-shrink-0 flex flex-col gap-3"
        >
          <div className="rounded-2xl p-5 flex flex-col gap-4"
            style={{
              background: "rgba(8,8,16,0.82)", backdropFilter: "blur(20px)",
              border: `1px solid ${accentBorder}`,
              boxShadow: `0 0 40px rgba(${raceColor},0.08), inset 0 1px 0 rgba(255,255,255,0.04)`,
            }}>

            {/* Title */}
            <div className="text-center pb-3 border-b" style={{ borderColor: accentBorder }}>
              <h1 className="text-2xl font-cinzel font-bold tracking-[0.2em]"
                style={{ color: `rgba(${raceColor},1)`, textShadow: `0 0 20px rgba(${raceColor},0.5)` }}>
                HeroBuild
              </h1>
              <p className="text-muted-foreground font-crimson italic mt-0.5 text-xs tracking-wider">Shape your destiny</p>
            </div>

            {/* Name */}
            <div className="space-y-1">
              <Label className="text-xs font-cinzel tracking-[0.15em] uppercase" style={{ color: `rgba(${raceColor},0.7)` }}>
                True Name
              </Label>
              <Input value={character.name} onChange={(e) => updateCharacter({ name: e.target.value })}
                className="font-crimson text-sm bg-black/40 border-white/10"
                data-testid="input-name" />
            </div>

            {/* Lineage — 15 races, 3-col scrollable */}
            <div className="space-y-1.5">
              <Label className="text-xs font-cinzel tracking-[0.15em] uppercase" style={{ color: `rgba(${raceColor},0.7)` }}>
                Lineage
              </Label>
              <div className="grid grid-cols-3 gap-1 max-h-[185px] overflow-y-auto pr-0.5 scrollbar-thin">
                {ALL_RACES.map((r) => {
                  const selected = character.race === r;
                  const rc = RACE_COLORS[r];
                  return (
                    <motion.button key={r}
                      onClick={() => handleRaceSelect(r)}
                      whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.94 }}
                      className="relative p-1.5 rounded-lg border font-cinzel text-[10px] tracking-wide transition-all duration-200 overflow-hidden"
                      style={{
                        background: selected ? `rgba(${rc},0.16)` : "rgba(0,0,0,0.35)",
                        borderColor: selected ? `rgba(${rc},0.7)` : "rgba(255,255,255,0.07)",
                        color: selected ? `rgba(${rc},1)` : "rgba(175,175,195,0.65)",
                        boxShadow: selected ? `0 0 10px rgba(${rc},0.25)` : "none",
                      }}
                      data-testid={`button-race-${r.toLowerCase().replace(" ", "-")}`}>
                      <span className="block text-center">{RACE_ICONS[r]}</span>
                      <span className="block text-center truncate">{r}</span>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* Calling */}
            <div className="space-y-1.5">
              <Label className="text-xs font-cinzel tracking-[0.15em] uppercase" style={{ color: `rgba(${raceColor},0.7)` }}>
                Calling
              </Label>
              <div className="grid grid-cols-2 gap-1.5">
                {(["Fighter", "Rogue", "Cleric", "Wizard"] as Class[]).map((c) => {
                  const selected = character.charClass === c;
                  const cc = CLASS_COLORS[c];
                  return (
                    <motion.button key={c}
                      onClick={() => handleClassSelect(c)}
                      whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.96 }}
                      className="relative p-2 rounded-lg border font-cinzel text-xs tracking-wider transition-all duration-200 overflow-hidden"
                      style={{
                        background: selected ? `rgba(${cc},0.14)` : "rgba(0,0,0,0.35)",
                        borderColor: selected ? `rgba(${cc},0.7)` : "rgba(255,255,255,0.07)",
                        color: selected ? `rgba(${cc},1)` : "rgba(175,175,195,0.65)",
                        boxShadow: selected ? `0 0 12px rgba(${cc},0.28)` : "none",
                      }}
                      data-testid={`button-class-${c.toLowerCase()}`}>
                      {selected && (
                        <motion.div layoutId="class-sel" className="absolute inset-0 rounded-lg"
                          style={{ background: `rgba(${cc},0.08)` }}
                          transition={{ type: "spring", stiffness: 300, damping: 30 }} />
                      )}
                      <span className="relative z-10">{CLASS_ICONS[c]} {c}</span>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* Background */}
            <div className="space-y-1">
              <Label className="text-xs font-cinzel tracking-[0.15em] uppercase" style={{ color: `rgba(${raceColor},0.7)` }}>
                Background
              </Label>
              <div className="relative">
                <select value={character.background}
                  onChange={(e) => updateCharacter({ background: e.target.value })}
                  className="herobuild-select w-full rounded-lg px-3 py-2 text-sm font-crimson appearance-none cursor-pointer outline-none"
                  style={{ background: "rgba(0,0,0,0.5)", border: `1px solid rgba(${raceColor},0.22)`, color: "rgba(215,210,235,0.9)" }}
                  data-testid="select-background">
                  {BACKGROUNDS.map((bg) => (
                    <option key={bg} value={bg} className="bg-[#0a0a14]">{bg}</option>
                  ))}
                </select>
                <div className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-xs" style={{ color: `rgba(${raceColor},0.5)` }}>▾</div>
              </div>
            </div>

            {/* Traits */}
            <div className="space-y-1.5">
              <Label className="text-xs font-cinzel tracking-[0.15em] uppercase" style={{ color: `rgba(${raceColor},0.7)` }}>
                Traits <span className="opacity-45 normal-case font-crimson tracking-normal">(up to 3)</span>
              </Label>
              <div className="flex flex-wrap gap-1">
                {TRAITS.map((t) => {
                  const isSel = character.traits.includes(t);
                  return (
                    <motion.button key={t}
                      onClick={() => {
                        if (isSel) updateCharacter({ traits: character.traits.filter((tr) => tr !== t) });
                        else if (character.traits.length < 3) updateCharacter({ traits: [...character.traits, t] });
                      }}
                      whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.93 }}
                      className="px-2 py-0.5 rounded-full border text-xs font-cinzel tracking-wide transition-all duration-200"
                      style={{
                        background: isSel ? `rgba(${raceColor},0.15)` : "rgba(0,0,0,0.3)",
                        borderColor: isSel ? `rgba(${raceColor},0.65)` : "rgba(255,255,255,0.07)",
                        color: isSel ? `rgba(${raceColor},1)` : "rgba(155,155,175,0.65)",
                        boxShadow: isSel ? `0 0 6px rgba(${raceColor},0.22)` : "none",
                      }}
                      data-testid={`trait-${t.toLowerCase()}`}>
                      {t}
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* Forge Button */}
            <motion.button
              onClick={handleForge}
              disabled={forgeState !== "idle"}
              whileHover={forgeState === "idle" ? { scale: 1.02 } : {}}
              whileTap={forgeState === "idle" ? { scale: 0.97 } : {}}
              className="w-full py-3 rounded-lg font-cinzel font-bold text-sm tracking-[0.18em] uppercase mt-1 relative overflow-hidden transition-all duration-300"
              style={{
                background: forgeState === "forged"
                  ? `rgba(${raceColor},0.12)`
                  : `linear-gradient(135deg, rgba(${raceColor},0.28) 0%, rgba(${classColor},0.28) 100%)`,
                border: `1px solid rgba(${raceColor},0.5)`,
                color: forgeState === "forged" ? `rgba(${raceColor},0.6)` : `rgba(${raceColor},1)`,
                boxShadow: forgeState === "idle" ? `0 0 18px rgba(${raceColor},0.2), 0 0 35px rgba(${classColor},0.08)` : "none",
                opacity: forgeState === "forging" ? 0.5 : 1,
              }}
              data-testid="button-forge">
              {forgeState === "idle" && (
                <motion.div className="absolute inset-0"
                  style={{ background: `linear-gradient(90deg, transparent, rgba(${raceColor},0.14), transparent)` }}
                  animate={{ x: ["-100%", "200%"] }} transition={{ duration: 2.5, repeat: Infinity, ease: "linear", repeatDelay: 1 }} />
              )}
              <span className="relative z-10">
                {forgeState === "forged" ? "✓ Hero Forged" : "⚔ Forge Character"}
              </span>
            </motion.button>
          </div>
        </motion.aside>

        {/* ── CENTER ─────────────────────────────────── */}
        <motion.main
          initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex-1 flex flex-col items-center gap-4 min-h-[500px]">

          {/* Character Preview */}
          <AnimatePresence mode="wait">
            <motion.div key={`preview-${character.race}-${character.charClass}`}
              initial={{ opacity: 0, scale: 0.93 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.93 }}
              transition={{ duration: 0.4 }}
              className="relative w-full max-w-[240px]">
              <div className="absolute inset-0 rounded-2xl pointer-events-none"
                style={{ background: `radial-gradient(ellipse at center, ${raceTheme.glow} 0%, transparent 70%)`, filter: "blur(22px)" }} />
              <div className="relative rounded-2xl p-2"
                style={{ border: `1px solid rgba(${raceColor},0.2)`, background: "rgba(6,6,12,0.6)", backdropFilter: "blur(12px)" }}>
                <div className="absolute top-2.5 left-3 right-3 flex justify-between items-center z-20">
                  <span className="font-cinzel text-[10px] tracking-widest opacity-60" style={{ color: raceTheme.accent }}>
                    {character.race.toUpperCase()}
                  </span>
                  <span className="font-cinzel text-[10px] tracking-widest opacity-60" style={{ color: `rgba(${classColor},1)` }}>
                    {character.charClass.toUpperCase()}
                  </span>
                </div>
                <VisualBuilder character={character} />
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="flex gap-2 text-center flex-wrap justify-center">
            <div className="px-2.5 py-1 rounded-lg text-xs font-cinzel tracking-wider"
              style={{ background: `rgba(${raceColor},0.1)`, border: `1px solid rgba(${raceColor},0.28)`, color: raceTheme.accent }}>
              {raceTheme.label}
            </div>
            <div className="px-2.5 py-1 rounded-lg text-xs font-cinzel tracking-wider"
              style={{ background: `rgba(${classColor},0.1)`, border: `1px solid rgba(${classColor},0.28)`, color: `rgba(${classColor},1)` }}>
              {classTheme.flavor}
            </div>
          </div>

          {/* Ability Scores panel (center, below preview) */}
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}
            className="w-full max-w-sm rounded-2xl p-4"
            style={{ background: "rgba(8,8,16,0.78)", backdropFilter: "blur(14px)", border: `1px solid rgba(${raceColor},0.18)` }}>
            <h3 className="text-xs font-cinzel tracking-[0.15em] uppercase mb-3" style={{ color: `rgba(${raceColor},0.6)` }}>
              Ability Scores
            </h3>
            <AbilityScoresPanel
              charClass={character.charClass}
              accentColor={raceColor}
              scores={abilityScores}
              onScoresChange={setAbilityScores} />
          </motion.div>
        </motion.main>

        {/* ── RIGHT PANEL ────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, x: 28 }} animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
          className="w-full md:w-[330px] flex-shrink-0 flex flex-col gap-3">

          <AnimatePresence mode="wait">
            {forgeState === "forged" && forgedHero ? (
              <motion.div key="forge-result" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                <ForgeResult
                  hero={forgedHero}
                  scores={abilityScores}
                  onSave={handleSave}
                  onCopy={handleCopy}
                  onReset={handleReset}
                  onForgeAgain={handleForgeAgain}
                  saved={heroSaved} />
              </motion.div>
            ) : (
              <motion.div key="tabs" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-col gap-3">
                {/* Tab switcher */}
                <div className="flex gap-1.5 p-1 rounded-xl" style={{ background: "rgba(0,0,0,0.4)" }}>
                  {(["chronicle", "dice"] as RightTab[]).map((tab) => (
                    <button key={tab}
                      onClick={() => setRightTab(tab)}
                      className="flex-1 py-1.5 rounded-lg font-cinzel text-xs tracking-wider transition-all duration-200"
                      style={{
                        background: rightTab === tab ? `rgba(${raceColor},0.14)` : "transparent",
                        color: rightTab === tab ? `rgba(${raceColor},1)` : "rgba(140,140,160,0.6)",
                        border: rightTab === tab ? `1px solid rgba(${raceColor},0.35)` : "1px solid transparent",
                      }}>
                      {tab === "chronicle" ? "Chronicle" : "Dice"}
                    </button>
                  ))}
                </div>

                <AnimatePresence mode="wait">
                  {rightTab === "chronicle" ? (
                    <motion.div key="chronicle" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 10 }}
                      className="flex flex-col gap-3">

                      {/* Hero Card */}
                      <div className="relative rounded-2xl overflow-hidden"
                        style={{
                          background: `linear-gradient(160deg, rgba(${raceColor},0.08) 0%, rgba(8,8,16,0.95) 40%, rgba(${classColor},0.06) 100%)`,
                          border: `1px solid rgba(${raceColor},0.32)`,
                          boxShadow: `0 0 28px rgba(${raceColor},0.08)`,
                        }}
                        data-testid="character-card">
                        <div className="absolute top-0 left-0 right-0 h-[2px]"
                          style={{ background: `linear-gradient(to right, transparent, rgba(${raceColor},0.8), rgba(${classColor},0.6), transparent)` }} />
                        <div className="relative p-4 z-10">
                          <div className="flex items-start justify-between mb-2.5">
                            <div>
                              <h2 className="text-lg font-cinzel font-bold text-white leading-tight">{character.name || "Nameless Hero"}</h2>
                              <p className="text-xs font-crimson italic mt-0.5" style={{ color: `rgba(${raceColor},0.9)` }}>
                                {character.race} {character.charClass} · {character.background}
                              </p>
                            </div>
                            <div className="w-9 h-9 rounded-lg flex items-center justify-center text-base font-cinzel font-bold flex-shrink-0"
                              style={{ background: `rgba(${raceColor},0.12)`, border: `1px solid rgba(${raceColor},0.28)`, color: `rgba(${raceColor},0.8)` }}>
                              {character.name.charAt(0) || "?"}
                            </div>
                          </div>
                          <div className="flex flex-wrap gap-1 mb-3">
                            {character.traits.length > 0 ? character.traits.map((t) => (
                              <span key={t} className="text-xs px-1.5 py-0.5 rounded-full font-cinzel tracking-wide"
                                style={{ background: `rgba(${classColor},0.1)`, border: `1px solid rgba(${classColor},0.22)`, color: `rgba(${classColor},0.9)` }}>
                                {t}
                              </span>
                            )) : <span className="text-xs text-muted-foreground font-crimson italic">No traits chosen</span>}
                          </div>
                          <div className="rounded-lg p-2.5" style={{ background: "rgba(0,0,0,0.35)", border: `1px solid rgba(${raceColor},0.1)` }}>
                            <p className="text-xs font-crimson text-muted-foreground mb-1 uppercase tracking-widest">Chronicle</p>
                            <p className="text-sm font-crimson leading-relaxed" style={{ color: "rgba(215,210,230,0.85)" }}>
                              {typedLore}
                              <motion.span animate={{ opacity: [1, 0] }} transition={{ duration: 0.6, repeat: Infinity }}
                                style={{ display: "inline-block", width: "2px", height: "11px", background: `rgba(${raceColor},0.7)`, marginLeft: "2px", verticalAlign: "middle" }} />
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Stats */}
                      <div className="rounded-2xl p-4"
                        style={{ background: "rgba(8,8,16,0.75)", backdropFilter: "blur(16px)", border: `1px solid rgba(${raceColor},0.17)` }}>
                        <h3 className="text-xs font-cinzel tracking-[0.15em] uppercase mb-2.5" style={{ color: `rgba(${raceColor},0.55)` }}>
                          Arcane Profile
                        </h3>
                        {[
                          { label: "Lineage", value: character.race, color: raceColor },
                          { label: "Path", value: character.charClass, color: classColor },
                          { label: "Origin", value: character.background, color: raceColor },
                        ].map(({ label, value, color }) => (
                          <div key={label} className="flex items-center justify-between py-1.5 border-b border-white/[0.04] last:border-0">
                            <span className="text-xs font-cinzel tracking-wider text-muted-foreground">{label}</span>
                            <span className="text-xs font-crimson font-medium" style={{ color: `rgba(${color},0.88)` }}>{value}</span>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div key="dice" initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }}>
                      <div className="rounded-2xl p-4"
                        style={{ background: "rgba(8,8,16,0.78)", backdropFilter: "blur(16px)", border: `1px solid rgba(${raceColor},0.18)` }}>
                        <h3 className="text-xs font-cinzel tracking-[0.15em] uppercase mb-3" style={{ color: `rgba(${raceColor},0.6)` }}>
                          Dice Roller
                        </h3>
                        <DiceRoller accentColor={raceColor} />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Saved Heroes */}
          {heroes.length > 0 && (
            <SavedHeroes
              heroes={heroes}
              onLoad={handleLoadHero}
              onDelete={deleteHero}
              accentColor={raceColor} />
          )}
        </motion.div>

      </div>
    </div>
  );
}
