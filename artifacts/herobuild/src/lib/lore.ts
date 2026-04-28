import { Race, Class } from "./types";

export const RACE_LORE: Record<Race, string[]> = {
  Human: [
    "Born of mortal ambition and boundless will",
    "Their span is short but their fire burns brighter for it",
    "In the crossroads between fate and choice, they choose to act",
  ],
  Elf: [
    "Touched by starlight and ancient memory",
    "Their eyes hold centuries of wisdom the world has forgotten",
    "Graceful as silver water, patient as stone",
  ],
  Dwarf: [
    "Forged in mountain-heart and hammered by time",
    "The earth remembers every oath they have kept",
    "Stubborn as bedrock, steadfast as the ancient peaks",
  ],
  Tiefling: [
    "Scarred by infernal blood that runs cold and deep",
    "The abyss looks back, and they do not flinch",
    "They bear the sins of ancestors as armor against a world that fears them",
  ],
  "Half-Elf": [
    "Caught between two worlds, they have made a home in the space between",
    "Neither fully mortal nor fully fey, but something richer than either",
    "They have inherited the best of two bloodlines and the loneliness of neither fitting",
  ],
  Halfling: [
    "Luck does not follow them — they simply know how to find it",
    "Small in stature and boundless in heart",
    "They have survived every danger by knowing exactly when to duck",
  ],
  Dragonborn: [
    "Ancient blood of dragons flows through every breath they draw",
    "Their lineage is written in scales and fire, a legacy that cannot be hidden",
    "They carry the memory of empires in their bones",
  ],
  Gnome: [
    "The world is a puzzle and they are determined to take it apart",
    "Their curiosity has gotten them into trouble in every city and delighted them in every dungeon",
    "Beneath the tinkering mind lives a soul of unexpected depth",
  ],
  "Half-Orc": [
    "Forged in the tension between two natures, neither has ever owned them fully",
    "The rage is real — and so is the will to direct it",
    "They have earned every scar and remembered every lesson",
  ],
  Aasimar: [
    "Something divine stirs in the blood, a whisper that never quite falls silent",
    "They were placed here with a purpose — they are still working out exactly what",
    "Light follows them like a shadow that refuses to leave",
  ],
  Genasi: [
    "Elemental essence runs through their veins where ordinary blood should be",
    "They are not of the mortal world entirely, and the mortal world knows it",
    "Born where the planes brush against the earth and left a mark on the child",
  ],
  Tabaxi: [
    "Curiosity is not a trait — it is a gravitational force",
    "They have been to the edge of the known world and found it lacking",
    "Fast, fluid, and impossible to bore for long",
  ],
  Firbolg: [
    "The forest remembers their steps, and the stones remember their words",
    "They are patient in the way that only ancient things are patient",
    "Neither war nor politics hold them — only the living world does",
  ],
  Goblin: [
    "Underestimated in every room they have ever entered and alive to tell the tale",
    "Survival is an art and they have mastered every color on the palette",
    "Sharp eyes, sharper instincts, and an exit route already mapped",
  ],
  Orc: [
    "Power does not frighten them — weakness does",
    "Everything worth having has been fought for with both hands",
    "Their honor is brutal and their loyalty absolute",
  ],
};

export const CLASS_LORE: Record<Class, string[]> = {
  Fighter: [
    "every scar is a lesson carved in flesh",
    "the battlefield is the only pulpit that speaks truth",
    "steel sings in their hands like an old familiar prayer",
  ],
  Rogue: [
    "the shadow is not their ally — it is their home",
    "every lock is a puzzle and every vault a question of worthiness",
    "they move through the world's cracks, unseen, unbothered",
  ],
  Cleric: [
    "the divine does not speak to them — it speaks through them",
    "their faith is not belief but certainty, and it burns like fire",
    "the weight of the holy is a comfort they have learned to carry",
  ],
  Wizard: [
    "the arcane bends and folds at the insistence of their mind",
    "they understand that magic is not power — it is conversation",
    "every spell is a sentence in a language older than gods",
  ],
};

const TRAIT_DESCRIPTORS: Record<string, string> = {
  Brave: "courage that borders on recklessness",
  Cunning: "a mind that sees seventeen moves ahead",
  Wise: "a stillness earned through loss",
  Reckless: "a hunger for the edge that reason cannot satisfy",
  Charming: "a tongue that makes even enemies pause",
  Stoic: "a silence that unnerves those who need noise to feel safe",
  Mysterious: "an air that invites questions and answers none",
  Loyal: "a bond once forged that no force in the world can break",
  Ambitious: "a fire that consumes everything ordinary",
  Vengeful: "a debt written in blood that will one day be collected",
  Curious: "an insatiable hunger for every hidden thing",
  Pious: "a devotion so pure it frightens the faithful",
};

export function generateLore(
  name: string,
  race: Race,
  charClass: Class,
  traits: string[],
  background: string
): string {
  const loreArr = RACE_LORE[race];
  const classArr = CLASS_LORE[charClass];
  const raceLine = loreArr[Math.floor(Math.random() * loreArr.length)];
  const classLine = classArr[Math.floor(Math.random() * classArr.length)];
  const traitLines = traits
    .slice(0, 2)
    .map((t) => TRAIT_DESCRIPTORS[t] || t.toLowerCase())
    .join(", and ");
  const heroName = name && name !== "Nameless Hero" ? name : "The one they call";
  if (traits.length > 0) {
    return `${heroName} — ${raceLine}. Once of ${background.toLowerCase()} bearing, they now walk a path where ${classLine}. Known for ${traitLines}, they are not the kind of person fate ignores.`;
  }
  return `${heroName} — ${raceLine}. Once of ${background.toLowerCase()} bearing, they now walk a path where ${classLine}. Whether the world is ready for them matters very little.`;
}
