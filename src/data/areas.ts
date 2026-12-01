import type { RatingKey } from './types'

export const AREA_LABEL: Record<RatingKey, string> = {
  campaign: 'Campaign',
  arenaDef: 'Arena defense',
  arenaOff: 'Arena offense',
  demonLord: 'Demon Lord',
  hydra: 'Hydra',
  chimera: 'Chimera',
  factionWars: 'Faction Wars',
  minotaur: 'Minotaur',
  spider: 'Spider',
  fireKnight: 'Fire Knight',
  dragon: 'Dragon',
  iceGolem: 'Ice Golem',
  ironTwins: 'Iron Twins',
  sandDevil: 'Sand Devil',
  shogun: 'Phantom Shogun',
  spiderHard: 'Spider hard',
  fkHard: 'Fire Knight hard',
  dragonHard: 'Dragon hard',
  igHard: 'Ice Golem hard',
  arcaneKeep: 'Arcane Keep',
  voidKeep: 'Void Keep',
  forceKeep: 'Force Keep',
  spiritKeep: 'Spirit Keep',
  magicKeep: 'Magic Keep',
  dtFloors: 'Doom Tower floors',
  dtMagmaDragon: 'Magma Dragon',
  dtNetherSpider: 'Nether Spider',
  dtFrostSpider: 'Frost Spider',
  dtScarabKing: 'Scarab King',
  dtGriffin: 'Celestial Griffin',
  dtEternalDragon: 'Eternal Dragon',
  dtDreadhorn: 'Dreadhorn',
  dtDarkFae: 'Dark Fae',
}

export const AREA_SHORT: Partial<Record<RatingKey, string>> = {
  demonLord: 'DL',
  hydra: 'Hyd',
  chimera: 'Chi',
  spider: 'Spi',
  fireKnight: 'FK',
  dragon: 'Dra',
  iceGolem: 'IG',
  arenaOff: 'A-off',
  arenaDef: 'A-def',
  campaign: 'Camp',
}

export const AREA_GROUPS: { name: string; keys: RatingKey[] }[] = [
  { name: 'Core content', keys: ['campaign', 'demonLord', 'hydra', 'chimera', 'factionWars', 'arenaOff', 'arenaDef'] },
  { name: 'Dungeons', keys: ['spider', 'fireKnight', 'dragon', 'iceGolem', 'minotaur', 'ironTwins', 'sandDevil', 'shogun'] },
  { name: 'Hard mode', keys: ['spiderHard', 'fkHard', 'dragonHard', 'igHard'] },
  { name: 'Potion Keeps', keys: ['arcaneKeep', 'voidKeep', 'forceKeep', 'spiritKeep', 'magicKeep'] },
  { name: 'Doom Tower', keys: ['dtFloors', 'dtMagmaDragon', 'dtNetherSpider', 'dtFrostSpider', 'dtScarabKing', 'dtGriffin', 'dtEternalDragon', 'dtDreadhorn', 'dtDarkFae'] },
]

export const TABLE_COLS: RatingKey[] = ['demonLord', 'hydra', 'chimera', 'spider', 'fireKnight', 'dragon', 'iceGolem', 'arenaOff', 'arenaDef', 'campaign']
