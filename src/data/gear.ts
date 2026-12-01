// Set locations: Plarium's gear overview. Verdicts: HellHades' 2025 gear set meta.
// Merciless, Feral and Pinpoint are newer than Plarium's table; their sources are from HellHades.

export interface GearSet {
  name: string
  match: string[]
  where: string
  verdict: string
  src: string[]
}

export const SETS: GearSet[] = [
  { name: 'Speed', match: ['Speed'], where: "Dragon's Lair; campaign Palace of Aravia; Market", verdict: 'Always relevant. Your first farm.', src: ['plarium-gear', 'hh-gear2025', 'hh-gear-new'] },
  { name: 'Lifesteal', match: ['Lifesteal'], where: "Dragon's Lair; campaign Valdemar Strait; Market", verdict: 'Early sustain (and your farmer). HellHades drops it mid to late game.', src: ['plarium-gear', 'hh-gear-new', 'hh-gear2025'] },
  { name: 'Accuracy', match: ['Accuracy'], where: "Dragon's Lair; campaign Felwin's Gate; Market", verdict: 'Fine early; replaced by Perception later.', src: ['plarium-gear', 'hh-gear2025'] },
  { name: 'Perception', match: ['Perception'], where: 'Forge, with materials from Faction Wars and Classic Arena', verdict: 'Worth it from early to late game.', src: ['plarium-gear', 'hh-gear2025'] },
  { name: 'Savage', match: ['Savage'], where: "Fire Knight's Castle", verdict: 'Worth farming for damage dealers.', src: ['plarium-gear', 'hh-gear2025'] },
  { name: 'Regeneration', match: ['Regeneration', 'Regen'], where: "Fire Knight's Castle", verdict: 'Worth farming for supports.', src: ['plarium-gear', 'hh-gear2025'] },
  { name: 'Reflex', match: ['Reflex'], where: "Ice Golem's Peak", verdict: 'Niche but worth it on cooldown-hungry supports.', src: ['plarium-gear', 'hh-gear2025'] },
  { name: 'Stalwart', match: ['Stalwart'], where: "Dragon's Lair", verdict: 'Not rated by HellHades; Geomancer lists it.', src: ['plarium-gear', 'hh-champions'] },
  { name: 'Cruel and Immortal', match: ['Cruel', 'Immortal'], where: 'Demon Lord chests', verdict: 'Comes with your daily keys.', src: ['plarium-gear', 'hh-gear2025'] },
  { name: 'Protection and Stone Skin', match: ['Protection', 'Stone Skin'], where: 'Hydra chests', verdict: 'Hydra and Chimera staple; Stone Skin dominates Arena.', src: ['plarium-gear', 'hh-gear2025'] },
  { name: 'Relentless', match: ['Relentless'], where: 'Tournament rewards', verdict: 'Keep every good roll.', src: ['plarium-gear', 'hh-gear2025'] },
  { name: 'Lethal', match: ['Lethal'], where: 'Forge, with Dark Fae (Doom Tower) and Classic Arena materials', verdict: 'Worth it once you can farm Dark Fae.', src: ['plarium-gear', 'hh-gear2025'] },
  { name: 'Guardian', match: ['Guardian'], where: 'Forge, with Celestial Griffin (Doom Tower) and Classic Arena materials', verdict: 'Worth farming.', src: ['plarium-gear', 'hh-gear2025'] },
  { name: 'Merciless and Feral', match: ['Merciless', 'Feral'], where: 'Siege and Cursed City (Sintranos)', verdict: 'Top-tier damage (Merciless) and support (Feral) sets.', src: ['hh-gear2025'] },
  { name: 'Pinpoint', match: ['Pinpoint'], where: 'Event dungeons', verdict: 'The 6-piece set is the valuable one.', src: ['hh-gear2025'] },
  { name: 'Bolster and Defiant', match: ['Bolster', 'Defiant'], where: 'Forge Pass', verdict: 'HellHades: Bolster is good for early PvE; skip Defiant.', src: ['plarium-gear', 'hh-gear2025'] },
]

export interface Place {
  name: string
  team?: string
  drops: string
  when: string
  src: string[]
}

export const PLACES: Place[] = [
  { name: 'Campaign, Brutal 12-3', team: 'farmer', drops: 'Champion XP and silver. For Speed and Lifesteal pieces, farm chapter 6 (Palace of Aravia) and chapter 8 (Valdemar Strait)', when: 'Every day: your food and leveling engine. 8 energy per run.', src: ['hh-leveling', 'hh-gear-new', 'plarium-gear', 'ayu-campaign'] },
  { name: "Dragon's Lair", team: 'dragon', drops: 'Speed, Lifesteal, Accuracy, Stalwart, Destroy, Toxic, Frost, Daze, Avenging', when: 'Week 1: push to stage 13 (first 6★ gear), then farm Speed.', src: ['plarium-gear', 'hh-gear-new'] },
  { name: "Spider's Den", team: 'spider', drops: 'Accessories (the only farmable source) and silver', when: 'Week 1: AoE through stages 1–14; about 225 Accuracy for stage 20.', src: ['hh-dungeons', 'hh-spider', 'ayu-spider'] },
  { name: "Fire Knight's Castle", team: 'fire-knight', drops: 'Savage, Regeneration, Stun, Immunity, Frenzy, Fury, Curing, Crit Damage, Shield', when: 'Week 1 to open, month 2+ to farm Savage and Regeneration.', src: ['plarium-gear', 'hh-fk'] },
  { name: "Ice Golem's Peak", team: 'ice-golem', drops: 'Reflex, Cursed, Provoke, Life, Defense, Resistance, Offense, Critical Rate, Retaliation', when: 'Week 1 to open; Reflex for supports later. Hard mode pays best per energy.', src: ['plarium-gear', 'hh-ig', 'hh-ig-hard'] },
  { name: "Minotaur's Labyrinth", team: 'minotaur', drops: 'Mastery scrolls, and the place HellHades levels six-stars once brews run out', when: 'Weeks 2–4, once masteries are unlocked on your core.', src: ['hh-dungeons', 'hh-leveling'] },
  { name: 'Iron Twins Fortress', team: 'iron-twins', drops: 'Soul Coins, which buy the souls used to awaken champions', when: 'Months 3–6: a few keys a day.', src: ['hh-dungeons'] },
  { name: "Sand Devil's Necropolis", team: 'sand-devil', drops: 'Ascension Oil, which unlocks artifact bonus stats', when: 'Months 3–6.', src: ['hh-dungeons'] },
  { name: "Phantom Shogun's Grove", team: 'shogun', drops: 'Ointment, which unlocks accessory bonus stats', when: 'Months 3–6.', src: ['hh-dungeons'] },
  { name: 'Potion Keeps', drops: 'Potions for ascension', when: 'Daily while the matching Keep is open.', src: ['hh-arbiter'] },
  { name: 'Demon Lord and Hydra chests', team: 'dl-traditional', drops: 'Cruel and Immortal (Demon Lord); Protection and Stone Skin (Hydra)', when: 'Keys, not energy: every day and every week.', src: ['plarium-gear'] },
  { name: 'Doom Tower', drops: 'Forge materials for Lethal, Guardian, Fatal, Fortitude and more', when: 'From account level 40.', src: ['plarium-gear', 'hh-newplayer'] },
]
