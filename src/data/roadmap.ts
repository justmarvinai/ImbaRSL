import type { Phase } from './types'

export const PHASES: Phase[] = [
  {
    id: 'p1',
    name: 'Tavern day',
    when: 'Day 1',
    goal: 'Seven champions at Rank 6 and level 60 using only what is already in your Tavern.',
    tasks: [
      { id: 'p1-arbiter', text: 'Check your Progress Missions before ranking anything', detail: 'HellHades flags "Upgrade a Champion to Rank 5", "Upgrade a Champion to Level 50" and "Ascend a Champion to level 5 of Ascension" as not retroactive. If they are still ahead of you, keep one spare epic (Tayrel works) un-ranked and un-ascended for the day they unlock.', src: ['hh-arbiter'] },
      { id: 'p1-barrel', text: 'Give the XP Barrel to Hierophant Lazarius', detail: 'Mythicals start at Rank 6 and an XP Barrel raises a champion to the max level of its rank, so he jumps to level 60 and saves about 109 Magic brews.', src: ['hh-newplayer', 'plarium-tavern', 'plarium-brew'] },
      { id: 'p1-feast', text: 'Feast Maneater, Demytha and Geomancer to Rank 6', detail: 'Plarium: a Feast only works on a champion at max level for its rank, then takes it straight to Rank 6. Level each to 40 first (about 25 matching brews). It skips the whole 5★ stage: four 4★ food, five 5★ food and about 53 brews each. Feasting the lowest-rank champion saves the most, but you have enough 3★ and 4★ chickens that the difference is small, so the plan feasts the champions you need this week.', src: ['plarium-tavern', 'ayu-leveling'] },
      { id: 'p1-chickens', text: "Rank Big 'Un, Gnut and Ninja to 6★ with 15 of your 17 5★ chickens", detail: 'Each needs level 50 first: about 53 matching brews from level 1 (Magic for Big ’Un and Ninja, Spirit for Gnut). The 2 spare 5★ chickens go to Helicath, the next six-star in the build queue.', src: ['hh-newplayer', 'ayu-leveling', 'plarium-brew'] },
      { id: 'p1-level', text: 'Level the six new Rank 6 champions to 60 with matching brews', detail: 'About 109 brews each from Rank 6 level 1. Including the level-40 step before each Feast, today uses Magic 324 of 555, Spirit 162 of 520, Void 268 of 566 and Force 134 of 667 (all counted from level 1; the Resources page recalculates if some are already leveled).', src: ['ayu-leveling', 'plarium-brew'] },
      { id: 'p1-epictomes', text: 'Book Maneater (11), Demytha (15) and Geomancer (15) with Epic tomes', detail: '41 of your 115 Epic tomes. If you want to stop early, HellHades’ book priority is A2 and A3 for all three.', src: ['hh-champions', 'ayu-champs'] },
      { id: 'p1-legtomes', text: 'Spend 12 Legendary tomes on Gnut', detail: 'HellHades: book value 10/10 with priority A1, A2 and A3. Booking raises his Decrease ATK and Weaken chances, which matter everywhere. Keep the 13th for Ninja.', src: ['hh-champions'] },
      { id: 'p1-masteries', text: 'Unlock masteries on the core seven (about 800 gems each)', detail: 'HellHades: first gems go to masteries, never to shards. 8,920 gems covers about 11 champions. Order: Gnut, Big ’Un, Ninja, Maneater, Geomancer, Demytha, Lazarius.', src: ['hh-newplayer', 'allthings-lvl'] },
      { id: 'p1-farm', text: "Gear Big 'Un and put Brutal 12-3 on repeat with three food champions", detail: 'You have 3-starred the campaign, so start today. Stay on Brutal 12-3 rather than Nightmare: Nightmare costs 16 energy a run against 8 and its enemies are much tougher, and both HellHades and Ayumilove level on Brutal 12-3. Gear him with Lifesteal and Speed for now: chapter 6 (Palace of Aravia) drops Speed and chapter 8 (Valdemar Strait) drops Lifesteal.', src: ['hh-6star', 'hh-leveling', 'ayu-campaign', 'hh-gear-new', 'plarium-gear'] },
    ],
  },
  {
    id: 'p2',
    name: 'Engines on',
    when: 'Week 1',
    goal: 'Daily Demon Lord damage, a gear engine in Dragon and a food engine in the campaign.',
    tasks: [
      { id: 'p2-cb', text: 'Run the early traditional Demon Lord team with all 4 keys every day', detail: 'Keys refill every 6 hours. Move up a difficulty only when the team meets the speed, Accuracy and DEF targets on the Teams page.', src: ['dwj-beginner'] },
      { id: 'p2-dragon', text: 'Push Dragon to stage 13+, then farm Speed and Lifesteal', detail: 'Stage 13 is the first stage with 6★ gear (HellHades). Use the core “now” team from the Teams page.', src: ['hh-gear-new'] },
      { id: 'p2-spider', text: "Push Spider's Den toward stage 20 for accessories and silver", detail: 'Stages 1–14 fall to AoE nukes (Big ’Un); stage 20 needs about 225 Accuracy.', src: ['ayu-spider', 'hh-spider', 'hh-newplayer'] },
      { id: 'p2-fkig', text: 'Open Fire Knight and Ice Golem with the “now” teams', detail: 'Stop at the first stage you cannot auto. HellHades: never spend energy on content you cannot beat repeatedly.', src: ['hh-newplayer', 'hh-fk', 'hh-ig'] },
      { id: 'p2-keeps', text: 'Run the open Potion Keep every day', detail: 'HellHades: Keeps are open daily for an account’s first 7 days, then rotate, so take every run you can early.', src: ['hh-arbiter'] },
      { id: 'p2-arena', text: 'Set an Arena defense, spend tokens daily, save Great Hall medals', detail: 'Save medals for the Arbiter mission "Upgrade 2 Affinity Bonuses to Level 4" instead of spreading them thin.', src: ['hh-arbiter', 'hh-arena'] },
      { id: 'p2-fw', text: 'Start the Faction Wars crypts you can clear', detail: 'It is a long-running progression, so start early.', src: ['allthings-lvl'] },
      { id: 'p2-food', text: 'Start the food pipeline', detail: 'Level 2★ and 3★ fodder in Big ’Un’s spare slots, rank them with your 2★ and 3★ chickens, then rank 4★ fodder to 5★ with 4★ chickens. The calculator on the Resources page shows how many extra six-stars your stock makes.', src: ['hh-newplayer', 'hh-leveling'] },
      { id: 'p2-gear', text: 'Upgrade artifacts with silver only during Artifact Enhancement events', detail: 'HellHades: do not upgrade excessively outside those events. Bring core gear to +12 now, +16 after level 40.', src: ['hh-newplayer', 'allthings-lvl'] },
    ],
  },
  {
    id: 'p3',
    name: 'Next six-stars',
    when: 'Weeks 2–4',
    goal: 'The Demon Lord tune pieces and the Hydra pieces to Rank 6, account level 40 and Doom Tower.',
    tasks: [
      { id: 'p3-cateater', text: 'Six-star Helicath, then Seeker: the two missing Ninja CatEater pieces', detail: 'Demon Lord is the content HellHades calls a major account priority, and these two complete DeadwoodJedi’s 2-key Ultra-Nightmare tune. Helicath goes first: Ayumilove rates him 4 or 5 in 27 of 33 areas, the broadest champion you have not built. He takes the 2 spare 5★ chickens, 3 crafted 5★ food and 162 Spirit brews. Seeker takes four 4★ chickens, 5 crafted 5★ food, 187 Magic brews and 9 Epic tomes (A2 first).', src: ['hh-6star', 'dwj-ninjacat', 'ayu-champs', 'hh-champions'] },
      { id: 'p3-hydraprep', text: 'Six-star Visix and Loki before account level 45', detail: 'Hydra opens at 45. HellHades’ own 2026 F2P account was slowed on Hydra by a lack of reliable Provoke and AoE Block Buffs: Visix brings the AoE Provoke and Loki the second AoE Block Buffs next to Lazarius. Your current chickens cover both (10 crafted 5★ food), with 162 Void and 162 Spirit brews.', src: ['hh-zero', 'hh-hydra-qb', 'hh-hydra-start', 'hh-newplayer'] },
      { id: 'p3-levels', text: 'Reach account level 35 and then 40', detail: 'Level 35 opens Tag Team Arena and Advanced Quests; level 40 opens Doom Tower and lets artifacts go to +16.', src: ['allthings-lvl', 'hh-newplayer'] },
      { id: 'p3-dungeons', text: 'Fire Knight and Ice Golem to stage 15+, Minotaur for mastery scrolls', src: ['hh-fk', 'hh-ig'] },
      { id: 'p3-doom', text: 'Climb Doom Tower Normal as far as your core goes', src: ['hh-newplayer'] },
      { id: 'p3-clan', text: 'Make sure you are in an active clan', detail: 'Chimera needs 10 clan members at level 33+ and 50 activity stars in the week before Chimera Clash; Hydra is a clan boss too.', src: ['inteleria-chimera'] },
      { id: 'p3-events', text: 'Time rank-ups with Champion Training events and fusions', detail: 'HellHades: prepare food before Champion Training events and tournaments, but do not delay important progression just to chase event points.', src: ['hh-6star'] },
    ],
  },
  {
    id: 'p4',
    name: 'Unkillable and clan bosses',
    when: 'Months 2–3',
    goal: 'Demon Lord on an unkillable tune, Hydra and Chimera running, dungeons at 20.',
    tasks: [
      { id: 'p4-tune', text: 'Gear the Ninja CatEater speeds and check them in the calculator', detail: 'Maneater 255, Seeker 218, Ninja 192–204, Helicath 192–194, a damage dealer at 179–183. DeadwoodJedi rates it 2 keys on Ultra-Nightmare.', src: ['dwj-ninjacat'] },
      { id: 'p4-hydra', text: 'Start Hydra on Normal at account level 45', detail: 'Every champion at 211+ Speed; about 215 Accuracy; one high-Resistance Mischief tank.', src: ['hh-newplayer', 'hh-hydra-start'] },
      { id: 'p4-chimera', text: 'Run Chimera on Easy and Normal with your clan', src: ['inteleria-chimera', 'hh-chimera'] },
      { id: 'p4-sixstars', text: 'Six-star Valeria, then Ultimate Deathknight, as new chickens arrive', detail: 'Valeria is the speed control HellHades and Inteleria call essential for Chimera; Ultimate Deathknight is the tank your core lacks and an Arena defense anchor. Both run on Force brews, your largest stock. Neither is covered by today’s chickens, so enter new chickens on the Resources page as you get them.', src: ['hh-chimera-epics', 'inteleria-chimera', 'hh-arena-top20', 'hh-champions'] },
      { id: 'p4-d20', text: 'Get every dungeon to stage 20 on auto', detail: 'Arbiter part 4 asks for auto clears of stages 14, 15, 17 and 20 in each dungeon.', src: ['hh-arbiter'] },
      { id: 'p4-arbiter', text: 'Finish the Arbiter missions', src: ['hh-arbiter'] },
    ],
  },
  {
    id: 'p5',
    name: 'Specialists and hard modes',
    when: 'Months 3–6',
    goal: 'Awakening, artifact and accessory upgrades, first hard-mode farms.',
    tasks: [
      { id: 'p5-twins', text: 'Farm Iron Twins for Soul Coins (awakening)', src: ['hh-dungeons'] },
      { id: 'p5-oil', text: "Start Sand Devil (artifact Ascension Oil) and Phantom Shogun (accessory ointment)", src: ['hh-dungeons'] },
      { id: 'p5-hard', text: 'Try hard-mode dungeons, starting with Fire Knight hard', detail: 'Gnut is rated 5 in all four hard modes and freezes bosses that ignore Turn Meter control. HellHades’ 2026 F2P series: give hard mode a shot even if you feel unready.', src: ['hh-champions', 'hh-zero', 'ayu-champs'] },
      { id: 'p5-sixstars', text: 'Build specialists for the wall in front of you, starting with Artak', detail: 'Artak first for hard modes (Ayumilove 5 in Spider and Ice Golem hard, 5 in Hydra), then Xenomorph for poison in Dragon, Coldheart for Iron Twins and Phantom Shogun, and Rathalos when your boss teams need more damage. The Champions page lists the full order.', src: ['hh-6star', 'ayu-champs', 'hh-champions'] },
      { id: 'p5-city', text: 'Cursed City at level 52, Grim Forest at level 55', src: ['hh-newplayer', 'hh-zero'] },
      { id: 'p5-doom', text: 'Clear Doom Tower Normal each rotation, then start Hard', src: ['hh-zero'] },
    ],
  },
  {
    id: 'p6',
    name: 'Endgame foundations',
    when: 'Months 6–12',
    goal: 'Ultra-Nightmare every day, Hydra Hard, full Faction Wars.',
    tasks: [
      { id: 'p6-ascend', text: 'Masteries and full ascension on 15+ champions', detail: 'Arbiter part 4 wants one fully ascended champion of each affinity.', src: ['hh-arbiter'] },
      { id: 'p6-unm', text: 'Ultra-Nightmare Demon Lord every day, then cut keys', src: ['dwj-ninjacat'] },
      { id: 'p6-hydra', text: 'Hydra Hard and Brutal; Chimera Trials', src: ['hh-hydra-start', 'hh-chimera'] },
      { id: 'p6-fw', text: 'Faction Wars: 21 stars in every crypt', src: ['inteleria-arbiter'] },
      { id: 'p6-ramantu', text: 'Start the Ramantu Drakesblood missions after Arbiter', src: ['hh-ramantu'] },
    ],
  },
  {
    id: 'p7',
    name: 'Year one and beyond',
    when: '12+ months',
    goal: 'Hard-mode farming, Hydra Nightmare and patient awakening.',
    tasks: [
      { id: 'p7-awaken', text: 'Awaken one legendary at a time', detail: 'HellHades: F2P players can usually afford to take one legendary from 5 to 6 awakening stars about every 6 months.', src: ['hh-awaken'] },
      { id: 'p7-hardfarm', text: 'Move gear farming to hard mode', detail: 'HellHades: hard Ice Golem pays better per energy once you clear the higher stages consistently.', src: ['hh-ig-hard'] },
      { id: 'p7-vault', text: 'Re-check the vault after each balance patch', detail: 'Plarium reworks old champions; patch 11.90 reworked Big ’Un, Brakus and Rhazin.', src: ['gb-1190'] },
    ],
  },
]

export const DAILY = [
  { id: 'd-login', text: 'Log in and claim gifts (the Valeria loyalty program pays until day 14)' },
  { id: 'd-cb', text: 'Demon Lord: all 4 keys (each refills every 6 hours)' },
  { id: 'd-arena', text: 'Classic Arena: spend tokens (works during background multi-battles since 11.90)' },
  { id: 'd-keep', text: 'Run today’s open Potion Keep' },
  { id: 'd-energy', text: 'Spend energy: Big ’Un 12-3 for food, or the dungeon an event rewards' },
  { id: 'd-quests', text: 'Daily quests and clan activity (counts toward Chimera eligibility)' },
  { id: 'd-fw', text: 'Faction Wars: push one crypt' },
  { id: 'd-market', text: 'Check the Market for shards and fodder' },
]

export const WEEKLY = [
  { id: 'w-hydra', text: 'Hydra keys (after level 45)' },
  { id: 'w-chimera', text: 'Chimera keys with your clan' },
  { id: 'w-doom', text: 'Doom Tower secret rooms and bosses (after level 40)' },
  { id: 'w-twins', text: 'Iron Twins Fortress (once you can clear it)' },
  { id: 'w-review', text: 'Review this plan: tick finished tasks, update ranks on the Champions page' },
]

export const EVENTS = [
  { title: 'Valeria Chase and loyalty program', when: '23 Nov 2026 – 7 Jan 2027', text: 'You already have Valeria. Keep logging in through day 14 of the loyalty program for its extra resources; the program has to be started by 28 Dec 2026.', src: ['rsl-conan', 'plarium-conan'] },
  { title: 'Conan the Barbarian', when: 'Collab runs to 23 Feb 2027', text: 'Conan is in the paid Elite Champion Pass; start it before 22 Jan 2027 to finish it. Valeria’s kit is built around him (her A2 ignores Resistance with Conan, her A3 gives him 75% Turn Meter, both become immune to buff removal), so weigh that if you ever plan one purchase. She is still HellHades 10/10 without him.', src: ['plarium-conan', 'rsl-valeria', 'hh-champions'] },
  { title: 'Skorza Norrstalker fragment event', when: 'Ends 2 Dec 2026', text: 'The last tournaments close on 2 December. Until then, spend energy where they reward points.', src: ['gb-fusion'] },
  { title: 'Winter and Christmas events', when: 'December 2026', text: 'December brought Yuletide events and a fusion in 2023, 2024 and 2025. As of late November no December 2026 fusion was announced, so check the in-game Events tab. Save your 102k energy reserve, food and shards for these instead of spending everything on day one.', src: ['gb-fusion', 'hh-6star', 'hh-newplayer'] },
  { title: 'Patch 11.90 changes that affect you', when: 'Live since 10 Nov 2026', text: 'Big ’Un rework (your farmer), Relic crafting mercy, easier Faction Wars hard-mode requirements, Arena during background multi-battles, and Tavern Instant Upgrade no longer offers max-level champions as food unless you tick the box. Unempowerment moved to the next major update; 2026 fusion champions join the Champion Swap pool at the start of 2027.', src: ['gb-1190', 'hh-1190'] },
]

export const UNLOCKS = [
  { level: 35, text: 'Tag Team Arena and Advanced Quests', src: 'allthings-lvl' },
  { level: 40, text: 'Doom Tower; artifacts to +16', src: 'allthings-lvl' },
  { level: 45, text: 'Hydra clan boss', src: 'hh-newplayer' },
  { level: 52, text: 'Cursed City of Sintranos', src: 'hh-newplayer' },
  { level: 55, text: 'Grim Forest', src: 'hh-zero' },
]
