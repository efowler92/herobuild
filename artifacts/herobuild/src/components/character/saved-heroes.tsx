import { motion, AnimatePresence } from "framer-motion";
import { ForgedHero, RACE_COLORS, CLASS_COLORS } from "../../lib/types";

interface SavedHeroesProps {
  heroes: ForgedHero[];
  onLoad: (hero: ForgedHero) => void;
  onDelete: (id: string) => void;
  accentColor: string;
}

export function SavedHeroes({ heroes, onLoad, onDelete, accentColor }: SavedHeroesProps) {
  const ac = accentColor;
  if (heroes.length === 0) return null;

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
      className="rounded-2xl p-4"
      style={{ background: "rgba(8,8,16,0.75)", backdropFilter: "blur(16px)", border: `1px solid rgba(${ac},0.15)` }}>
      <h3 className="text-xs font-cinzel tracking-[0.15em] uppercase mb-3" style={{ color: `rgba(${ac},0.6)` }}>
        Saved Heroes
      </h3>
      <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
        <AnimatePresence>
          {heroes.map((h, i) => {
            const rc = RACE_COLORS[h.character.race];
            const cc = CLASS_COLORS[h.character.charClass];
            const date = new Date(h.createdAt).toLocaleDateString([], { month: "short", day: "numeric" });
            return (
              <motion.div key={h.id}
                initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10, height: 0 }}
                transition={{ delay: i * 0.04 }}
                className="flex items-center gap-2 p-2 rounded-lg group cursor-pointer transition-all duration-200"
                style={{ background: "rgba(0,0,0,0.3)", border: `1px solid rgba(${rc},0.1)` }}
                onClick={() => onLoad(h)}
                data-testid={`saved-hero-${h.id}`}>
                <div className="w-7 h-7 rounded flex items-center justify-center text-xs font-cinzel font-bold flex-shrink-0"
                  style={{ background: `rgba(${rc},0.15)`, color: `rgba(${rc},0.9)` }}>
                  {h.character.name.charAt(0) || "?"}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-cinzel truncate" style={{ color: `rgba(${rc},0.9)` }}>
                    {h.character.name || "Nameless Hero"}
                  </p>
                  <p className="text-xs font-crimson italic truncate" style={{ color: `rgba(${cc},0.7)` }}>
                    {h.character.race} {h.character.charClass}
                  </p>
                </div>
                <div className="flex items-center gap-1.5 flex-shrink-0">
                  <span className="text-xs font-crimson text-muted-foreground opacity-50">{date}</span>
                  <button
                    onClick={(e) => { e.stopPropagation(); onDelete(h.id); }}
                    className="w-5 h-5 rounded text-xs opacity-0 group-hover:opacity-60 hover:!opacity-100 transition-opacity text-red-400"
                    data-testid={`delete-hero-${h.id}`}>
                    ×
                  </button>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
