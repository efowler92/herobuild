import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface RollEntry {
  id: string;
  die: number;
  roll: number;
  modifier: number;
  total: number;
  time: string;
}

const DICE = [4, 6, 8, 10, 12, 20, 100];

const DIE_HINTS: Partial<Record<number, string>> = {
  20: "Used for ability checks, attacks, and saving throws",
  6: "Damage die for swords, fireballs, and hit points",
  4: "Dagger and magic missile damage",
  8: "Longsword and healing spells",
  10: "Heavy weapons and spells",
  12: "Greataxe and barbarian hit points",
  100: "Percentile — for wild magic and random tables",
};

function rollDie(sides: number): number {
  return Math.floor(Math.random() * sides) + 1;
}

interface DiceRollerProps {
  accentColor: string;
}

export function DiceRoller({ accentColor }: DiceRollerProps) {
  const [modifier, setModifier] = useState(0);
  const [lastRoll, setLastRoll] = useState<RollEntry | null>(null);
  const [history, setHistory] = useState<RollEntry[]>([]);
  const [rolling, setRolling] = useState(false);

  const handleRoll = useCallback((sides: number) => {
    setRolling(true);
    setTimeout(() => {
      const roll = rollDie(sides);
      const total = roll + modifier;
      const entry: RollEntry = {
        id: crypto.randomUUID(),
        die: sides,
        roll,
        modifier,
        total,
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };
      setLastRoll(entry);
      setHistory((prev) => [entry, ...prev].slice(0, 15));
      setRolling(false);
    }, 220);
  }, [modifier]);

  const ac = accentColor;

  return (
    <div className="flex flex-col gap-4">
      {/* Dice grid */}
      <div>
        <p className="text-xs font-cinzel tracking-widest uppercase mb-2" style={{ color: `rgba(${ac},0.6)` }}>
          Dice
        </p>
        <div className="grid grid-cols-4 gap-1.5">
          {DICE.map((d) => (
            <motion.button
              key={d}
              onClick={() => handleRoll(d)}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.9 }}
              className="relative py-2.5 rounded-lg font-cinzel text-xs font-bold tracking-wider border transition-all duration-200 overflow-hidden"
              style={{
                background: `rgba(${ac},0.08)`,
                borderColor: `rgba(${ac},0.3)`,
                color: `rgba(${ac},0.9)`,
              }}
              data-testid={`button-die-d${d}`}
            >
              <motion.div className="absolute inset-0 rounded-lg"
                style={{ background: `rgba(${ac},0.15)` }}
                initial={{ opacity: 0 }} whileHover={{ opacity: 1 }} />
              <span className="relative z-10">d{d}</span>
            </motion.button>
          ))}
        </div>
        <p className="text-xs font-crimson italic mt-2 opacity-50">
          {lastRoll ? (DIE_HINTS[lastRoll.die] ?? "") : "Click a die to roll it"}
        </p>
      </div>

      {/* Modifier */}
      <div className="flex items-center gap-3">
        <span className="text-xs font-cinzel tracking-wider uppercase" style={{ color: `rgba(${ac},0.6)` }}>Modifier</span>
        <div className="flex items-center gap-1">
          <motion.button whileTap={{ scale: 0.9 }}
            onClick={() => setModifier((m) => Math.max(-20, m - 1))}
            className="w-7 h-7 rounded border font-cinzel font-bold text-sm"
            style={{ background: `rgba(${ac},0.08)`, borderColor: `rgba(${ac},0.25)`, color: `rgba(${ac},0.8)` }}
            data-testid="button-mod-decrease">−</motion.button>
          <span className="w-10 text-center font-cinzel font-bold text-sm" style={{ color: `rgba(${ac},1)` }}>
            {modifier >= 0 ? `+${modifier}` : modifier}
          </span>
          <motion.button whileTap={{ scale: 0.9 }}
            onClick={() => setModifier((m) => Math.min(20, m + 1))}
            className="w-7 h-7 rounded border font-cinzel font-bold text-sm"
            style={{ background: `rgba(${ac},0.08)`, borderColor: `rgba(${ac},0.25)`, color: `rgba(${ac},0.8)` }}
            data-testid="button-mod-increase">+</motion.button>
        </div>
        <p className="text-xs font-crimson italic opacity-40 flex-1">Bonus added to each roll</p>
      </div>

      {/* Result */}
      <AnimatePresence mode="wait">
        {lastRoll && (
          <motion.div
            key={lastRoll.id}
            initial={{ opacity: 0, scale: 0.88, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="rounded-xl p-3 text-center relative overflow-hidden"
            style={{ background: `rgba(${ac},0.08)`, border: `1px solid rgba(${ac},0.3)` }}
          >
            <motion.div className="absolute inset-0"
              style={{ background: `radial-gradient(circle at center, rgba(${ac},0.12) 0%, transparent 70%)` }}
              animate={{ opacity: [0.6, 1, 0.6] }} transition={{ duration: 2.5, repeat: Infinity }} />
            <div className="relative z-10">
              <p className="text-xs font-cinzel tracking-widest uppercase mb-1" style={{ color: `rgba(${ac},0.6)` }}>
                d{lastRoll.die} roll
              </p>
              {rolling ? (
                <motion.p className="text-4xl font-cinzel font-bold" style={{ color: `rgba(${ac},1)` }}
                  animate={{ opacity: [0.4, 1] }} transition={{ duration: 0.15, repeat: Infinity }}>
                  ?
                </motion.p>
              ) : (
                <motion.p className="text-4xl font-cinzel font-bold"
                  style={{ color: `rgba(${ac},1)`, textShadow: `0 0 20px rgba(${ac},0.6)` }}
                  initial={{ scale: 1.4, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", stiffness: 260, damping: 18 }}>
                  {lastRoll.total}
                </motion.p>
              )}
              {lastRoll.modifier !== 0 && (
                <p className="text-xs font-crimson mt-1" style={{ color: `rgba(${ac},0.6)` }}>
                  {lastRoll.roll} {lastRoll.modifier > 0 ? "+" : ""}{lastRoll.modifier} = {lastRoll.total}
                </p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* History */}
      {history.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <p className="text-xs font-cinzel tracking-widest uppercase" style={{ color: `rgba(${ac},0.5)` }}>History</p>
            <button onClick={() => setHistory([])}
              className="text-xs font-crimson italic opacity-40 hover:opacity-70 transition-opacity"
              data-testid="button-clear-history">Clear</button>
          </div>
          <div className="space-y-1 max-h-36 overflow-y-auto pr-1">
            {history.map((h, i) => (
              <motion.div key={h.id} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.03 }}
                className="flex items-center justify-between text-xs px-2 py-1 rounded"
                style={{ background: "rgba(0,0,0,0.25)", opacity: 1 - i * 0.05 }}>
                <span className="font-cinzel" style={{ color: `rgba(${ac},0.7)` }}>d{h.die}</span>
                {h.modifier !== 0 && <span className="font-crimson text-muted-foreground">{h.modifier > 0 ? "+" : ""}{h.modifier}</span>}
                <span className="font-cinzel font-bold" style={{ color: `rgba(${ac},0.9)` }}>{h.total}</span>
                <span className="font-crimson text-muted-foreground">{h.time}</span>
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
