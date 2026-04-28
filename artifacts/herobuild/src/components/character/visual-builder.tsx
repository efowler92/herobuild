import { motion, AnimatePresence } from "framer-motion";
import { CharacterData, RACE_COLORS, CLASS_COLORS, Race } from "../../lib/types";

interface VisualBuilderProps {
  character: CharacterData;
}

function AuraParticles({ color, count = 6 }: { color: string; count?: number }) {
  return (
    <>
      {Array.from({ length: count }).map((_, i) => {
        const x = 60 + Math.sin((i / count) * Math.PI * 2) * 48 + 40;
        const delay = (i / count) * 3;
        const size = 2.5 + (i % 3);
        return (
          <motion.circle
            key={i} cx={x} cy={290 - i * 28} r={size}
            fill={`rgba(${color}, 0.6)`}
            initial={{ opacity: 0, y: 0 }}
            animate={{ opacity: [0, 0.7, 0], y: [-8, -55 - i * 8], x: [0, Math.sin(i * 1.5) * 14] }}
            transition={{ duration: 3 + i * 0.4, delay, repeat: Infinity, ease: "easeOut" }}
          />
        );
      })}
    </>
  );
}

/* ── Equipment ──────────────────────────────────────── */
function WizardStaff({ color }: { color: string }) {
  return (
    <g>
      <line x1="168" y1="290" x2="168" y2="85" stroke={`rgba(${color},0.7)`} strokeWidth="4" strokeLinecap="round" />
      <line x1="160" y1="90" x2="176" y2="90" stroke={`rgba(${color},0.9)`} strokeWidth="3" strokeLinecap="round" />
      <motion.circle cx="168" cy="76" r="11" fill={`rgba(${color},0.15)`} stroke={`rgba(${color},0.9)`} strokeWidth="2"
        animate={{ r: [11, 14, 11], opacity: [0.9, 1, 0.9] }} transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }} />
      <motion.circle cx="168" cy="76" r="6" fill={`rgba(${color},0.9)`}
        animate={{ r: [6, 8, 6] }} transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut", delay: 0.2 }} />
    </g>
  );
}

function FighterWeapons({ color }: { color: string }) {
  return (
    <g>
      <path d="M 168,285 L 162,140 L 162,130 L 168,115 L 174,130 L 174,140 Z" fill={`rgba(${color},0.85)`} stroke={`rgba(${color},0.5)`} strokeWidth="1" />
      <line x1="158" y1="175" x2="178" y2="175" stroke={`rgba(${color},0.8)`} strokeWidth="5" strokeLinecap="round" />
      <path d="M 25,170 Q 18,148 25,140 Q 35,130 45,138 L 52,175 L 45,220 Q 22,210 25,170 Z" fill={`rgba(${color},0.12)`} stroke={`rgba(${color},0.8)`} strokeWidth="3" />
    </g>
  );
}

function RogueDaggers({ color }: { color: string }) {
  return (
    <g>
      <motion.g animate={{ rotate: [-3, 3, -3] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }} style={{ transformOrigin: "38px 225px" }}>
        <path d="M 34,185 L 38,240 L 42,185 Z" fill={`rgba(${color},0.9)`} />
        <line x1="38" y1="238" x2="38" y2="255" stroke={`rgba(${color},0.6)`} strokeWidth="3" strokeLinecap="round" />
        <line x1="31" y1="235" x2="45" y2="235" stroke={`rgba(${color},0.8)`} strokeWidth="3" strokeLinecap="round" />
      </motion.g>
      <motion.g animate={{ rotate: [3, -3, 3] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }} style={{ transformOrigin: "162px 225px" }}>
        <path d="M 156,185 L 160,240 L 164,185 Z" fill={`rgba(${color},0.9)`} />
        <line x1="160" y1="238" x2="160" y2="255" stroke={`rgba(${color},0.6)`} strokeWidth="3" strokeLinecap="round" />
        <line x1="153" y1="235" x2="167" y2="235" stroke={`rgba(${color},0.8)`} strokeWidth="3" strokeLinecap="round" />
      </motion.g>
    </g>
  );
}

function ClericWeapon({ color }: { color: string }) {
  return (
    <g>
      <line x1="168" y1="290" x2="168" y2="145" stroke={`rgba(${color},0.75)`} strokeWidth="5" strokeLinecap="round" />
      <motion.g animate={{ opacity: [0.7, 1, 0.7] }} transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}>
        <line x1="155" y1="100" x2="181" y2="100" stroke={`rgba(${color},0.95)`} strokeWidth="5" strokeLinecap="round" />
        <line x1="168" y1="85" x2="168" y2="118" stroke={`rgba(${color},0.95)`} strokeWidth="5" strokeLinecap="round" />
      </motion.g>
      <motion.circle cx="168" cy="100" r="22" fill="none" stroke={`rgba(${color},0.3)`} strokeWidth="1"
        animate={{ r: [22, 30, 22], opacity: [0.3, 0.1, 0.3] }} transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }} />
    </g>
  );
}

/* ── Race Head Features ────────────────────────────── */
function RaceFeatures({ race, raceColor }: { race: Race; raceColor: string }) {
  const rc = raceColor;
  switch (race) {
    case "Elf":
      return <>
        <path d="M 76,152 Q 50,115 56,135 Q 60,155 76,162" fill="rgba(8,8,14,0.92)" stroke={`rgba(${rc},0.85)`} strokeWidth="2" />
        <path d="M 124,152 Q 150,115 144,135 Q 140,155 124,162" fill="rgba(8,8,14,0.92)" stroke={`rgba(${rc},0.85)`} strokeWidth="2" />
      </>;
    case "Half-Elf":
      return <>
        <path d="M 78,150 Q 62,126 66,138 Q 69,150 78,156" fill="rgba(8,8,14,0.9)" stroke={`rgba(${rc},0.75)`} strokeWidth="1.5" />
        <path d="M 122,150 Q 138,126 134,138 Q 131,150 122,156" fill="rgba(8,8,14,0.9)" stroke={`rgba(${rc},0.75)`} strokeWidth="1.5" />
      </>;
    case "Tiefling":
      return <>
        <motion.path d="M 88,130 Q 78,100 72,88" fill="none" stroke={`rgba(${rc},1)`} strokeWidth="3.5" strokeLinecap="round"
          animate={{ opacity: [0.8, 1, 0.8] }} transition={{ duration: 2.5, repeat: Infinity }} />
        <motion.path d="M 112,130 Q 122,100 128,88" fill="none" stroke={`rgba(${rc},1)`} strokeWidth="3.5" strokeLinecap="round"
          animate={{ opacity: [0.8, 1, 0.8] }} transition={{ duration: 2.5, repeat: Infinity, delay: 0.3 }} />
        <motion.path d="M 100,125 Q 95,110 100,100" fill="none" stroke={`rgba(${rc},0.7)`} strokeWidth="2.5" strokeLinecap="round"
          animate={{ opacity: [0.5, 0.9, 0.5] }} transition={{ duration: 3, repeat: Infinity, delay: 0.6 }} />
      </>;
    case "Dwarf":
      return <>
        <path d="M 80,175 Q 90,205 100,208 Q 110,205 120,175" fill="none" stroke={`rgba(${rc},0.75)`} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 84,180 Q 92,196 100,198 Q 108,196 116,180" fill="rgba(8,8,14,0.5)" stroke={`rgba(${rc},0.5)`} strokeWidth="1.5" />
      </>;
    case "Halfling":
      return <>
        <circle cx="100" cy="155" r="32" fill="rgba(8,8,14,0.95)" stroke={`rgba(${rc},0.8)`} strokeWidth="2" />
        <path d="M 82,145 Q 80,138 84,136 Q 88,134 90,140" fill="rgba(8,8,14,0.6)" stroke={`rgba(${rc},0.5)`} strokeWidth="1.5" strokeLinecap="round" />
        <path d="M 118,145 Q 120,138 116,136 Q 112,134 110,140" fill="rgba(8,8,14,0.6)" stroke={`rgba(${rc},0.5)`} strokeWidth="1.5" strokeLinecap="round" />
      </>;
    case "Dragonborn":
      return <>
        <path d="M 87,125 Q 72,95 65,82" fill="none" stroke={`rgba(${rc},0.95)`} strokeWidth="4" strokeLinecap="round" />
        <path d="M 113,125 Q 128,95 135,82" fill="none" stroke={`rgba(${rc},0.95)`} strokeWidth="4" strokeLinecap="round" />
        <circle cx="100" cy="155" r="30" fill="rgba(8,8,14,0.95)" stroke={`rgba(${rc},0.8)`} strokeWidth="2" strokeDasharray="4 3" />
        <circle cx="100" cy="155" r="26" fill="rgba(8,8,14,0.8)" stroke={`rgba(${rc},0.3)`} strokeWidth="1" />
      </>;
    case "Gnome":
      return <>
        <circle cx="100" cy="152" r="34" fill="rgba(8,8,14,0.95)" stroke={`rgba(${rc},0.8)`} strokeWidth="2" />
        <path d="M 68,145 Q 60,128 64,118 Q 68,108 74,115 L 76,135" fill="rgba(8,8,14,0.9)" stroke={`rgba(${rc},0.8)`} strokeWidth="1.5" strokeLinecap="round" />
        <path d="M 132,145 Q 140,128 136,118 Q 132,108 126,115 L 124,135" fill="rgba(8,8,14,0.9)" stroke={`rgba(${rc},0.8)`} strokeWidth="1.5" strokeLinecap="round" />
      </>;
    case "Half-Orc":
      return <>
        <path d="M 94,178 Q 90,190 88,198" fill="none" stroke={`rgba(${rc},0.9)`} strokeWidth="3" strokeLinecap="round" />
        <path d="M 106,178 Q 110,190 112,198" fill="none" stroke={`rgba(${rc},0.9)`} strokeWidth="3" strokeLinecap="round" />
        <path d="M 74,148 L 76,140" stroke={`rgba(${rc},0.4)`} strokeWidth="2" strokeLinecap="round" />
      </>;
    case "Aasimar":
      return <>
        <motion.circle cx="100" cy="118" r="20" fill="none" stroke={`rgba(${rc},0.6)`} strokeWidth="2"
          animate={{ r: [20, 25, 20], opacity: [0.6, 0.3, 0.6] }} transition={{ duration: 3, repeat: Infinity }} />
        <motion.circle cx="100" cy="118" r="14" fill={`rgba(${rc},0.08)`} stroke={`rgba(${rc},0.9)`} strokeWidth="1.5"
          animate={{ opacity: [0.9, 1, 0.9] }} transition={{ duration: 2, repeat: Infinity }} />
        <motion.line x1="87" y1="118" x2="113" y2="118" stroke={`rgba(${rc},0.7)`} strokeWidth="1"
          animate={{ opacity: [0.7, 1, 0.7] }} transition={{ duration: 2, repeat: Infinity, delay: 0.5 }} />
        <motion.line x1="100" y1="105" x2="100" y2="131" stroke={`rgba(${rc},0.7)`} strokeWidth="1"
          animate={{ opacity: [0.7, 1, 0.7] }} transition={{ duration: 2, repeat: Infinity, delay: 0.5 }} />
      </>;
    case "Genasi":
      return <>
        <motion.circle cx="100" cy="155" r="35" fill="none" stroke={`rgba(${rc},0.4)`} strokeWidth="1" strokeDasharray="6 4"
          animate={{ rotate: [0, 360] }} transition={{ duration: 8, repeat: Infinity, ease: "linear" }} style={{ transformOrigin: "100px 155px" }} />
        <motion.circle cx="100" cy="155" r="28" fill="none" stroke={`rgba(${rc},0.25)`} strokeWidth="1" strokeDasharray="4 6"
          animate={{ rotate: [360, 0] }} transition={{ duration: 12, repeat: Infinity, ease: "linear" }} style={{ transformOrigin: "100px 155px" }} />
      </>;
    case "Tabaxi":
      return <>
        <path d="M 82,127 L 74,105 L 91,122" fill="rgba(8,8,14,0.9)" stroke={`rgba(${rc},0.85)`} strokeWidth="2" strokeLinejoin="round" />
        <path d="M 118,127 L 126,105 L 109,122" fill="rgba(8,8,14,0.9)" stroke={`rgba(${rc},0.85)`} strokeWidth="2" strokeLinejoin="round" />
        <motion.path d="M 145,235 Q 165,270 150,300 Q 140,320 130,310"
          fill="none" stroke={`rgba(${rc},0.7)`} strokeWidth="3" strokeLinecap="round"
          animate={{ d: ["M 145,235 Q 165,270 150,300 Q 140,320 130,310", "M 148,235 Q 168,262 155,295 Q 145,318 133,308", "M 145,235 Q 165,270 150,300 Q 140,320 130,310"] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }} />
      </>;
    case "Firbolg":
      return <>
        <path d="M 72,145 Q 55,130 52,118 Q 50,106 58,108 Q 64,110 68,125" fill="rgba(8,8,14,0.85)" stroke={`rgba(${rc},0.7)`} strokeWidth="2" />
        <path d="M 128,145 Q 145,130 148,118 Q 150,106 142,108 Q 136,110 132,125" fill="rgba(8,8,14,0.85)" stroke={`rgba(${rc},0.7)`} strokeWidth="2" />
        <path d="M 85,128 Q 80,115 86,112 Q 90,110 93,118" fill={`rgba(${rc},0.2)`} stroke={`rgba(${rc},0.6)`} strokeWidth="1.5" strokeLinecap="round" />
        <path d="M 115,128 Q 120,115 114,112 Q 110,110 107,118" fill={`rgba(${rc},0.2)`} stroke={`rgba(${rc},0.6)`} strokeWidth="1.5" strokeLinecap="round" />
      </>;
    case "Goblin":
      return <>
        <path d="M 76,148 Q 52,135 48,115 Q 46,98 56,104 L 74,132" fill="rgba(8,8,14,0.9)" stroke={`rgba(${rc},0.8)`} strokeWidth="2" strokeLinejoin="round" />
        <path d="M 124,148 Q 148,135 152,115 Q 154,98 144,104 L 126,132" fill="rgba(8,8,14,0.9)" stroke={`rgba(${rc},0.8)`} strokeWidth="2" strokeLinejoin="round" />
        <circle cx="100" cy="152" r="27" fill="rgba(8,8,14,0.95)" stroke={`rgba(${rc},0.8)`} strokeWidth="2" />
        <circle cx="91" cy="150" r="5" fill={`rgba(${rc},0.7)`} />
        <circle cx="109" cy="150" r="5" fill={`rgba(${rc},0.7)`} />
      </>;
    case "Orc":
      return <>
        <circle cx="100" cy="155" r="32" fill="rgba(8,8,14,0.95)" stroke={`rgba(${rc},0.8)`} strokeWidth="2.5" />
        <path d="M 92,178 Q 88,195 86,205" fill="none" stroke={`rgba(${rc},0.95)`} strokeWidth="4" strokeLinecap="round" />
        <path d="M 108,178 Q 112,195 114,205" fill="none" stroke={`rgba(${rc},0.95)`} strokeWidth="4" strokeLinecap="round" />
        <path d="M 74,148 L 82,142" stroke={`rgba(${rc},0.5)`} strokeWidth="3" strokeLinecap="round" />
        <path d="M 126,148 L 118,142" stroke={`rgba(${rc},0.5)`} strokeWidth="3" strokeLinecap="round" />
      </>;
    default:
      return null;
  }
}

/* ── Body scale per race ───────────────────────────── */
function getBodyScale(race: Race) {
  const scales: Partial<Record<Race, [number, number]>> = {
    Dwarf: [1.12, 0.88],
    Halfling: [0.93, 0.80],
    Gnome: [0.88, 0.77],
    Goblin: [0.91, 0.80],
    Dragonborn: [1.08, 1.03],
    Orc: [1.14, 1.01],
    "Half-Orc": [1.08, 1.0],
    Firbolg: [0.97, 1.08],
  };
  return scales[race] ?? [1, 1];
}

/* ── Default head (no special features) ───────────── */
function DefaultHead({ raceColor }: { raceColor: string }) {
  return (
    <ellipse cx="100" cy="155" rx="26" ry="30"
      fill="rgba(8,8,14,0.96)"
      stroke={`rgba(${raceColor},0.8)`}
      strokeWidth="2"
    />
  );
}

/* ── Main Component ────────────────────────────────── */
export function VisualBuilder({ character }: VisualBuilderProps) {
  const raceColor = RACE_COLORS[character.race];
  const classColor = CLASS_COLORS[character.charClass];
  const [scaleX, scaleY] = getBodyScale(character.race);

  const isMagical = ["Wizard", "Cleric"].includes(character.charClass)
    || ["Elf", "Tiefling", "Aasimar", "Genasi", "Firbolg"].includes(character.race);

  const usesCustomHead = ["Halfling", "Dragonborn", "Gnome", "Goblin", "Orc"].includes(character.race);

  return (
    <div className="relative w-full max-w-xs mx-auto" style={{ aspectRatio: "3/4" }}>
      <motion.div className="absolute inset-0 rounded-full pointer-events-none"
        style={{ background: `radial-gradient(ellipse at center, rgba(${raceColor},0.18) 0%, rgba(${raceColor},0.06) 45%, transparent 70%)`, filter: "blur(24px)" }}
        animate={{ opacity: [0.7, 1, 0.7], scale: [1, 1.04, 1] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }} />
      {isMagical && (
        <motion.div className="absolute inset-0 rounded-full pointer-events-none"
          style={{ background: `radial-gradient(ellipse at 60% 40%, rgba(${classColor},0.12) 0%, transparent 60%)`, filter: "blur(16px)" }}
          animate={{ opacity: [0.4, 0.9, 0.4] }} transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.5 }} />
      )}

      <div className="relative z-10 w-full h-full flex items-center justify-center">
        <svg viewBox="0 0 200 360" className="w-full h-full overflow-visible">
          <defs>
            <filter id="glow-r"><feGaussianBlur stdDeviation="3" result="b" /><feComposite in="SourceGraphic" in2="b" operator="over" /></filter>
            <filter id="glow-c"><feGaussianBlur stdDeviation="4" result="b" /><feComposite in="SourceGraphic" in2="b" operator="over" /></filter>
          </defs>

          {isMagical && <AuraParticles color={raceColor} count={7} />}

          {/* Body */}
          <motion.g key={`body-${character.race}`} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
            style={{ transformOrigin: "100px 230px", scaleX, scaleY }}>
            <motion.g animate={{ y: [0, -4, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}>
              <path d="M 55,355 L 62,235 L 55,210 L 75,195 L 100,200 L 125,195 L 145,210 L 138,235 L 145,355 Z"
                fill="rgba(8,8,14,0.96)" stroke={`rgba(${raceColor},0.5)`} strokeWidth="1.5" />
              <path d="M 70,210 Q 55,215 42,230 Q 35,250 40,270 L 52,240 L 62,235"
                fill="rgba(8,8,14,0.9)" stroke={`rgba(${raceColor},0.4)`} strokeWidth="1.5" />
              <path d="M 130,210 Q 145,215 158,230 Q 165,250 160,270 L 148,240 L 138,235"
                fill="rgba(8,8,14,0.9)" stroke={`rgba(${raceColor},0.4)`} strokeWidth="1.5" />
              <rect x="91" y="195" width="18" height="18" rx="3" fill="rgba(8,8,14,0.96)" stroke={`rgba(${raceColor},0.4)`} strokeWidth="1.5" />
            </motion.g>
          </motion.g>

          {/* Head */}
          <AnimatePresence mode="wait">
            <motion.g key={`head-${character.race}`}
              initial={{ opacity: 0, scale: 0.9, y: -10 }}
              animate={{ opacity: 1, scale: 1, y: [0, -4, 0] }}
              exit={{ opacity: 0, scale: 0.9, y: -10 }}
              transition={{ opacity: { duration: 0.4 }, scale: { duration: 0.4 }, y: { duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.1 } }}
              filter="url(#glow-r)"
            >
              {!usesCustomHead && (
                <DefaultHead raceColor={raceColor} />
              )}
              <RaceFeatures race={character.race} raceColor={raceColor} />
              {/* Eyes */}
              <motion.circle cx="91" cy="153" r="3.5" fill={`rgba(${raceColor},0.7)`}
                animate={{ opacity: [0.6, 1, 0.6] }} transition={{ duration: 3, repeat: Infinity }} />
              <motion.circle cx="109" cy="153" r="3.5" fill={`rgba(${raceColor},0.7)`}
                animate={{ opacity: [0.6, 1, 0.6] }} transition={{ duration: 3, repeat: Infinity, delay: 0.15 }} />
              <motion.circle cx="91" cy="153" r="1.5" fill={`rgba(${raceColor},1)`}
                animate={{ opacity: [0.7, 1, 0.7] }} transition={{ duration: 3, repeat: Infinity }} />
              <motion.circle cx="109" cy="153" r="1.5" fill={`rgba(${raceColor},1)`}
                animate={{ opacity: [0.7, 1, 0.7] }} transition={{ duration: 3, repeat: Infinity, delay: 0.15 }} />
            </motion.g>
          </AnimatePresence>

          {/* Equipment */}
          <AnimatePresence mode="wait">
            <motion.g key={`equip-${character.charClass}`}
              initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.85 }}
              transition={{ duration: 0.45, delay: 0.1 }} filter="url(#glow-c)">
              {character.charClass === "Wizard" && <WizardStaff color={classColor} />}
              {character.charClass === "Fighter" && <FighterWeapons color={classColor} />}
              {character.charClass === "Rogue" && <RogueDaggers color={classColor} />}
              {character.charClass === "Cleric" && <ClericWeapon color={classColor} />}
            </motion.g>
          </AnimatePresence>
        </svg>
      </div>
    </div>
  );
}
