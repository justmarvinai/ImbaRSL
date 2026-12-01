import type { Team } from './types'

export interface TeamGroup {
  id: string
  name: string
  intro: string
  teams: Team[]
}

export const TEAM_GROUPS: TeamGroup[] = [
  {
    id: 'campaign',
    name: 'Campaign farmer',
    intro: 'One champion clears Brutal 12-3 alone while three food champions ride along and level. This is the engine that turns your 102k energy into food and XP.',
    teams: [
      {
        id: 'farmer',
        title: "Big 'Un farms Brutal 12-3",
        goal: 'Level food and real champions with zero brews. Brutal campaign stages cost 8 energy each.',
        slots: [
          { id: 'big-un', role: 'Farmer', lead: true, why: "Patch 11.90 rework: his A1 always follows up with a hit on every enemy, A2 is an AoE with Stun and Decrease DEF, A3 hits everything twice. HellHades recommends him for waves and campaign farming; Ayumilove rates his Campaign 5." },
        ],
        alternates: [
          { id: 'lua', note: 'Campaign 5 epic, crits splash to every enemy. Cheapest backup.' },
          { id: 'scyl-of-the-drakes', note: 'Campaign 5 with a 10% team heal every turn; slower but very safe.' },
          { id: 'deliana', note: 'Campaign 5, AoE A1 with Leech.' },
        ],
        notes: [
          'Gear: Lifesteal plus Speed until you have better (campaign chapter 6, Palace of Aravia, drops Speed; chapter 8, Valdemar Strait, drops Lifesteal). Later HellHades lists Savage/Lethal, Speed, Perception, Slayer with ACC, SPD, C.RATE, C.DMG, ATK%.',
          'Use the three spare slots for food or for real champions you are leveling: HellHades counts about 20 runs of 12-3 to max a 3★ and 44 runs for a 4★.',
          'If he cannot one-shot waves yet, drop to Hard 12-3 for a day while you gear him; never auto a stage you lose.',
          'Patch 11.90: Tavern Instant Upgrades no longer offers max-level champions as food unless you tick the new box, so your leveled food is safe.',
        ],
        sources: ['hh-champions', 'gb-1190', 'ayu-champs', 'hh-gear-new', 'plarium-gear', 'hh-leveling', 'ayu-campaign'],
      },
    ],
  },
  {
    id: 'demon-lord',
    name: 'Demon Lord (Clan Boss)',
    intro: 'Start with a traditional team that survives by debuffs and buffs, then move to an unkillable speed tune once your Speed gear allows it. Four keys a day; each regenerates every 6 hours.',
    teams: [
      {
        id: 'dl-traditional',
        title: 'Early traditional team (use from day 2)',
        goal: 'Brutal now, Nightmare once the stat targets below are met. No speed tune required.',
        slots: [
          { id: 'hierophant-lazarius', role: 'Lead and support', lead: true, why: '25% Speed aura for the whole team. A2 puts Block Debuffs on your team, which blocks the boss’s affinity debuffs and stun; A3 adds team Turn Meter, Increase ATK and Strengthen; passive revives a fallen ally.' },
          { id: 'maneater', role: 'Decrease ATK and safety', why: 'Critical A1 hits put 50% Decrease ATK on the boss (DeadwoodJedi: the most important debuff for a traditional team). A3 gives the whole team Unkillable plus Block Debuffs for 2 turns.' },
          { id: 'gnut', role: 'Decrease ATK, Weaken, damage', why: 'A2 places 50% Decrease ATK and 25% Weaken (DeadwoodJedi: Weaken beats Decrease DEF below Nightmare) and gives him Counterattack; A3 heals him from the damage dealt.' },
          { id: 'demytha', role: 'Healer and buff extender', why: 'A2 heals the team, extends your buffs and shortens your debuffs; A3 puts Block Damage plus Continuous Heal on everyone.' },
          { id: 'ninja', role: 'Damage, Decrease DEF, HP Burn', why: 'Your only HP Burn here (DeadwoodJedi: one HP Burn champion is enough). A2 activates the burn instantly on bosses; A1 places Decrease DEF.' },
        ],
        alternates: [
          { id: 'geomancer', note: 'Force-affinity days: swap in for Ninja, who takes weak hits from a Force boss (DeadwoodJedi notes Ninja does not work against Force).' },
          { id: 'sepulcher-sentinel', note: 'Magic-affinity days: swap in for Gnut, whose Spirit hits are weak against a Magic boss. Decrease ATK plus team Block Debuffs.' },
          { id: 'tayrel', note: 'Magic days alternative to Gnut: Decrease ATK on A1 and AoE Decrease DEF on A2.' },
          { id: 'corvis-the-corruptor', note: 'Once built: poisons with Poison Sensitivity, extends debuffs and buffs, takes up to 25% less damage from a poisoned boss. Swap for Demytha.' },
          { id: 'kunoichi', note: 'Ally Protection and AoE Leech for extra sustain.' },
        ],
        notes: [
          'Debuff priority for traditional teams (DeadwoodJedi): Decrease ATK, then Poison, then a single HP Burn, then Weaken (Easy to Brutal) and Decrease DEF (Nightmare and Ultra-Nightmare).',
          'The boss is immune to Stun, Freeze, Sleep, Turn Meter reduction, cooldown increases, Fear and Provoke, so those parts of a kit do nothing here.',
          'Blessings (DeadwoodJedi): one Brimstone, one Cruelty, the rest Phantom Touch. Masteries on damage dealers: Warmaster or Giant Slayer.',
          'Move up a difficulty only when the team meets the stat targets in the table on this page.',
        ],
        sources: ['dwj-first', 'dwj-beginner', 'dwj-ninjacat', 'ayu-champs'],
      },
      {
        id: 'dl-ninjacateater',
        title: 'Target unkillable: Ninja CatEater',
        goal: 'DeadwoodJedi rates it 2 keys on Ultra-Nightmare, all affinities, moderate difficulty. You own all four named pieces.',
        slots: [
          { id: 'maneater', role: 'Unkillable', speed: '255', why: 'Opens A1 then A3 on UNM and NM; A1, A1, A3 on Brutal.' },
          { id: 'seeker', role: 'Turn Meter', speed: '218', why: 'A1 three times then A2 on UNM (5 times on NM, 4 on Brutal). If he takes the first stun, add two more A1s.' },
          { id: 'ninja', role: 'Damage', speed: '192–204', why: 'Opens A2 then A3; AI preset A3 first, A2 second. No counterattack gear or masteries.' },
          { id: 'helicath', role: 'Block Damage', speed: '192–194', why: 'A1, A1, A1 then his Block Damage skill on UNM and NM; opens with it on Brutal.' },
          { id: 'fahrakin-the-fat', role: 'Damage (ally attack)', speed: '179–183', why: 'DeadwoodJedi asks for an Ally Attack damage dealer here, timed right before the stun. Fahrakin’s A3 is a team crit buff into an ally attack. Any 179–183 damage dealer works if he is not built yet.' },
        ],
        notes: [
          'Speeds are true speeds without auras. Check every number in the DeadwoodJedi calculator before your first run.',
          'Force-affinity boss: replace Ninja with a damage dealer at 214 speed, as in the normal CatEater tune.',
          'Keep Maneater and Helicath last in the turn order with a weak or neutral champion ahead of them so they never take the first stun.',
          'Gear: no Relentless and nothing that changes Turn Meter or skill timing. Warmaster on everyone.',
        ],
        tune: {
          label: 'DeadwoodJedi calculator links',
          rows: [
            { id: 'Ultra-Nightmare', speed: 'deadwoodjedi.info/cb/9dbbc2b22c9ffe8be78d47dae49e676038edb160' },
            { id: 'Nightmare', speed: 'deadwoodjedi.info/cb/deef19472a49947551ed709e070d4d555429739b' },
            { id: 'Brutal', speed: 'deadwoodjedi.info/cb/8f2256aa43898895eec5c969c58e13dc9c1235bc' },
          ],
        },
        sources: ['dwj-ninjacat', 'dwj-cateater'],
      },
      {
        id: 'dl-hmm',
        title: 'Budget alternative: High Myth Man',
        goal: 'DeadwoodJedi: easy, 2 keys on Ultra-Nightmare, all affinities. Uses slow speeds except for Maneater.',
        slots: [
          { id: 'maneater', role: 'Unkillable', speed: '263–280', why: 'Opens A1, A1, A3 with a one-turn delay.' },
          { id: 'high-khatun', role: 'Speed lead', lead: true, speed: '138–141 (UNM), 128–131 (NM)', why: 'Opens A2 on UNM; A1, A1, A2 on NM. No Lasting Gifts mastery.' },
          { id: 'demytha', role: 'Block Damage', speed: '131.57', why: 'Opens A2, A1, A3. Two Perception sets and no speed substats on her.' },
          { id: 'gnut', role: 'Damage', speed: '139–142', why: 'Any damage dealer at this speed; Gnut adds Decrease ATK and Weaken.' },
          { id: 'rathalos-blademaster', role: 'Damage', speed: '139–142', why: 'Any damage dealer at this speed; Rathalos ignores DEF against bosses.' },
        ],
        notes: ['Windows are tight: DeadwoodJedi asks you to verify every speed in the calculator, including set bonuses.'],
        sources: ['dwj-hmm'],
      },
    ],
  },
  {
    id: 'hydra',
    name: 'Hydra',
    intro: 'Unlocks at account level 45. Six champions, and you will need several teams over time. Plan for every head, not only the ones that start.',
    teams: [
      {
        id: 'hydra-main',
        title: 'Hydra team for Normal, then Hard',
        goal: 'Normal Hydra: every champion at 211+ Speed (fastest head is 210) and about 215 Accuracy when the Head of Suffering is out.',
        slots: [
          { id: 'hierophant-lazarius', role: 'Lead, Block Buffs, revive', lead: true, why: 'HellHades: his base form keeps buffs off the Hydra while boosting damage and survival with Increase ATK and Strengthen. Block Debuffs on allies and a passive revive.' },
          { id: 'loki-the-deceiver', role: 'Second Block Buffs', why: 'AoE Block Buffs on A2 and team heals under Perfect Veil. HellHades: a second Block Buffs source matters because heads respawn more often after the rebalance.' },
          { id: 'visix-the-unbowed', role: 'Provoke and protection', why: 'AoE Provoke for the Head of Decay, Decrease SPD and Ally Protection. She is the first pick in HellHades’ quick-battle example team.' },
          { id: 'geomancer', role: 'HP Burn, Weaken, Decrease ACC', why: 'In HellHades’ example team. His reflect helps against Poison Cloud; HP Burn is strong on lower difficulties.' },
          { id: 'ninja', role: 'Damage and Decrease DEF', why: 'Ayumilove Hydra 5. Decrease DEF on A1 and instant HP Burn activation on bosses. He takes the damage slot Royal Guard fills in HellHades’ example team because he is already built.' },
          { id: 'gnut', role: 'Decrease ATK, Weaken, damage', why: 'Ayumilove Hydra 5; AoE Decrease ATK and Weaken for the Head of Wrath.' },
        ],
        alternates: [
          { id: 'royal-guard', note: 'HellHades’ example-team damage dealer: Enemy MAX HP AoE plus Decrease DEF and SPD. Build later; Ninja covers the job.' },
          { id: 'seeker', note: 'HellHades epic pick: A1 Provoke chance for Decay, team Turn Meter and Increase ATK.' },
          { id: 'scyl-of-the-drakes', note: 'Healing every turn and a revive with Ally Protection.' },
          { id: 'ultimate-deathknight', note: 'Hydra 5: Provoke, team shield and Continuous Heal, AoE Decrease ATK.' },
          { id: 'deliana', note: 'Backup AoE Block Buffs.' },
          { id: 'artak', note: 'Hydra 5: AoE HP Burn and Decrease ATK.' },
          { id: 'helicath', note: 'Hydra 5: team shields and Block Damage against Wrath.' },
        ],
        notes: [
          'Blight: Poison Cloud. Counter with Block Buffs or HP Burn.',
          'Suffering: raises the Accuracy you need by 50 while alive.',
          'Wrath: hits hard. Decrease ATK, Shields, Increase DEF, Revive on Death, Strengthen.',
          'Decay: Provoke it.',
          'Torment: Fear. Perfect Veil, or burn it down while cleansing.',
          'Mischief: steals buffs. One high-Resistance "Mischief tank" (355 RES on Normal) soaks it.',
          'HellHades: aim for about 25 more Accuracy than the target’s Resistance.',
        ],
        sources: ['hh-hydra-start', 'hh-hydra-qb', 'hh-hydra-epics', 'hh-hydra-nm', 'ayu-champs', 'hh-newplayer'],
      },
    ],
  },
  {
    id: 'chimera',
    name: 'Chimera',
    intro: 'Your clan needs at least 10 players at level 33+ and 50 activity stars in the week before Chimera Clash. Five champions, 65 turns, forms rotate Ultimate, Ram, Lion, Viper.',
    teams: [
      {
        id: 'chimera-main',
        title: 'Chimera team for Easy and Normal',
        goal: 'Cover Decrease ATK, DEF and SPD, team Speed, revives, and Poison plus HP Burn for Trials.',
        slots: [
          { id: 'hierophant-lazarius', role: 'Lead, revive, Block Debuffs', lead: true, why: '25% Speed aura, a passive revive (Viper Necrosis loses a stack per revived ally) and Block Debuffs on the team.' },
          { id: 'valeria', role: 'Speed control', why: 'Team Increase SPD on A1 and AoE Decrease SPD on A2: HellHades and Inteleria both call speed control essential here.' },
          { id: 'gnut', role: 'Decrease ATK, Weaken, sturdy damage', why: 'Ayumilove Chimera 5. High DEF and self-healing help him survive the Ram duel.' },
          { id: 'ninja', role: 'Damage, Decrease DEF, HP Burn', why: 'Ayumilove Chimera 5; breaks Ram duels quickly with boss damage.' },
          { id: 'geomancer', role: 'HP Burn, Weaken, buff steal', why: 'HellHades top-10 epic: reflect scales with difficulty and his A2 steals the Ultimate Form’s Increase Speed.' },
        ],
        alternates: [
          { id: 'fahrakin-the-fat', note: 'HellHades top-10 epic: Poison and HP Burn for Trials plus a team ally attack.' },
          { id: 'whisper', note: 'HellHades top-10 epic: Void, so never weak in any rotation.' },
          { id: 'scyl-of-the-drakes', note: 'Healing and revive if you lose champions in the Ram duel.' },
          { id: 'dorothy-gale', note: 'AoE Decrease DEF and Decrease ACC, buff steal.' },
        ],
        notes: [
          'Ram: duels one champion; the target breaks free by dealing 1% of the attacker’s MAX HP.',
          'Lion: the marked champion ignores Block Damage, Unkillable, Strengthen, Ally Protection, Veil and Shields, so raw HP matters.',
          'Viper: each ally death adds a Necrosis stack (5% MAX HP per turn) to every survivor; reviving removes stacks.',
        ],
        sources: ['inteleria-chimera', 'hh-chimera-epics', 'hh-chimera', 'ayu-champs'],
      },
    ],
  },
  {
    id: 'dungeons',
    name: 'Dungeons',
    intro: 'Spider, Dragon, Fire Knight, Ice Golem and Minotaur run on your core seven; swap in the listed upgrades as they reach Rank 6. The month-3+ dungeons name the specialists to build when you get there. Farm a dungeon when an event or tournament makes it worth the energy.',
    teams: [
      {
        id: 'spider',
        title: "Spider's Den",
        goal: 'Accessories and silver. Stage 20 needs about 225 Accuracy (HellHades).',
        slots: [
          { id: 'hierophant-lazarius', role: 'Lead and support', lead: true, why: 'Spider 5. Speed aura, Block Debuffs against spiderling poisons, revive.' },
          { id: 'geomancer', role: 'HP Burn and Turn Meter', why: 'HellHades: A3 drains Turn Meter while placing HP Burn and Weaken.' },
          { id: 'big-un', role: 'Waves and Turn Meter control', why: 'Spider 5. His AoE kills spiderlings before they act (Ayumilove’s early strategy), and his A3 lowers Turn Meter and Speed.' },
          { id: 'maneater', role: 'Boss Turn Meter and safety', why: 'Spider 5. His A2 empties the boss’s Turn Meter into his own; his A3 gives Unkillable and Block Debuffs.' },
          { id: 'demytha', role: 'Sustain', why: 'Spider 5: shields, heals and Block Damage.' },
        ],
        alternates: [
          { id: 'artak', note: 'Your first upgrade here: HellHades’ HP Burn pick (places and instantly activates burns on up to 11 enemies), and Ayumilove 5 for Spider and Spider hard.' },
          { id: 'coldheart', note: 'HellHades pick: full Turn Meter drain plus Enemy MAX HP damage.' },
          { id: 'helicath', note: 'Spider 5: Weaken, shields and Block Damage.' },
          { id: 'visix-the-unbowed', note: 'Spider 5: Turn Meter control and AoE Provoke.' },
          { id: 'mordecai', note: 'HellHades: AoE HP Burn that ignores affinity, plus team ATK and Turn Meter.' },
        ],
        notes: [
          'Keep the boss from taking turns: she eats spiderlings to heal and gain ATK.',
          'From stage 21 Turn Meter reduction is halved; on Hard she ignores Turn Meter and Speed control, so lean on HP Burn activation.',
        ],
        sources: ['hh-spider', 'ayu-spider', 'ayu-champs'],
      },
      {
        id: 'dragon',
        title: "Dragon's Lair",
        goal: 'Speed and Lifesteal sets (HellHades). Farm from stage 13, the first stage with 6★ gear. Stage 25 Normal needs about 225 Accuracy.',
        slots: [
          { id: 'big-un', role: 'Wave clear', why: 'Dragon 5; AoE every turn clears both waves.' },
          { id: 'ninja', role: 'Boss damage', why: 'Dragon 5: Decrease DEF and HP Burn.' },
          { id: 'maneater', role: 'Survival', why: 'Dragon 5: Unkillable and Block Debuffs protect the team from the breath attack’s Stun.' },
          { id: 'demytha', role: 'Sustain', why: 'Dragon 5: heals, Block Damage, buff extension.' },
          { id: 'gnut', role: 'Decrease ATK and damage', why: 'Dragon 4 with AoE Decrease ATK and Weaken.' },
        ],
        alternates: [
          { id: 'corvis-the-corruptor', note: 'Target team: HellHades poison pick (four Poisons with Poison Sensitivity).' },
          { id: 'xenomorph', note: 'Target team: HellHades poison pick (Infest splash, three poisons on crit).' },
          { id: 'seer', note: 'Target team: HellHades names him as a specialist wave clearer.' },
          { id: 'frozen-banshee', note: 'Poison Sensitivity source for a poison team.' },
        ],
        notes: ['HellHades: poison ticks on the Dragon’s turns and stacks, so a poison team plus survival is the reliable route. Deal enough damage during the Inhale phase to keep Scorch sealed.'],
        sources: ['hh-dragon', 'hh-gear-new', 'ayu-champs'],
      },
      {
        id: 'fire-knight',
        title: "Fire Knight's Castle",
        goal: 'Savage and Regeneration sets (HellHades). Break the shield with many hits, then keep his Turn Meter down.',
        slots: [
          { id: 'gnut', role: 'Shield break and control', lead: true, why: 'HellHades: triple-hit A1 reduces Turn Meter, A3 Enemy MAX HP damage, A2 Counterattack, Decrease ATK, Weaken.' },
          { id: 'geomancer', role: 'Turn Meter and HP Burn', why: 'Fire Knight 5 (Ayumilove); HellHades lists him for Fire Knight.' },
          { id: 'demytha', role: 'Sustain', why: 'Fire Knight 5: shields and heals while the shield is up.' },
          { id: 'big-un', role: 'Waves and Decrease DEF', why: 'Fire Knight 5: A3 hits twice and lowers Turn Meter and Speed.' },
          { id: 'hierophant-lazarius', role: 'Speed and Block Debuffs', why: 'Speed aura so your team outpaces Fyro; Block Debuffs against his Decrease SPD.' },
        ],
        alternates: [
          { id: 'royal-guard', note: 'Target team: HellHades pick, four-hit A3 with Decrease SPD and Turn Meter reduction.' },
          { id: 'coldheart', note: 'Target team: HellHades pick, four-hit A1 and full Turn Meter drain.' },
          { id: 'skimfos-the-consumed', note: 'HellHades pick: steals 100% Turn Meter on crit.' },
          { id: 'visix-the-unbowed', note: 'Fire Knight 5 with Turn Meter steal.' },
          { id: 'tayrel', note: 'Fire Knight 5: Decrease DEF and Turn Meter cut.' },
        ],
        notes: [
          'While shielded he takes 80% less damage and ignores debuffs; each hit removes one shield charge (10 at stage 20, 12 at stage 25).',
          'He is immune to Stun, Freeze, Sleep, Provoke and Fear. Use Turn Meter reduction and Decrease SPD after the shield drops.',
          'Weak hits stop Turn Meter effects, so prefer champions with a positive or neutral affinity for the stage.',
        ],
        sources: ['hh-fk', 'hh-gear2025', 'ayu-champs'],
      },
      {
        id: 'ice-golem',
        title: "Ice Golem's Peak",
        goal: 'Poison and HP Burn cross his HP thresholds without triggering Frigid Vengeance.',
        slots: [
          { id: 'ninja', role: 'Burn and damage', why: 'Ice Golem 5; HP Burn ticks never trigger Frigid Vengeance.' },
          { id: 'gnut', role: 'Decrease ATK and control', why: 'Ice Golem 5.' },
          { id: 'maneater', role: 'Survival', why: 'Ice Golem 5: Unkillable for the Frigid Vengeance turns.' },
          { id: 'demytha', role: 'Sustain', why: 'Ice Golem 5: Block Damage and heals.' },
          { id: 'big-un', role: 'Wave clear', why: 'Ice Golem 5.' },
        ],
        alternates: [
          { id: 'corvis-the-corruptor', note: 'Target team: in HellHades’ stage-25 example (extra poisons, debuff extension).' },
          { id: 'ezio-auditore', note: 'Target team: in HellHades’ example (poisons and instant activation).' },
          { id: 'seer', note: 'HellHades: very fast wave clears before handing the boss to the rest of the team.' },
          { id: 'artak', note: 'Ice Golem 5: AoE HP Burn.' },
        ],
        notes: [
          'Frigid Vengeance fires at 80, 60, 45, 30 and 15% HP, revives his minions and hits harder while they live.',
          'Only direct damage triggers it, so let Poison and HP Burn carry the boss through thresholds.',
        ],
        sources: ['hh-ig', 'ayu-champs'],
      },
      {
        id: 'minotaur',
        title: "Minotaur's Labyrinth",
        goal: 'Mastery scrolls. Run it when you are short of scrolls for new six-stars.',
        slots: [
          { id: 'big-un', role: 'Waves', why: 'Minotaur 5.' },
          { id: 'gnut', role: 'Control and damage', why: 'Minotaur 5.' },
          { id: 'ninja', role: 'Boss damage', why: 'Minotaur 5.' },
          { id: 'hierophant-lazarius', role: 'Lead', lead: true, why: 'Minotaur 4; Speed aura and revive.' },
          { id: 'demytha', role: 'Sustain', why: 'Minotaur 4.' },
        ],
        alternates: [
          { id: 'scyl-of-the-drakes', note: 'Minotaur 5.' },
          { id: 'visix-the-unbowed', note: 'Minotaur 5.' },
          { id: 'xenomorph', note: 'Minotaur 5.' },
        ],
        sources: ['ayu-champs'],
      },
      {
        id: 'iron-twins',
        title: 'Iron Twins Fortress',
        goal: 'Soul Coins, which buy the champion souls you need to awaken champions (HellHades). Moderate to hard.',
        slots: [
          { id: 'ninja', role: 'Damage', why: 'Iron Twins 5.' },
          { id: 'geomancer', role: 'HP Burn and reflect', why: 'Iron Twins 5; HellHades lists him for Iron Twins.' },
          { id: 'helicath', role: 'Weaken and shields', why: 'Iron Twins 5.' },
          { id: 'demytha', role: 'Sustain', why: 'Iron Twins 5.' },
          { id: 'maneater', role: 'Unkillable', why: 'Iron Twins 5.' },
        ],
        alternates: [
          { id: 'coldheart', note: 'HellHades lists her for Iron Twins: Enemy MAX HP damage. Build her if this dungeon becomes your wall.' },
          { id: 'lord-champfort', note: 'Iron Twins 5.' },
          { id: 'aox-the-rememberer', note: 'Iron Twins 5.' },
        ],
        sources: ['hh-dungeons', 'ayu-champs'],
      },
      {
        id: 'sand-devil',
        title: "Sand Devil's Necropolis",
        goal: 'Ascension Oil to unlock artifact bonus stats (HellHades). Very hard: wait until month 3+.',
        slots: [
          { id: 'ninja', role: 'Damage', why: 'Sand Devil 5; HellHades names Sand Devil among his best areas.' },
          { id: 'gnut', role: 'Control', why: 'Sand Devil 5.' },
          { id: 'demytha', role: 'Sustain', why: 'Sand Devil 5.' },
          { id: 'fahrakin-the-fat', role: 'Burn and poison', why: 'Sand Devil 5.' },
          { id: 'chronicler-adelyn', role: 'Specialist', why: "Ayumilove: 'Sand Devil specialist', Sand Devil 5." },
        ],
        sources: ['hh-dungeons', 'ayu-champs'],
      },
      {
        id: 'shogun',
        title: "Phantom Shogun's Grove",
        goal: 'The ointment that unlocks accessory bonus stats (HellHades). Hard: month 3+.',
        slots: [
          { id: 'ninja', role: 'Damage', why: 'Phantom Shogun 5.' },
          { id: 'gnut', role: 'Control', why: 'Phantom Shogun 5.' },
          { id: 'royal-guard', role: 'Enemy MAX HP', why: 'Phantom Shogun 5.' },
          { id: 'coldheart', role: 'Enemy MAX HP', why: 'Phantom Shogun 5.' },
          { id: 'whisper', role: 'Damage', why: 'Phantom Shogun 5.' },
        ],
        alternates: [{ id: 'husk', note: 'Phantom Shogun 5.' }],
        sources: ['hh-dungeons', 'ayu-champs'],
      },
    ],
  },
  {
    id: 'arena',
    name: 'Classic Arena',
    intro: 'HellHades’ go-first template: a speed lead, a second Turn Meter booster, then control and damage. Boosters wear Speed only; damage dealers can be slower and build crit.',
    teams: [
      {
        id: 'arena-offense',
        title: 'Offense (go first)',
        goal: 'Act first, land Stun and Decrease DEF, then nuke.',
        slots: [
          { id: 'hierophant-lazarius', role: 'Speed lead and opener', lead: true, why: '25% Speed aura in all battles. A3 fills your Turn Meters, drains theirs and gives Increase ATK and Strengthen. HellHades’ Nub runs him as his fastest opener.' },
          { id: 'seeker', role: 'Second booster', why: 'A2: 30% team Turn Meter, Increase ATK and an Extra Turn. Arena 5 both modes.' },
          { id: 'big-un', role: 'Control and Decrease DEF', why: 'A2 AoE: 75% chance each to Stun and to place 60% Decrease DEF. A3 lowers enemy Turn Meter and Speed. Arena 5 both modes.' },
          { id: 'hephraak', role: 'Nuker', why: "Ayumilove 'Arena specialist': A3 gives himself Increase ATK and C.RATE plus an Extra Turn, then A2 hits everyone and hits low-HP targets twice." },
        ],
        alternates: [
          { id: 'dorothy-gale', note: 'AoE Decrease DEF and Decrease ACC, AoE Stun, 19% Speed aura.' },
          { id: 'xenomorph', note: 'Arena 5 nuker with poisons and True Fear spread.' },
          { id: 'visix-the-unbowed', note: 'Turn Meter steal and AoE Provoke.' },
          { id: 'alice-the-wanderer', note: 'Arena offense 5 nuker.' },
          { id: 'sun-wukong', note: '28% Speed aura in Arena if you want Lazarius elsewhere.' },
        ],
        notes: ['HellHades (Mar 2026): arena is no longer only about going first and nuking, so keep a sturdier go-second option ready.'],
        sources: ['hh-arena', 'hh-arena-combo', 'hh-arena-top20', 'ayu-champs'],
      },
      {
        id: 'arena-defense',
        title: 'Defense',
        goal: 'Make attackers pay: Speed lead, crowd control and a tank.',
        slots: [
          { id: 'hierophant-lazarius', role: 'Speed lead', lead: true, why: 'Arena defense 5. Perfect Veil every turn, revive and Block Buffs.' },
          { id: 'visix-the-unbowed', role: 'Provoke and Turn Meter control', why: 'Arena defense 5. AoE Provoke, Turn Meter steal and Ally Protection, and she is in your build queue.' },
          { id: 'big-un', role: 'Control and damage', why: 'Arena defense 5: AoE Stun and Decrease DEF.' },
          { id: 'ultimate-deathknight', role: 'Tank', why: 'Arena defense 5. HellHades: soaks hits and wastes enemy turns to protect carries.' },
        ],
        alternates: [
          { id: 'dorothy-gale', note: 'Arena defense 5 (HellHades 9/10). If she dies, allies counter her killer, and a revive fires her AoE Stun.' },
          { id: 'scyl-of-the-drakes', note: 'Go-second style: heals, stuns, revive (HellHades names Scyl for go-second teams).' },
          { id: 'ghrush-the-mangler', note: 'Go-second style: DEF-based damage (HellHades names Ghrush).' },
        ],
        sources: ['hh-arena', 'hh-arena-top20', 'ayu-champs'],
      },
    ],
  },
]

export const CB_TARGETS = [
  { diff: 'Easy', spd: 130, acc: '70+', def: '1,800+' },
  { diff: 'Normal', spd: 140, acc: '100+', def: '2,100+' },
  { diff: 'Hard', spd: 150, acc: '150+', def: '2,400+' },
  { diff: 'Brutal', spd: 160, acc: '170+', def: '2,700+' },
  { diff: 'Nightmare', spd: 170, acc: '200+', def: '3,000+' },
  { diff: 'Ultra-Nightmare', spd: 190, acc: '230+', def: '3,500+' },
]
