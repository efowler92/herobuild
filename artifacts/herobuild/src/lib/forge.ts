import { Race, Class, CharacterData, ForgedHero } from "./types";

const APPEARANCE: Record<Race, string[]> = {
  Human: [
    "Weathered features and steady eyes that have seen enough to stop flinching",
    "An unremarkable face that people underestimate exactly once",
    "Broad-shouldered with a posture that suggests they've carried more than their share",
  ],
  Elf: [
    "High cheekbones, pointed ears, and eyes the color of an overcast sky",
    "A stillness in the face that unsettles those unused to patience",
    "Silver-pale complexion with faint luminescence that only shows at dusk",
  ],
  Dwarf: [
    "Stocky and immovable, with a beard braided in the style of their clan",
    "Iron-grey eyes beneath a heavy brow, and hands like quarried stone",
    "Short but solid as a barrel, with a presence that fills any room",
  ],
  Tiefling: [
    "Crimson-tinged skin and small curved horns that catch the light like obsidian",
    "A long pointed tail and eyes like burning coals that never quite stop glowing",
    "Violet-black skin with runes that appear to shift when no one is looking directly",
  ],
  "Half-Elf": [
    "Slightly pointed ears and high cheekbones — striking without being otherworldly",
    "A face that reads as human until you see the eyes, which have depth no mortal possesses",
    "Taller than most humans, with an easy grace that feels unconsciously borrowed",
  ],
  Halfling: [
    "Curly hair, warm brown eyes, and an easy smile that disarms faster than any spell",
    "Barefoot by preference, with large hairy feet and the lightest step in any room",
    "Round-faced and quick-eyed, with laugh lines earned young",
  ],
  Dragonborn: [
    "Scales the color of old copper and eyes with vertical pupils that catch every movement",
    "A powerful frame with a neck frill that rises when they are moved or angry",
    "Crimson scales over a warrior's build, with a jaw that suggests fire is always close by",
  ],
  Gnome: [
    "Wide, curious eyes behind thick-lensed spectacles and hair that defies all governance",
    "Tiny even by gnome standards, with hands perpetually stained by whatever they last invented",
    "Bright eyes, large pointed ears, and a grin that suggests they know something you don't",
  ],
  "Half-Orc": [
    "Green-grey skin, a heavy jaw, and two small upturned tusks beneath a flat nose",
    "Powerfully built with grey skin and a broad forehead carrying an old scar",
    "Dark orcish skin with a fighter's frame and eyes that miss nothing",
  ],
  Aasimar: [
    "Golden-white skin with hair like spun platinum and eyes that hold the light wrong",
    "An unplaceable beauty with faint silver markings that trace the lines of their heritage",
    "Warm luminescence at the edges of their form, most visible in darkness",
  ],
  Genasi: [
    "Skin that shifts between deep blue and grey, with hair that moves without wind",
    "Crackling energy along the fingertips and eyes that glow the color of the open sea",
    "An elemental stillness to the face and small crystals that have formed along the collarbone",
  ],
  Tabaxi: [
    "Spotted fur, long graceful tail, and eyes that catch light like a cat's in the dark",
    "Lithe and fluid in every movement, with tawny markings and sharp retractable claws",
    "Amber eyes above prominent whiskers, and a constantly twitching ear that hears everything first",
  ],
  Firbolg: [
    "Tall, broad, and strangely soft-featured, with skin the grey-green of old moss",
    "A gentle giant with large hands and eyes that are disconcertingly kind",
    "Pale lavender skin and long ears slightly rounded at the tips, carrying the smell of deep forest",
  ],
  Goblin: [
    "Wide orange eyes, enormous ears, and a grin that has started more trouble than it has ended",
    "Small and wiry, green-skinned, with a nose that could smell a trap two rooms away",
    "Bat-like ears, bright yellow eyes, and a posture suggesting they are always about to bolt",
  ],
  Orc: [
    "Green-grey skin over a massive frame, with broad tusks and a face like a stone wall",
    "Dark olive complexion and a jaw like a drawbridge, with one permanently narrowed eye",
    "Heavily muscled with grey-green skin and a brow ridge that makes every look into a glare",
  ],
};

const BACKSTORY: Record<Race, Partial<Record<Class, string[]>>> = {
  Human: {
    Fighter: [
      "Grew up on a frontier farm that was burned out three times. Learned early that the only thing between survival and nothing was a sword arm and the will to use it.",
    ],
    Rogue: [
      "Spent their childhood running messages through city gutters nobody else would enter. Graduated to bigger jobs, quieter footsteps, and harder choices.",
    ],
    Cleric: [
      "Lost someone they loved to a plague that prayer seemed helpless to stop. Became a cleric not out of faith but out of fury — determined the divine should have to answer for it.",
    ],
    Wizard: [
      "Found an old spellbook in a market stall and spent three sleepless years teaching themselves every symbol. No mentor, no academy, only obsession.",
    ],
  },
  Elf: {
    Fighter: ["Served as a warden in the ancient forests for two centuries before deciding the world beyond the treeline needed protecting too."],
    Rogue: ["Was a court spy for an elven noble house for a hundred years before the politics grew too corrupt to stomach. Left with information worth dying for."],
    Cleric: ["Has served the same deity for longer than most nations have existed. Their faith is not belief — it is documented history."],
    Wizard: ["Studied at a library that burned while they watched. Everything they know was memorized before the fire. Everything."],
  },
  Dwarf: {
    Fighter: ["The mine collapsed. Eleven dwarves were inside. Only they dug out — through three walls of solid rock over four days. Nobody asks what they did to survive."],
    Rogue: ["A merchant's courier who started reading the ledgers. What they found changed everything. They left before anyone knew they knew."],
    Cleric: ["Third generation priest of the forge god. Their hammer prayers have been answered enough times that they have stopped counting."],
    Wizard: ["The first wizard in their clan's recorded history. Their family is still deciding how to feel about that."],
  },
  Tiefling: {
    Fighter: ["Joined every mercenary company that would have them. None lasted. Now they work alone, for fair pay, and answer no questions."],
    Rogue: ["Grew up in a city where their horns meant every door was already closed. Learned to use different doors."],
    Cleric: ["Devoted themselves to a deity of justice after being denied it once too often. They wear their holy symbol on the outside."],
    Wizard: ["Their infernal heritage comes with an inherited knowledge of certain forbidden texts. The question has always been what to do with that."],
  },
  "Half-Elf": {
    Fighter: ["Never fully accepted in the elven hall or the human village. Made peace with it by becoming someone neither group could afford to turn away."],
    Rogue: ["Has two names — one for each half of their identity. Uses whichever opens the right door."],
    Cleric: ["Sought a divine connection that neither parent's culture could provide. Found something older than both."],
    Wizard: ["Trained briefly in an elven academy and briefly at a human university. Finished the education themselves, in practice."],
  },
  Halfling: {
    Fighter: ["Everyone thought it was funny when they signed up for the army. Nobody was laughing six months later."],
    Rogue: ["The best pickpocket in four cities. Retired three times. Currently unretired."],
    Cleric: ["Their luck is so legendary that their home village built a small shrine. They find this uncomfortable."],
    Wizard: ["Was told their hands were too small to cast properly. Proved that wrong in front of an audience."],
  },
  Dragonborn: {
    Fighter: ["Carries the last standard of a dragonborn legion that was wiped out twenty years ago. Keeps winning fights nobody else could."],
    Rogue: ["Dragon blood and a thief's instincts are a strange combination. Effective, but strange."],
    Cleric: ["Priest of a dragon deity from a tradition older than the gods most people worship. Their prayers are technically demands."],
    Wizard: ["Their breath weapon responds to the same mental frequency as spells. They are still working out what that means for theory."],
  },
  Gnome: {
    Fighter: ["Built three siege weapons before age fifty. Decided field-testing them personally was the only honest approach."],
    Rogue: ["Has a gadget for every lock, a plan for every vault, and an escape route for every plan."],
    Cleric: ["Priest of a god of invention. Every service involves a demonstration. Every demonstration has gone slightly wrong."],
    Wizard: ["Has written twelve papers on arcane theory that nobody has read. The thirteenth is classified."],
  },
  "Half-Orc": {
    Fighter: ["Was a pit fighter for six years. They chose to leave. The owner did not survive the disagreement."],
    Rogue: ["Moves too loud for most thieves guilds. Makes up for it by being willing to go where nobody else will."],
    Cleric: ["Followed a god of war and found, unexpectedly, that the religion also demanded restraint. Still processing that."],
    Wizard: ["Orcish blood and arcane study are considered incompatible by most academies. They are currently collecting evidence to the contrary."],
  },
  Aasimar: {
    Fighter: ["A divine mandate sent them to the front lines. They are uncertain whether the voice in their head is guidance or conscience. Follows it anyway."],
    Rogue: ["The celestial heritage is inconvenient for stealth. They manage."],
    Cleric: ["Was told from childhood that they were chosen. Spent decades deciding what that should actually mean."],
    Wizard: ["The divine light and the arcane are not supposed to coexist easily. Nobody informed their bloodline."],
  },
  Genasi: {
    Fighter: ["Born during a planar storm. Their temper has never fully separated from the element in their blood."],
    Rogue: ["Invisibility to most magical detection is an unexpected and useful side effect of elemental heritage."],
    Cleric: ["Serves an elemental deity — the one that matches their blood. The prayers come easy. The sacrifices are harder."],
    Wizard: ["Their spells carry elemental signatures that do not appear in any published taxonomy."],
  },
  Tabaxi: {
    Fighter: ["Left their jungle homeland after losing a debt they are still paying off one fight at a time."],
    Rogue: ["Traveled three continents before twenty, collecting useful information and occasionally useful objects not entirely their own."],
    Cleric: ["Devoted to a deity of travel and secrets. Every new location is a prayer. Every conversation is research."],
    Wizard: ["Collects spells the way most people collect regrets. Has considerably more than average."],
  },
  Firbolg: {
    Fighter: ["Watched their forest get logged. The loggers did not see the second job coming."],
    Rogue: ["Their size makes them an improbable thief. Their magic makes them undetectable. The combination is effective."],
    Cleric: ["Nature priest of the oldest tradition. Their holy days are solstices and their congregation includes things that grow."],
    Wizard: ["Has been studying the same text for eighty years. They are getting close to something."],
  },
  Goblin: {
    Fighter: ["Everyone told them they were too small. They are currently surrounded by people who stopped saying that."],
    Rogue: ["Has survived seventeen assassination attempts, four assassination missions, and one very bad misunderstanding."],
    Cleric: ["Priest of a goblin deity most people have never heard of. This does not make the deity less real."],
    Wizard: ["Stole their first spellbook. Worked out the rest themselves, out of spite."],
  },
  Orc: {
    Fighter: ["The tribe's best warrior. Left when winning stopped being enough."],
    Rogue: ["Big, green, and the last person anyone expects to be already inside the building."],
    Cleric: ["Their battle deity requires that they earn every blessing in blood. They have never left a request unanswered."],
    Wizard: ["Orcish warchants and arcane formulae turn out to share a structural grammar. Nobody published this. Yet."],
  },
};

const HEROIC_FEATURES: Record<Class, string[]> = {
  Fighter: [
    "Indomitable Resolve — Can push through wounds that would stop anyone else, fighting on at reduced effectiveness when others would have fallen",
    "Counter-Strike Mastery — Has a preternatural ability to read attacks before they land, turning near misses into devastating responses",
    "Rally the Broken — Their presence on a battlefield visibly changes the calculus of those around them, pulling allies back from the edge",
  ],
  Rogue: [
    "Perfect Timing — They appear at exactly the moment they are needed, having thought through the sequence of events before it began",
    "Uncanny Vanish — Can disappear from plain sight in a crowd with no obvious mechanism, a trick that never loses its effect",
    "Read the Tell — Knows when anyone near them is preparing to act. Always.",
  ],
  Cleric: [
    "Healing Word — Can close wounds with a spoken phrase when others need hours and herbs",
    "Channel Wrath — In moments of righteous fury, divine energy visibly manifests, adding weight and light to every strike",
    "Sanctuary of Calm — Where they stand, the afraid become less afraid. This is not magic. It is presence.",
  ],
  Wizard: [
    "Counterspell Instinct — Recognizes hostile magic in the half-second before it completes and has already begun the counter",
    "Memory Palace — Can recall any text read once with perfect accuracy, any conversation overheard, any map glimpsed",
    "Arcane Resonance — Their spells carry an additional signature effect that cannot be explained by any known school",
  ],
};

const FLAWS: Record<string, string[]> = {
  Brave: ["Their bravery functions as a blindness to risk — they are occasionally the last to understand a situation is hopeless"],
  Cunning: ["Cannot stop planning, even when the plan has started. Will miss obvious exits while optimizing the approach"],
  Wise: ["Their wisdom has made them slow to act. They have been right twice, and late, and it has cost people they cared about"],
  Reckless: ["Will absolutely do the thing that ends badly if it is interesting enough. Has been warned about this specifically"],
  Charming: ["Uses charm reflexively, even when honesty would serve better. Has talked their way into worse situations than silence would have"],
  Stoic: ["Their emotional unavailability has cost them allies. They have noticed. They have not changed this."],
  Mysterious: ["Withholds information out of habit even when transparency would help. Has lost the distinction between privacy and secrecy"],
  Loyal: ["Their loyalty is not conditional on correctness. Has defended people who did not deserve it and will again"],
  Ambitious: ["Can persuade themselves that almost any action is justified by the destination. Has been wrong about this"],
  Vengeful: ["Their anger has excellent memory. Will hold a grudge past the point at which it serves any purpose"],
  Curious: ["Will absolutely follow the strange sound, open the suspicious door, and accept the unusual invitation. Every time"],
  Pious: ["Their faith can become inflexibility at critical moments. Has decided things are divinely ordered when they were simply bad luck"],
};

const PARTY_ROLES: Record<Class, string> = {
  Fighter:
    "Front-line anchor. The party's first and last line of physical defense. Opponents must deal with them before reaching anyone else.",
  Rogue:
    "Scout and precision striker. Handles locks, traps, infiltration, and any target that needs to be neutralized before they know it's happening.",
  Cleric:
    "Combat support and divine force. Keeps the party functional in the worst situations and brings considerable divine power when the situation calls for it.",
  Wizard:
    "Arcane artillery and problem-solver. Can reshape a battlefield with a word, decode most magical threats, and generally makes impossible situations merely difficult.",
};

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export function forgeCharacter(character: CharacterData): Omit<ForgedHero, "id" | "createdAt" | "character"> {
  const { race, charClass, traits, background } = character;

  const appearance = pick(APPEARANCE[race]);

  const backstoryOptions =
    BACKSTORY[race]?.[charClass] ?? [`A ${race} ${charClass} shaped by years of ${background.toLowerCase()} life and hardship few would understand.`];
  const backstory = pick(backstoryOptions);

  const traitFlaws = traits
    .filter((t) => FLAWS[t])
    .map((t) => pick(FLAWS[t]));

  const heroicFeature = pick(HEROIC_FEATURES[charClass]);
  const flaw = traitFlaws.length > 0 ? pick(traitFlaws) : pick([
    "Trusts their instincts past the point of prudence",
    "Has a habit of making enemies out of the wrong people",
    "Carries something from the past that makes certain situations very difficult",
  ]);

  const personality = traits.length > 0
    ? `Defined by ${traits.join(", ").toLowerCase()} — a combination that makes them both compelling and occasionally difficult to be around.`
    : `Complicated in ways that are hard to explain in a tavern. The full picture takes time.`;

  const partyRole = PARTY_ROLES[charClass];

  return { appearance, backstory, personality, heroicFeature, flaw, partyRole };
}
