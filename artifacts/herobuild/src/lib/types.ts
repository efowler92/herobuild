export type Race =
  | "Human" | "Elf" | "Dwarf" | "Tiefling"
  | "Half-Elf" | "Halfling" | "Dragonborn" | "Gnome"
  | "Half-Orc" | "Aasimar" | "Genasi" | "Tabaxi"
  | "Firbolg" | "Goblin" | "Orc";

export type Class = "Fighter" | "Rogue" | "Cleric" | "Wizard";

export interface CharacterData {
  name: string;
  race: Race;
  charClass: Class;
  background: string;
  traits: string[];
}

export interface ForgedHero {
  id: string;
  createdAt: string;
  character: CharacterData;
  appearance: string;
  backstory: string;
  personality: string;
  heroicFeature: string;
  flaw: string;
  partyRole: string;
}

export const ALL_RACES: Race[] = [
  "Human", "Elf", "Dwarf", "Tiefling",
  "Half-Elf", "Halfling", "Dragonborn", "Gnome",
  "Half-Orc", "Aasimar", "Genasi", "Tabaxi",
  "Firbolg", "Goblin", "Orc",
];

export const RACE_COLORS: Record<Race, string> = {
  Human:     "212, 175, 55",
  Elf:       "148, 200, 255",
  Dwarf:     "205, 127, 50",
  Tiefling:  "210, 40, 80",
  "Half-Elf":  "160, 215, 230",
  Halfling:  "210, 180, 130",
  Dragonborn:"230, 95, 35",
  Gnome:     "100, 225, 175",
  "Half-Orc":  "105, 160, 75",
  Aasimar:   "245, 235, 175",
  Genasi:    "65, 190, 240",
  Tabaxi:    "195, 155, 95",
  Firbolg:   "115, 195, 115",
  Goblin:    "145, 205, 65",
  Orc:       "75, 145, 60",
};

export const CLASS_COLORS: Record<Class, string> = {
  Fighter: "160, 175, 192",
  Rogue:   "80, 200, 140",
  Cleric:  "255, 220, 80",
  Wizard:  "148, 100, 255",
};

export const RACE_THEME: Record<Race, { glow: string; accent: string; label: string }> = {
  Human:     { glow: "rgba(212,175,55,0.2)",   accent: "#D4AF37", label: "Mortal Ambition" },
  Elf:       { glow: "rgba(148,200,255,0.2)",  accent: "#94C8FF", label: "Starborn Grace" },
  Dwarf:     { glow: "rgba(205,127,50,0.2)",   accent: "#CD7F32", label: "Mountain Heart" },
  Tiefling:  { glow: "rgba(210,40,80,0.2)",    accent: "#D22850", label: "Infernal Blood" },
  "Half-Elf":  { glow: "rgba(160,215,230,0.2)",  accent: "#A0D7E6", label: "Between Two Worlds" },
  Halfling:  { glow: "rgba(210,180,130,0.2)",  accent: "#D2B482", label: "Boundless Luck" },
  Dragonborn:{ glow: "rgba(230,95,35,0.2)",    accent: "#E65F23", label: "Draconic Legacy" },
  Gnome:     { glow: "rgba(100,225,175,0.2)",  accent: "#64E1AF", label: "Tinkering Mind" },
  "Half-Orc":  { glow: "rgba(105,160,75,0.2)",   accent: "#69A04B", label: "Savage Heritage" },
  Aasimar:   { glow: "rgba(245,235,175,0.25)", accent: "#F5EBaf", label: "Celestial Touched" },
  Genasi:    { glow: "rgba(65,190,240,0.2)",   accent: "#41BEF0", label: "Elemental Born" },
  Tabaxi:    { glow: "rgba(195,155,95,0.2)",   accent: "#C39B5F", label: "Wanderer's Grace" },
  Firbolg:   { glow: "rgba(115,195,115,0.2)",  accent: "#73C373", label: "Nature's Child" },
  Goblin:    { glow: "rgba(145,205,65,0.2)",   accent: "#91CD41", label: "Cunning Survivor" },
  Orc:       { glow: "rgba(75,145,60,0.2)",    accent: "#4B913C", label: "Brutal Strength" },
};

export const CLASS_THEME: Record<Class, { label: string; flavor: string }> = {
  Fighter: { label: "Warrior",  flavor: "Battle-hardened & unbreakable" },
  Rogue:   { label: "Shadow",   flavor: "Quick, cunning & unseen" },
  Cleric:  { label: "Divine",   flavor: "Touched by sacred power" },
  Wizard:  { label: "Arcane",   flavor: "Bends reality to their will" },
};

export const RACE_ICONS: Record<Race, string> = {
  Human: "◈",
  Elf: "✦",
  Dwarf: "⬡",
  Tiefling: "⛧",
  "Half-Elf": "◐",
  Halfling: "◉",
  Dragonborn: "◆",
  Gnome: "✿",
  "Half-Orc": "⬟",
  Aasimar: "☀",
  Genasi: "⟐",
  Tabaxi: "◎",
  Firbolg: "❧",
  Goblin: "◊",
  Orc: "⬠",
};

export const CLASS_ICONS: Record<Class, string> = {
  Fighter: "⚔",
  Rogue: "◆",
  Cleric: "✠",
  Wizard: "✦",
};

export const TRAITS = [
  "Brave", "Cunning", "Wise", "Reckless", "Charming", "Stoic",
  "Mysterious", "Loyal", "Ambitious", "Vengeful", "Curious", "Pious"
];

export const BACKGROUNDS = [
  "Acolyte", "Charlatan", "Criminal", "Entertainer", "Folk Hero",
  "Guild Artisan", "Hermit", "Noble", "Outlander", "Sage", "Sailor", "Soldier", "Urchin"
];
