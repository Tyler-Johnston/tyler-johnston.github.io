import { Fragment, useRef, useState, type ReactNode } from 'react';
import {
  Container,
  Title,
  Text,
  Stack,
  SimpleGrid,
  Flex,
  Group,
  Button,
  Box,
} from '@mantine/core';
import {
  IconArrowLeft,
  IconArrowRight,
  IconCheck,
  IconCrown,
  IconExternalLink,
  IconMoodSmile,
  IconHeartHandshake,
  IconMessages,
  IconPlayerPlayFilled,
  IconVolume,
} from '@tabler/icons-react';
import { Link } from 'react-router-dom';
import {
  fdBattleHero,
  fdBattleHeroClip,
  fdBattleStandard,
  fdBattleMultipleChoice,
  fdBattleActiveRecall,
  fdBattleSpellSprint,
  fdBattleMatching,
  fdBattleAudioRecall,
  fdBattleAudioChoice,
  fdBattleWordSort,
  fdModeStandard,
  fdModeActiveRecall,
  fdModeSpellSprint,
  fdModeMultipleChoice,
  fdModeMatching,
  fdModeAudioRecall,
  fdModeAudioChoice,
  fdModeBossBattle,
  fdModeWordSort,
  fdOverviewPlay,
  fdOverviewCollect,
  fdOverviewStudy,
  fdOverviewTools,
  fdAncientDragon,
  fdDragonEggShiny,
  fdVortoise,
  fdVortoiseShiny,
  fdMycarch,
  fdMycarchShiny,
  fdWispy,
  fdWispyShiny,
  fdDungeonBastion,
  fdWither,
  fdWraith,
  fdSmidge,
  fdSmudge,
  fdSludge,
  fdWispWarlord,
  fdVestige,
  fdCantrip,
  fdCroak,
  fdVoidbringer,
  fdCoil,
  fdMinotaur,
  fdSpore,
  fdFang,
  fdFlux,
  fdFink,
  fdMycelite,
  fdBlightmaw,
  fdDungeonLabyrinth,
  fdDungeonHollow,
  fdDungeonDrain,
  fdGoldStreak,
  fdGoldSword,
  fdGoldChestplate,
  fdGoldBoots,
  fdGoldPouch,
  fdGoldOutfit1,
  fdGoldOutfit2,
  fdGoldOutfit3,
  fdGoldScience,
  fdGoldHumanities,
  fdGoldTechnology,
  fdStudyWrite,
  fdStudyPaste,
  fdStudyAnki,
  fdStudyFile,
  fdStudyLanguages,
  fdToolLink,
  fdToolShare,
  fdToolGoal,
  fdToolTune,
  fdFlagMexican,
  fdFlagBrazilian,
  fdFlagChinese,
  fdFlagTurkish,
  fdFlagSpanish,
  fdFlagFrench,
  fdFlagGerman,
  fdFlagItalian,
  fdFlagPortuguese,
  fdFlagRussian,
  fdFlagJapanese,
  fdFlagKorean,
  fdBomDiaPortugal,
  fdBuenosDiasSpain,
  fdBuenosDiasMexico,
  fdBonjour,
  fdGutenMorgen,
  fdBuongiorno,
  fdDobroyeUtro,
  fdOhayou,
  fdJoeunAchim,
  fdZaoshangHao,
  fdBomDiaBrazil,
  fdIconCrown,
  fdEmojiSunglasses,
  fdEmojiHeart,
  fdEmojiFire,
  fdEmojiSkull,
  fdFarmingCarrot,
  fdFarmingApple,
  fdFarmingWatermelon,
  fdFarmingCorn,
  fdPlanetJupiter,
  fdPlanetEarth,
  fdPlanetMars,
  fdPlanetSaturn,
  fdRetroMac,
  fdRetroPhone,
  fdRetroLaptop,
  fdRetroCamera,
  fdRpgBackpack,
  fdRpgLetter,
  fdRpgCoins,
  fdFlagJapanCircle,
  fdFlagBrazilHeart,
  fdFlagFranceRectangle,
  fdFlagKoreaSquare,
  fdIconKey,
  fdIconBook,
  fdIconCat,
  fdBestiaryFighters,
  fdWardenUnknown,
  fdMap,
  fdWarden,
  fdDragonEgg,
  fdSquire,
  fdKnight,
  fdVanguard,
  fdDragon,
  fdWardenShiny,
  fdFighterSteve,
  fdFighterAryll,
  fdFighterBoyWizard,
  fdFighterPrincess,
  fdFighterMalandro,
  fdFighterCowboy,
  fdFighterKing,
  fdFighterOldWizard,
  fdFighterAkalite,
} from '../../data/imageAssets';
import { ZoomableProjectImage } from '../../components/ui/ZoomableProjectImage';

const techStack = ['Angular', 'TypeScript', 'IndexedDB', 'Supabase', 'PostgreSQL'];

// When each answer in battle_hero.mp4 is on screen, until the next question. Pausing then
// goes back to just before that answer was picked, where the clip has a keyframe.
const heroAnswers = [
  { from: 1.6, until: 2.567, to: 1.41 },
  { from: 4.16, until: 5.167, to: 3.98 },
  { from: 6.73, until: 7.733, to: 6.54 },
  { from: 9.23, until: Infinity, to: 9.04 },
];

interface Shot {
  src: string;
  /** Its 16px icon from the game, shown beside the label. */
  icon?: string;
  label: string;
  note: string;
}

const reviewBattles: Shot[] = [
  { src: fdBattleStandard, icon: fdModeStandard, label: 'Standard', note: 'Reveal the card, then grade your own recall. The grade sets when the card comes back.' },
  { src: fdBattleActiveRecall, icon: fdModeActiveRecall, label: 'Active Recall', note: 'No options to lean on. Type the answer from memory.' },
  { src: fdBattleSpellSprint, icon: fdModeSpellSprint, label: 'Spell Sprint', note: 'Spell the word from a tray of letters before the timer runs out.' },
  { src: fdBattleAudioRecall, icon: fdModeAudioRecall, label: 'Audio Recall', note: 'Hear the word, then type what it means.' },
];

const practiceBattles: Shot[] = [
  { src: fdBattleMultipleChoice, icon: fdModeMultipleChoice, label: 'Multiple Choice', note: 'Pick the right answer out of four to land a hit.' },
  { src: fdBattleMatching, icon: fdModeMatching, label: 'Matching Pairs', note: 'Match every prompt to its answer.' },
  { src: fdBattleWordSort, icon: fdModeWordSort, label: 'Word Sort', note: 'Tap the words into order to rebuild the translation.' },
  { src: fdBattleAudioChoice, icon: fdModeAudioChoice, label: 'Audio Choice', note: 'Hear the word, then pick what it means.' },
];

/** One enemy's way through the bestiary, from unknown to complete. */
const bestiaryStory = [
  { src: fdWardenUnknown, title: 'Unknown', text: 'Every enemy starts as a gray outline.' },
  { src: fdWarden, title: 'Met', text: 'Fight the Warden once and its page fills in.' },
  { src: fdWardenShiny, title: 'Shiny', text: 'Find its rare recolor, a 1 in 256 chance worth five times the XP.' },
  { src: fdBestiaryFighters, smooth: true, title: 'Mastered', text: 'Beat it with each of your nine fighters.' },
];

const overview = [
  { icon: fdOverviewPlay, name: 'Play', text: 'Right answers strike enemies and mistakes cost you health. Game modes include typing, matching, listening, and boss battles.' },
  { icon: fdOverviewCollect, name: 'Collect', text: 'Choose your route through connected rooms, fill your bestiary, unlock fighters, and earn gold for new dungeons, outfits, and gear.' },
  { icon: fdOverviewStudy, name: 'Study', text: 'Make your own cards or import them from Anki. Courses are planned for major world languages, science, humanities, and technology.' },
  { icon: fdOverviewTools, name: 'Tools', text: 'Free text-to-speech for major world languages, notes linked to your decks, and stats on your habits and goals.' },
];

interface Enemy {
  name: string;
  src: string;
}

const enemy = {
  dragonEgg: { name: 'Dragon Egg', src: fdDragonEgg },
  squire: { name: 'Squire', src: fdSquire },
  warden: { name: 'Warden', src: fdWarden },
  knight: { name: 'Knight', src: fdKnight },
  vanguard: { name: 'Vanguard', src: fdVanguard },
  dragon: { name: 'Dragon', src: fdDragon },
  ancientDragon: { name: 'Ancient Dragon', src: fdAncientDragon },
  wither: { name: 'Wither', src: fdWither },
  wraith: { name: 'Wraith', src: fdWraith },
  smidge: { name: 'Smidge', src: fdSmidge },
  smudge: { name: 'Smudge', src: fdSmudge },
  sludge: { name: 'Sludge', src: fdSludge },
  wispWarlord: { name: 'Wisp Warlord', src: fdWispWarlord },
  vestige: { name: 'Vestige', src: fdVestige },
  cantrip: { name: 'Cantrip', src: fdCantrip },
  croak: { name: 'Croak', src: fdCroak },
  voidbringer: { name: 'Voidbringer', src: fdVoidbringer },
  coil: { name: 'Coil', src: fdCoil },
  minotaur: { name: 'Minotaur', src: fdMinotaur },
  spore: { name: 'Spore', src: fdSpore },
  fang: { name: 'Fang', src: fdFang },
  flux: { name: 'Flux', src: fdFlux },
  fink: { name: 'Fink', src: fdFink },
  mycelite: { name: 'Mycelite', src: fdMycelite },
  blightmaw: { name: 'Blightmaw', src: fdBlightmaw },
  vortoise: { name: 'Vortoise', src: fdVortoise },
  mycarch: { name: 'Mycarch', src: fdMycarch },
  wispy: { name: 'Wispy', src: fdWispy },
};

const levelPath = ['Beat enemies', 'Earn XP', 'Level up', 'Unlock a fighter'];

interface Dungeon {
  name: string;
  icon: string;
  text: string;
  /** The enemy shown with its shiny in the bestiary. */
  enemy: Enemy;
  shiny: string;
  /** Landmarks and the enemies likelier there, "???" until the dungeon is mapped. */
  places: { name: string; enemies: Enemy[] }[];
  boss: Enemy;
  bossPlace: string;
  map?: string;
}

const dungeons: Dungeon[] = [
  {
    name: 'The Bastion',
    icon: fdDungeonBastion,
    text: 'A castle keep and the dragon inside it.',
    enemy: enemy.dragonEgg,
    shiny: fdDragonEggShiny,
    map: fdMap,
    places: [
      { name: 'Chapel', enemies: [enemy.dragonEgg, enemy.warden, enemy.vanguard] },
      { name: 'Great hall', enemies: [enemy.squire, enemy.warden, enemy.vanguard] },
      { name: 'Stables', enemies: [enemy.squire, enemy.knight, enemy.dragon] },
      { name: 'Cistern', enemies: [enemy.dragonEgg, enemy.knight, enemy.dragon] },
    ],
    boss: enemy.ancientDragon,
    bossPlace: 'Throne',
  },
  {
    name: 'The Labyrinth',
    icon: fdDungeonLabyrinth,
    text: 'A frozen maze and the minotaur at its heart.',
    enemy: enemy.vortoise,
    shiny: fdVortoiseShiny,
    boss: enemy.minotaur,
    places: [
      { name: '???', enemies: [enemy.vestige, enemy.cantrip, enemy.vortoise] },
      { name: '???', enemies: [enemy.croak, enemy.voidbringer, enemy.coil] },
    ],
    bossPlace: '???',
  },
  {
    name: 'The Hollow',
    icon: fdDungeonHollow,
    text: 'A fungal forest and the beasts that roam it.',
    enemy: enemy.mycarch,
    shiny: fdMycarchShiny,
    boss: enemy.blightmaw,
    places: [
      { name: '???', enemies: [enemy.spore, enemy.fang, enemy.flux] },
      { name: '???', enemies: [enemy.fink, enemy.mycelite, enemy.mycarch] },
    ],
    bossPlace: '???',
  },
  {
    name: 'The Drain',
    icon: fdDungeonDrain,
    text: 'Flooded sewers and the sludge that fills them.',
    enemy: enemy.wispy,
    shiny: fdWispyShiny,
    boss: enemy.wispWarlord,
    places: [
      { name: '???', enemies: [enemy.wispy, enemy.wither, enemy.wraith] },
      { name: '???', enemies: [enemy.smidge, enemy.smudge, enemy.sludge] },
    ],
    bossPlace: '???',
  },
];

interface SpriteItem {
  icons: string[];
  name: string;
  /** Short amber text, such as "Coming soon". */
  label?: string;
  text: string;
}

const goldEarned: SpriteItem[] = [
  { icons: [fdGoldStreak], name: 'Keep your streak', text: 'Play one run today.' },
  { icons: [fdModeMultipleChoice], name: 'Try a mode', text: 'Play the one picked for the day.' },
  { icons: [fdGoldSword], name: 'Hunt an enemy', text: 'Track down and beat the day\u2019s target.' },
  { icons: [fdGoldPouch], name: 'Achievements', text: 'Like spotting five shinies or studying 30 days in a row.' },
  { icons: [fdModeBossBattle], name: 'Arcade rewards', label: 'Coming soon', text: 'Win gold in Arcade modes.' },
];

/** What lasts comes first, one-run boosts last. */
const goldSpent: SpriteItem[] = [
  { icons: [fdGoldScience, fdGoldHumanities, fdGoldTechnology], name: 'Roadmaps', text: 'A guided course on a new subject, like World Geography.' },
  { icons: [fdDungeonLabyrinth, fdDungeonHollow, fdDungeonDrain], name: 'Dungeons', text: 'A new place to explore, with its own enemies and boss.' },
  { icons: [fdGoldOutfit1, fdGoldOutfit2, fdGoldOutfit3], name: 'Outfits', text: 'New colors to mix and match, like Malandro\u2019s suit and hat trim.' },
  { icons: [fdGoldSword, fdGoldChestplate, fdGoldBoots], name: 'Gear', text: 'A boost for one run: more damage, XP, defense, or luck.' },
  { icons: [fdEmojiSunglasses, fdPlanetJupiter, fdRetroMac], name: 'Icon packs', text: 'Themed sets, like emojis, planets, or retro tech.' },
];

const cardSources: SpriteItem[] = [
  { icons: [fdStudyWrite], name: 'Write them', text: 'A prompt on the front, its answer on the back.' },
  { icons: [fdStudyPaste], name: 'Paste a list', text: 'One card per line.' },
  { icons: [fdStudyAnki], name: 'Move from Anki', text: 'Import the text of your decks, cloze cards included.' },
  { icons: [fdStudyFile], name: 'Open a file', text: 'Excel, CSV, JSON, or plain text.' },
];

const pastedList = ['ol\u00e1 - hello', 'obrigado - thank you', 'gato - cat'];

/**
 * The wait after each right answer, rounded from the app's own FSRS settings with every review done on time.
 * wide and tall are the size of each hop on desktop (left to right) and phones (downwards). They grow with
 * the wait, but are not to scale.
 */
const hops = [
  { wait: '2 days', wide: { along: 120, rise: 62 }, tall: { along: 44, rise: 34 } },
  { wait: '11 days', wide: { along: 190, rise: 100 }, tall: { along: 52, rise: 52 } },
  { wait: '6 weeks', wide: { along: 290, rise: 146 }, tall: { along: 66, rise: 74 } },
  { wait: '5 months', wide: { along: 420, rise: 196 }, tall: { along: 86, rise: 98 } },
];

/** The first section of the Portuguese course; x is the offset that makes the path wind. */
const coursePath = [
  { Icon: IconVolume, name: 'Pronunciation', x: 0 },
  { Icon: IconMoodSmile, name: 'Greetings', x: 44 },
  { Icon: IconHeartHandshake, name: 'Polite phrases', x: 64 },
  { Icon: IconMessages, name: 'Small talk', x: 36 },
  { Icon: IconCrown, name: 'Section review', x: 0 },
];

const plannedCourses: SpriteItem[] = [
  { icons: [fdStudyLanguages], name: 'Languages', text: 'Major world languages, starting with Portuguese.' },
  { icons: [fdGoldScience], name: 'Science', text: 'Anatomy, biology, and the natural world.' },
  { icons: [fdGoldHumanities], name: 'Humanities', text: 'Geography, history, art, and mythology.' },
  { icons: [fdGoldTechnology], name: 'Technology', text: 'Computers, programming, and digital systems.' },
];

interface Voice {
  flag: string;
  name: string;
  lang: string;
  /** "Good morning" in this language. */
  phrase: string;
  /** The app's own text-to-speech clip, and the loudness of each 28th of it. Missing means coming soon. */
  sample?: { clip: string; wave: number[] };
}

/** The languages in the app's shop. The ones with a voice come first. */
const voices: Voice[] = [
  {
    flag: fdFlagPortuguese,
    name: 'European Portuguese',
    lang: 'pt-PT',
    phrase: 'bom dia',
    sample: {
      clip: fdBomDiaPortugal,
      wave: [0, 0, 0.01, 0.1, 0.22, 0.94, 1, 0.85, 0.62, 0.43, 0.37, 0.38, 0.37, 0.36, 0.56, 0.46, 0.36, 0.25, 0.13, 0.07, 0.03, 0, 0, 0, 0, 0, 0, 0],
    },
  },
  {
    flag: fdFlagBrazilian,
    name: 'Brazilian Portuguese',
    lang: 'pt-BR',
    phrase: 'bom dia',
    sample: {
      clip: fdBomDiaBrazil,
      wave: [0, 0, 0, 0.01, 0.01, 0.01, 0.01, 0.01, 0, 0.01, 0.27, 1, 0.93, 0.32, 0.25, 0.15, 0.48, 0.55, 0.48, 0.61, 0.58, 0.44, 0.17, 0.04, 0, 0, 0, 0],
    },
  },
  {
    flag: fdFlagSpanish,
    name: 'European Spanish',
    lang: 'es-ES',
    phrase: 'buenos días',
    sample: {
      clip: fdBuenosDiasSpain,
      wave: [0, 0.02, 0.23, 0.77, 0.82, 0.93, 1, 0.96, 0.6, 0.59, 0.67, 0.52, 0.14, 0.06, 0.19, 0.52, 0.38, 0.52, 0.8, 0.79, 0.85, 0.55, 0.46, 0.31, 0.1, 0.01, 0.01, 0],
    },
  },
  {
    flag: fdFlagMexican,
    name: 'Mexican Spanish',
    lang: 'es-MX',
    phrase: 'buenos días',
    sample: {
      clip: fdBuenosDiasMexico,
      wave: [0, 0, 0, 0, 0, 0, 0, 0.11, 0.16, 1, 0.85, 0.72, 0.73, 0.66, 0.17, 0.07, 0.46, 0.39, 0.28, 0.47, 0.39, 0.22, 0.05, 0.01, 0.01, 0.01, 0, 0],
    },
  },
  {
    flag: fdFlagFrench,
    name: 'French',
    lang: 'fr',
    phrase: 'bonjour',
    sample: {
      clip: fdBonjour,
      wave: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0.16, 0.3, 1, 1, 0.67, 0.37, 0.33, 0.61, 0.5, 0.31, 0.26, 0.07, 0.02, 0, 0, 0, 0, 0],
    },
  },
  {
    flag: fdFlagGerman,
    name: 'German',
    lang: 'de',
    phrase: 'guten Morgen',
    sample: {
      clip: fdGutenMorgen,
      wave: [0, 0, 0, 0.14, 0.73, 0.72, 0.29, 0.04, 0.07, 0.63, 0.63, 0.62, 0.65, 0.87, 0.81, 0.94, 1, 0.98, 0.84, 0.61, 0.31, 0.51, 0.54, 0.58, 0.59, 0.57, 0.51, 0.42],
    },
  },
  {
    flag: fdFlagItalian,
    name: 'Italian',
    lang: 'it',
    phrase: 'buongiorno',
    sample: {
      clip: fdBuongiorno,
      wave: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0.03, 0.15, 0.97, 1, 0.43, 0.38, 0.96, 0.95, 0.51, 0.32, 0.32, 0.45, 0.35, 0.27, 0.04, 0.01, 0, 0, 0],
    },
  },
  {
    flag: fdFlagRussian,
    name: 'Russian',
    lang: 'ru',
    phrase: 'доброе утро',
    sample: {
      clip: fdDobroyeUtro,
      wave: [0, 0, 0.17, 0.2, 0.97, 1, 0.91, 0.15, 0.47, 0.61, 0.66, 0.55, 0.46, 0.45, 0.41, 0.37, 0.07, 0.04, 0.53, 0.6, 0.53, 0.54, 0.37, 0.16, 0.04, 0, 0, 0],
    },
  },
  {
    flag: fdFlagJapanese,
    name: 'Japanese',
    lang: 'ja',
    phrase: 'おはよう',
    sample: {
      clip: fdOhayou,
      wave: [0, 0.27, 0.46, 0.58, 0.63, 0.19, 0.31, 0.88, 1, 0.8, 0.49, 0.37, 0.39, 0.68, 0.68, 0.69, 0.6, 0.55, 0.5, 0.52, 0.47, 0.05, 0.01, 0, 0, 0, 0, 0],
    },
  },
  {
    flag: fdFlagKorean,
    name: 'Korean',
    lang: 'ko',
    phrase: '좋은 아침',
    sample: {
      clip: fdJoeunAchim,
      wave: [0, 0, 0.03, 0.05, 0.73, 0.96, 1, 0.92, 0.81, 0.68, 0.82, 0.61, 0.22, 0.03, 0.02, 0.02, 0.03, 0.1, 0.54, 0.53, 0.24, 0.18, 0.14, 0.05, 0, 0, 0, 0],
    },
  },
  {
    flag: fdFlagChinese,
    name: 'Simplified Chinese',
    lang: 'zh-Hans',
    phrase: '早上好',
    sample: {
      clip: fdZaoshangHao,
      wave: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0.02, 1, 0.78, 0.26, 0.28, 0.61, 0.42, 0.06, 0.85, 0.97, 0.64, 0.38, 0.01, 0, 0, 0],
    },
  },
  { flag: fdFlagTurkish, name: 'Turkish', lang: 'tr', phrase: 'günaydın' },
];

interface IconPack {
  name: string;
  /** Three example cards, shown when the pack is picked. */
  cards: { icon: string; front: string; back: string }[];
  /** Joins the three card icons on the pack's button. */
  extraIcon: string;
}

const freeIconPacks: IconPack[] = [
  {
    name: 'Game Icons',
    cards: [
      { icon: fdIconKey, front: 'a chave', back: 'the key' },
      { icon: fdIconBook, front: 'o livro', back: 'the book' },
      { icon: fdIconCat, front: 'o gato', back: 'the cat' },
    ],
    extraIcon: fdIconCrown,
  },
  {
    name: 'RPG Icons',
    cards: [
      { icon: fdRpgBackpack, front: 'a mochila', back: 'the backpack' },
      { icon: fdRpgLetter, front: 'a carta', back: 'the letter' },
      { icon: fdRpgCoins, front: 'as moedas', back: 'the coins' },
    ],
    extraIcon: fdGoldSword,
  },
];

const goldIconPacks: IconPack[] = [
  {
    name: 'Emojis',
    cards: [
      { icon: fdEmojiHeart, front: 'o coração', back: 'the heart' },
      { icon: fdEmojiFire, front: 'o fogo', back: 'the fire' },
      { icon: fdEmojiSkull, front: 'a caveira', back: 'the skull' },
    ],
    extraIcon: fdEmojiSunglasses,
  },
  {
    name: 'Farming',
    cards: [
      { icon: fdFarmingCarrot, front: 'a cenoura', back: 'the carrot' },
      { icon: fdFarmingApple, front: 'a maçã', back: 'the apple' },
      { icon: fdFarmingCorn, front: 'o milho', back: 'the corn' },
    ],
    extraIcon: fdFarmingWatermelon,
  },
  {
    name: 'Planets',
    cards: [
      { icon: fdPlanetJupiter, front: 'Júpiter', back: 'Jupiter' },
      { icon: fdPlanetEarth, front: 'a Terra', back: 'Earth' },
      { icon: fdPlanetMars, front: 'Marte', back: 'Mars' },
    ],
    extraIcon: fdPlanetSaturn,
  },
  {
    name: 'Retro',
    cards: [
      { icon: fdRetroPhone, front: 'o telemóvel', back: 'the phone' },
      { icon: fdRetroLaptop, front: 'o portátil', back: 'the laptop' },
      { icon: fdRetroCamera, front: 'a câmara', back: 'the camera' },
    ],
    extraIcon: fdRetroMac,
  },
  {
    name: 'Flags',
    cards: [
      { icon: fdFlagJapanCircle, front: 'o Japão', back: 'Japan' },
      { icon: fdFlagBrazilHeart, front: 'o Brasil', back: 'Brazil' },
      { icon: fdFlagFranceRectangle, front: 'a França', back: 'France' },
    ],
    extraIcon: fdFlagKoreaSquare,
  },
];

const noteTools: SpriteItem[] = [
  { icons: [fdStudyWrite], name: 'Write it down', text: 'Headings, lists, checklists, and links.' },
  { icons: [fdToolLink], name: 'Link it to a deck', text: 'Open it straight from the deck.' },
  { icons: [fdToolShare], name: 'Share it between decks', text: 'Edit it once and every linked deck has it.' },
];

const habitTools: SpriteItem[] = [
  { icons: [fdToolGoal], name: 'Weekly goal', text: 'Choose how many days a week to study.' },
  { icons: [fdGoldBoots], name: 'Daily pace', text: 'From a casual 10 minutes to an intense 40.' },
  { icons: [fdStudyPaste], name: 'Upcoming reviews', text: 'See what is due over the next 30 days.' },
  { icons: [fdToolTune], name: 'Tuned to you', text: 'Fit the schedule to your own review history.' },
];

const WEEKLY_GOAL = 5;

/** Example weeks against a goal of five days, Monday first. The last one is still in progress. */
const exampleWeeks = [
  { name: '3 weeks ago', days: [1, 0, 0, 1, 0, 0, 0] },
  { name: '2 weeks ago', days: [1, 0, 1, 0, 1, 0, 0] },
  { name: 'Last week', days: [1, 1, 1, 0, 1, 1, 0] },
  { name: 'This week', days: [1, 1, 0, 1, 1, 0, 0] },
];

const fighters = [
  { src: fdFighterSteve, name: 'Steve', level: 1, perk: '+15% XP' },
  { src: fdFighterAryll, name: 'Aryll', level: 3, perk: '+30% health' },
  { src: fdFighterBoyWizard, name: 'Boy Wizard', level: 6, perk: '+35% damage, −15% health' },
  { src: fdFighterPrincess, name: 'Princess', level: 10, perk: '+20% XP and damage' },
  { src: fdFighterMalandro, name: 'Malandro', level: 15, perk: 'Random each run, up to ±30%' },
  { src: fdFighterCowboy, name: 'Cowboy', level: 20, perk: '+35% XP' },
  { src: fdFighterKing, name: 'King', level: 26, perk: '+15% XP, damage, and health' },
  { src: fdFighterOldWizard, name: 'Old Wizard', level: 32, perk: '+15% damage, 2× shiny chance' },
  { src: fdFighterAkalite, name: 'Akalite', level: 40, perk: '4× shiny chance' },
];

function Overview() {
  return (
    <SimpleGrid component="ul" cols={{ base: 1, sm: 2 }} spacing={48} verticalSpacing={32} m={0} p={0} style={{ listStyle: 'none', alignItems: 'start' }}>
      {overview.map((item) => (
        <Flex component="li" key={item.name} gap={18} align="center">
          <img src={item.icon} alt="" width={48} height={48} style={{ flex: 'none', imageRendering: 'pixelated' }} />
          <div>
            <Text className="mono-title" size="lg" lh={1.3} mb={6}>
              {item.name}
            </Text>
            <Text size="sm" c="dimmed" lh={1.7}>
              {item.text}
            </Text>
          </div>
        </Flex>
      ))}
    </SimpleGrid>
  );
}

function LandmarkRow({ name, first = false, children }: { name: string; first?: boolean; children: ReactNode }) {
  return (
    <Group gap={0} wrap="nowrap" py={12} style={{ borderTop: first ? undefined : '1px solid var(--line)' }}>
      <Text component="dt" className="mono-title" lh={1.3} w={{ base: 104, md: 150 }} style={{ flex: 'none' }}>
        {name}
      </Text>
      <Group component="dd" gap={14} wrap="nowrap" m={0}>
        {children}
      </Group>
    </Group>
  );
}

function Route() {
  const [selected, setSelected] = useState(0);
  const dungeon = dungeons[selected];

  return (
    <Box>
      <Title order={3} fz={20} mb={6}>
        Choose your route
      </Title>
      <Text size="sm" c="dimmed" maw={680} lh={1.7} mb="md">
        Every dungeon is a place to explore. Each room you clear opens new paths, and you decide which
        one to follow.
      </Text>
      <div className="route-layout">
        <div className="dungeon-tabs" role="group" aria-label="Choose a dungeon">
          {dungeons.map((option, index) => (
            <button
              key={option.name}
              type="button"
              className="site-button shot-tab dungeon-tab"
              aria-pressed={index === selected}
              onClick={() => setSelected(index)}
            >
              <img src={option.icon} alt="" width={24} height={24} />
              {option.name}
            </button>
          ))}
        </div>
        <Box className="route-map" style={{ overflow: 'hidden', border: '1px solid var(--line)', background: 'var(--surface)' }}>
          {dungeon.map ? (
            <ZoomableProjectImage src={dungeon.map} alt={`Map of ${dungeon.name}, with three paths to choose from`} fallbackSrc="https://placehold.co/600x610/181c26/3e7cb1?text=Project" />
          ) : (
            <div className="map-soon">
              <img src={dungeon.icon} alt="" width={96} height={96} />
              <Text className="mono-title">Map coming soon</Text>
            </div>
          )}
          <CardCaption icon={dungeon.icon} label={dungeon.name}>
            {dungeon.text} {dungeon.map ? 'The dotted lines are the paths open to you.' : 'Its landmarks are still being drawn.'}
          </CardCaption>
        </Box>
        <Stack component="dl" gap={0} m={0}>
          {dungeon.places.map((place, index) => (
            <LandmarkRow key={index} name={place.name} first={index === 0}>
              {place.enemies.map(({ name, src }) => (
                <img key={name} className="landmark-enemy" src={src} alt={name} title={name} />
              ))}
            </LandmarkRow>
          ))}
          <LandmarkRow name={dungeon.bossPlace}>
            <img className="landmark-boss" src={dungeon.boss.src} alt="" />
            <span className="fighter-level">Boss: {dungeon.boss.name}</span>
          </LandmarkRow>
        </Stack>
      </div>
    </Box>
  );
}

function FighterProgression() {
  return (
    <Box>
      <Title order={3} fz={20} mb={6}>
        Level up, unlock a fighter
      </Title>
      <Text size="sm" c="dimmed" maw={680} lh={1.7} mb="md">
        A fighter is the character you play as. Each one has a perk, such as extra damage or health, and
        you unlock them with experience points (XP).
      </Text>
      <ol className="step-path">
        {levelPath.map((step, index) => (
          <li key={step}>
            {step}
            {index < levelPath.length - 1 && <IconArrowRight size={16} aria-hidden />}
          </li>
        ))}
      </ol>
      <SimpleGrid component="ul" cols={3} spacing={{ base: 'xs', md: 'lg' }} m={0} p={0} style={{ listStyle: 'none' }}>
        {fighters.map((fighter) => (
          <Flex
            component="li"
            key={fighter.level}
            direction={{ base: 'column', md: 'row' }}
            style={{ overflow: 'hidden', border: '1px solid var(--line)', background: 'var(--surface)' }}
          >
            <Box w={{ base: '100%', md: 176 }} style={{ flex: '0 0 auto' }}>
              <img
                src={fighter.src}
                alt=""
                width={720}
                height={540}
                loading="lazy"
                style={{ display: 'block', width: '100%', height: 'auto' }}
              />
            </Box>
            <Box p={{ base: 8, md: 'md' }} style={{ alignSelf: 'center', width: '100%' }}>
              <span className="fighter-level">Level {fighter.level}</span>
              <Text className="mono-title" fz={{ base: 'sm', md: 'md' }} lh={1.3}>
                {fighter.name}
              </Text>
              <Text fz={{ base: 'xs', md: 'sm' }} c="dimmed" lh={1.4} mt={4}>
                {fighter.perk}
              </Text>
            </Box>
          </Flex>
        ))}
      </SimpleGrid>
    </Box>
  );
}

function NumberedPart({ number, title, children }: { number: number; title: string; children: ReactNode }) {
  return (
    <Box mb="lg">
      <Title order={4} className="mono-title" size="h5" mb={6}>
        <Text span inherit c="var(--highlight)" mr={12}>
          {number}
        </Text>
        {title}
      </Title>
      <Text size="sm" c="dimmed" maw={680} lh={1.7}>
        {children}
      </Text>
    </Box>
  );
}

function Bestiary() {
  return (
    <Box>
      <Title order={3} fz={20} mb={6}>
        Fill the bestiary
      </Title>
      <Text size="sm" c="dimmed" maw={680} lh={1.7} mb={28}>
        The bestiary keeps a page for every enemy. The long-term goal is to complete all 28.
      </Text>
      <NumberedPart number={1} title="Complete one enemy">
        Take the Warden, from a gray outline to a finished page.
      </NumberedPart>
      <ol className="bestiary-story">
        {bestiaryStory.map((step) => (
          <li key={step.title}>
            <img src={step.src} alt="" loading="lazy" style={step.smooth ? { imageRendering: 'auto' } : undefined} />
            <div>
              <Text className="mono-title" lh={1.3} mb={4}>
                {step.title}
              </Text>
              <Text size="sm" c="dimmed" lh={1.6}>
                {step.text}
              </Text>
            </div>
          </li>
        ))}
      </ol>
      <Box mt={40}>
        <NumberedPart number={2} title="Complete all enemies across all dungeons">
          Each of the four dungeons has six enemies and a boss, and every one of them has a shiny.
        </NumberedPart>
      </Box>
      <ol className="sprite-columns dungeon-steps">
        {dungeons.map((dungeon) => (
          <li key={dungeon.name}>
            <Group gap={10} wrap="nowrap" className="dungeon-pair">
              <img className="sprite-pair" src={dungeon.enemy.src} alt={dungeon.enemy.name} loading="lazy" />
              <img className="sprite-pair" src={dungeon.shiny} alt={`Shiny ${dungeon.enemy.name}`} loading="lazy" />
            </Group>
            <div>
              <Text className="mono-title" lh={1.3} mb={4}>
                {dungeon.name}
              </Text>
              <Text size="sm" c="dimmed" lh={1.6}>
                {dungeon.text}
              </Text>
            </div>
          </li>
        ))}
      </ol>
    </Box>
  );
}

function GoldList({ items }: { items: SpriteItem[] }) {
  return (
    <ul className="gold-list">
      {items.map((item) => (
        <li key={item.name}>
          <span className="gold-list-icons">
            {item.icons.map((icon) => (
              <img key={icon} src={icon} alt="" loading="lazy" />
            ))}
          </span>
          <Box style={{ flex: 1, minWidth: 0 }}>
            <Text className="mono-title" lh={1.3} mb={2}>
              {item.name}
            </Text>
            <Text size="sm" c="dimmed" lh={1.5}>
              {item.text}
            </Text>
          </Box>
          {item.label && <span className="fighter-level">{item.label}</span>}
        </li>
      ))}
    </ul>
  );
}

function Gold() {
  return (
    <Box>
      <Title order={3} fz={20} mb={6}>
        Earn gold, spend it
      </Title>
      <Text size="sm" c="dimmed" maw={680} lh={1.7} mb={28}>
        Runs pay XP but never gold, so grading a card honestly costs you nothing. Gold comes from goals
        instead.
      </Text>
      <div className="gold-lists">
        <div>
          <NumberedPart number={1} title="Earn it">
            Three quests reset every day, and achievements pay out once.
          </NumberedPart>
          <GoldList items={goldEarned} />
        </div>
        <div>
          <NumberedPart number={2} title="Spend it">
            Save up for something big, or pick a smaller treat along the way.
          </NumberedPart>
          <GoldList items={goldSpent} />
        </div>
      </div>
    </Box>
  );
}

/** A group of modes in its own color: green and blue match the health bars. */
function ModeName({ color, children }: { color: string; children: ReactNode }) {
  return (
    <Text span inherit c={color}>
      {children}
    </Text>
  );
}

function StudyPart({ title, intro, children }: { title: string; intro: ReactNode; children: ReactNode }) {
  return (
    <Box>
      <Title order={3} fz={20} mb={6}>
        {title}
      </Title>
      <Text size="sm" c="dimmed" maw={680} lh={1.7} mb={28}>
        {intro}
      </Text>
      {children}
    </Box>
  );
}

function IconRows({ items }: { items: SpriteItem[] }) {
  return (
    <Stack component="ul" gap={22} m={0} p={0} style={{ listStyle: 'none' }}>
      {items.map((item) => (
        <Group component="li" key={item.name} gap={18} wrap="nowrap">
          <img className="gold-icon" src={item.icons[0]} alt="" loading="lazy" style={{ flex: 'none' }} />
          <Box>
            <Text className="mono-title" lh={1.3} mb={2}>
              {item.name}
            </Text>
            <Text size="sm" c="dimmed" lh={1.5}>
              {item.text}
            </Text>
          </Box>
        </Group>
      ))}
    </Stack>
  );
}

function ListToCard() {
  return (
    <div className="list-to-card" role="img" aria-label="A pasted list of words becomes flashcards, such as obrigado on the front and thank you on the back.">
      <div className="pasted-list">
        {pastedList.map((line) => (
          <div key={line}>{line}</div>
        ))}
      </div>
      <IconArrowRight size={22} color="var(--highlight)" style={{ flex: 'none' }} />
      <div className="flashcard">
        <span>obrigado</span>
        <span>thank you</span>
      </div>
    </div>
  );
}

const HOP_CARD = { wide: { width: 34, height: 44 }, tall: { width: 22, height: 28 } };

/** One card hopping forward in time. The last review is still open: right goes further, wrong goes back. */
function CardHops({ direction }: { direction: 'wide' | 'tall' }) {
  const wide = direction === 'wide';
  const { width, height } = HOP_CARD[direction];
  const stops = hops.reduce((all, hop) => [...all, all[all.length - 1] + hop[direction].along], [wide ? 40 : 18]);
  const end = stops[stops.length - 1];
  // Points are (distance along the timeline, height above it), so both layouts share the same drawing.
  const base = wide ? 236 : 54;
  const at = (along: number, above: number) => (wide ? `${along} ${base - above}` : `${base + above} ${along}`);
  const edge = (wide ? height : width) / 2 + 4;
  const gap = wide ? 5 : 3;
  const missDip = wide ? 70 : 40;

  return (
    <svg
      viewBox={wide ? `0 0 ${end + 40} 326` : `0 0 244 ${end + 18}`}
      className={wide ? 'card-hops' : 'card-hops card-hops-tall'}
      role="img"
      aria-label="A card answered correctly comes back after 2 days, then 11 days, then 6 weeks, then 5 months. A miss sends it back to the start."
    >
      <defs>
        {['hop', 'miss'].map((kind) => (
          <marker key={kind} id={`${kind}-${direction}`} viewBox="0 0 10 10" refX={8} refY={5} markerWidth={9} markerHeight={9} markerUnits="userSpaceOnUse" orient="auto">
            <path d="M0 0L10 5L0 10z" className={`${kind}-head`} />
          </marker>
        ))}
      </defs>
      {hops.map((hop, i) => {
        const { along, rise } = hop[direction];
        const from = stops[i] + gap;
        const to = stops[i + 1] - gap;
        const pull = edge + ((rise - edge) * 4) / 3;
        const middle = (from + to) / 2;
        return (
          <g key={hop.wait}>
            <path
              className="hop"
              d={`M${at(from, edge)} C${at(from + along * 0.12, pull)} ${at(to - along * 0.12, pull)} ${at(to, edge)}`}
              markerEnd={`url(#hop-${direction})`}
            />
            <text
              className="hop-wait"
              x={wide ? middle : base + rise + 8}
              y={wide ? base - rise - 12 : middle}
              textAnchor={wide ? 'middle' : 'start'}
              dominantBaseline={wide ? undefined : 'middle'}
            >
              {hop.wait}
            </text>
          </g>
        );
      })}
      <path
        className="miss"
        d={`M${at(end, -edge)} C${at(end - 60, -edge - missDip)} ${at(stops[0] + 60, -edge - missDip)} ${at(stops[0], -edge)}`}
        markerEnd={`url(#miss-${direction})`}
      />
      {stops.map((stop, i) => {
        const open = i === stops.length - 1;
        const [x, y] = wide ? [stop, base] : [base, stop];
        return (
          <g key={stop} transform={`translate(${x} ${y})`} className={open ? 'hop-card hop-card-open' : 'hop-card'}>
            <rect x={-width / 2} y={-height / 2} width={width} height={height} rx={4} />
            {open ? (
              <text textAnchor="middle" dominantBaseline="central">
                ?
              </text>
            ) : (
              <path d="M-7 0L-2 6L8 -6" transform={wide ? undefined : 'scale(0.65)'} />
            )}
          </g>
        );
      })}
    </svg>
  );
}

const PATH_ROW = 68;
const PATH_NODE = 48;

function CoursePath() {
  const points = coursePath.map((topic, i) => ({ x: topic.x + PATH_NODE / 2, y: i * PATH_ROW + PATH_NODE / 2 }));
  const line = points
    .map((p, i) => {
      if (i === 0) return `M${p.x} ${p.y}`;
      const middle = p.y - PATH_ROW / 2;
      return `C${points[i - 1].x} ${middle} ${p.x} ${middle} ${p.x} ${p.y}`;
    })
    .join(' ');

  return (
    <Box pos="relative" w="fit-content" mx="auto">
      <svg className="course-line" width={120} height={PATH_ROW * coursePath.length} aria-hidden>
        <path d={line} />
      </svg>
      <ol className="course-path">
        {coursePath.map(({ Icon, name, x }) => (
          <li key={name} style={{ height: PATH_ROW, paddingLeft: x }}>
            <span className="course-node" style={{ width: PATH_NODE, height: PATH_NODE }}>
              <Icon size={22} aria-hidden />
            </span>
            {name}
          </li>
        ))}
      </ol>
    </Box>
  );
}

function Voices() {
  const audio = useRef<HTMLAudioElement>(null);
  const [voice, setVoice] = useState(voices[0]);
  const [playing, setPlaying] = useState<string | null>(null);

  const play = ({ sample }: Voice) => {
    const player = audio.current;
    if (!player) return;
    player.pause();
    setPlaying(sample?.clip ?? null);
    if (!sample) return;
    const { clip } = sample;
    player.src = clip;
    // Rejects when the clip cannot load, or when another press replaces it.
    player.play().catch(() => setPlaying((current) => (current === clip ? null : current)));
  };

  const { sample } = voice;

  return (
    <div className="voices">
      <audio ref={audio} preload="none" onEnded={() => setPlaying(null)} />
      <div className={sample && playing === sample.clip ? 'voice voice-playing' : 'voice'}>
        <button
          type="button"
          className="voice-play"
          aria-label={`Play \u201c${voice.phrase}\u201d in ${voice.name}`}
          disabled={!sample}
          onClick={() => play(voice)}
        >
          <IconPlayerPlayFilled size={24} aria-hidden />
        </button>
        <div className="voice-text" aria-live="polite">
          <span className="voice-phrase" lang={voice.lang}>
            {voice.phrase}
          </span>
          <span className="voice-name">{voice.name}</span>
        </div>
        <div className="voice-wave">
          {sample ? (
            sample.wave.map((level, i) => <span key={i} style={{ height: `${Math.max(level * 100, 6)}%` }} />)
          ) : (
            <p className="fighter-level">Coming soon</p>
          )}
        </div>
      </div>
      <div className="voice-flags" role="group" aria-label="Choose a language">
        {voices.map((option) => (
          <button
            key={option.name}
            type="button"
            className={option.sample ? undefined : 'voice-soon'}
            aria-label={option.sample ? option.name : `${option.name}, coming soon`}
            aria-pressed={option === voice}
            title={option.name}
            onClick={() => {
              setVoice(option);
              play(option);
            }}
          >
            <img src={option.flag} alt="" width={54} height={45} loading="lazy" />
          </button>
        ))}
      </div>
    </div>
  );
}

function IconPacks() {
  const [picked, setPicked] = useState(freeIconPacks[0]);

  const packButtons = (title: string, packs: IconPack[]) => (
    <div role="group" aria-label={title}>
      <Text className="mono-title" lh={1.3} mb={12}>
        {title}
      </Text>
      <div className="icon-packs">
        {packs.map((pack) => (
          <button key={pack.name} type="button" aria-pressed={pack === picked} onClick={() => setPicked(pack)}>
            <span className="icon-pack">
              {[...pack.cards.map((card) => card.icon), pack.extraIcon].map((icon) => (
                <img key={icon} src={icon} alt="" loading="lazy" />
              ))}
            </span>
            {pack.name}
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <div className="study-split picture-split">
      <ul className="picture-cards" aria-live="polite" aria-label={`Example cards with ${picked.name}`}>
        {picked.cards.map((card) => (
          <li key={card.front}>
            <img src={card.icon} alt="" width={48} height={48} />
            <span lang="pt">{card.front}</span>
            <span>{card.back}</span>
          </li>
        ))}
      </ul>
      <div className="icon-sets">
        {packButtons('Free icon packs', freeIconPacks)}
        {packButtons('More packs to unlock with gold', goldIconPacks)}
      </div>
    </div>
  );
}

function ExampleNote() {
  return (
    <div className="example-note" role="img" aria-label="An example note about ser and estar, linked to the deck Everyday Portuguese.">
      <Text className="mono-title" mb={10}>
        Ser or estar?
      </Text>
      <Text size="sm" lh={1.8}>
        <ModeName color="var(--highlight)">ser</ModeName> for what something is
        <br />
        <ModeName color="var(--highlight)">estar</ModeName> for how it is right now
      </Text>
      <Group gap={8} mt={18} wrap="nowrap" className="example-note-link">
        <img src={fdToolLink} alt="" width={16} height={16} />
        Everyday Portuguese
      </Group>
    </div>
  );
}

function ExampleWeeks() {
  return (
    <div
      className="example-weeks"
      role="img"
      aria-label="Four example weeks with a goal of five study days: 2, 3, 5, and 4 so far this week."
    >
      <span />
      {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, i) => (
        <span key={i} className="example-weekday">
          {day}
        </span>
      ))}
      <span />
      {exampleWeeks.map((week) => {
        const studied = week.days.filter(Boolean).length;
        return (
          <Fragment key={week.name}>
            <span>{week.name}</span>
            {week.days.map((day, i) => (
              <span key={i} className={day ? 'example-day example-day-studied' : 'example-day'}>
                {day ? <IconCheck size={16} stroke={3} /> : null}
              </span>
            ))}
            <span className={studied >= WEEKLY_GOAL ? 'example-total example-total-reached' : 'example-total'}>
              {studied} of {WEEKLY_GOAL}
            </span>
          </Fragment>
        );
      })}
    </div>
  );
}

function CardCaption({ icon, label, children }: { icon?: string; label: string; children: ReactNode }) {
  return (
    <Stack gap={6} p="md">
      <Group gap={10} wrap="nowrap">
        {icon && <img src={icon} alt="" width={32} height={32} style={{ flex: 'none', imageRendering: 'pixelated' }} />}
        <Text className="mono-title" lh={1.3}>{label}</Text>
      </Group>
      <Text size="sm" c="dimmed" lh={1.6}>
        {children}
      </Text>
    </Stack>
  );
}

function ShotCard({ shot }: { shot: Shot }) {
  return (
    <Box h="100%" style={{ overflow: 'hidden', border: '1px solid var(--line)', background: 'var(--surface)' }}>
      <ZoomableProjectImage src={shot.src} alt={shot.label} fallbackSrc="https://placehold.co/600x726/181c26/3e7cb1?text=Project" />
      <CardCaption icon={shot.icon} label={shot.label}>{shot.note}</CardCaption>
    </Box>
  );
}

function ShotRow({ shots }: { shots: Shot[] }) {
  const row = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);

  const show = (index: number) => {
    const card = row.current?.children[index] as HTMLElement | undefined;
    if (card) row.current?.scrollTo({ left: card.offsetLeft - row.current.offsetLeft });
  };

  // The scroll position decides the active tab, so tapping and swiping stay in step.
  const onScroll = () => {
    const el = row.current;
    if (el) setActive(Math.round((el.scrollLeft / el.scrollWidth) * shots.length));
  };

  return (
    <>
      <div className="shot-tabs" role="group" aria-label="Choose a screenshot">
        {shots.map((shot, index) => (
          <button
            key={shot.label}
            type="button"
            className="site-button shot-tab"
            aria-pressed={index === active}
            onClick={() => show(index)}
          >
            {shot.label}
          </button>
        ))}
      </div>
      <ul className="shot-row" ref={row} onScroll={onScroll}>
        {shots.map((shot) => (
          <li key={shot.label}>
            <ShotCard shot={shot} />
          </li>
        ))}
      </ul>
    </>
  );
}

function BattleGroup({ title, barColor, note, children }: { title: string; barColor: string; note: string; children: ReactNode }) {
  return (
    <Box>
      <Group gap="sm" mb={6}>
        <Box aria-hidden style={{ width: 44, height: 6, background: barColor }} />
        <Title order={3} fz={20}>
          {title}
        </Title>
      </Group>
      <Text size="sm" c="dimmed" maw={680} lh={1.7} mb="md">
        {note}
      </Text>
      {children}
    </Box>
  );
}

function ComingSoonArt({ children }: { children: ReactNode }) {
  return (
    <div className="arcade-art">
      {children}
      <p className="fighter-level">Coming soon</p>
    </div>
  );
}

function ArcadeRow() {
  return (
    <ul className="arcade-row">
      <li>
        <ComingSoonArt>
          <img src={fdAncientDragon} alt="" loading="lazy" />
        </ComingSoonArt>
        <CardCaption icon={fdModeBossBattle} label="Boss Battle">
          Rapid rounds against a boss.
        </CardCaption>
      </li>
      {[1, 2, 3].map((slot) => (
        <li key={slot}>
          <ComingSoonArt>
            <span className="arcade-unknown" aria-hidden>
              ?
            </span>
          </ComingSoonArt>
          <Text className="mono-title" lh={1.3} p="md">
            New mode
          </Text>
        </li>
      ))}
    </ul>
  );
}

function Section({ title, intro, icon, children }: { title: string; intro: string; icon?: string; children: ReactNode }) {
  return (
    <Box component="section" style={{ borderTop: '1px solid var(--line)' }} pt={56} mb={64}>
      <Stack gap={12} mb={36}>
        <div className="section-heading" style={{ marginBottom: 0 }}>
          <Group gap={14} wrap="nowrap">
            {icon && <img src={icon} alt="" width={32} height={32} style={{ flex: 'none', imageRendering: 'pixelated' }} />}
            <Title order={2}>{title}</Title>
          </Group>
        </div>
        <Text c="dimmed" maw={720} lh={1.7}>
          {intro}
        </Text>
      </Stack>
      {children}
    </Box>
  );
}

function TechLine() {
  return (
    <Group component="ul" className="tech-list" gap="4px 16px" style={{ fontSize: 14 }}>
      {techStack.map((tech) => (
        <li key={tech}>{tech}</li>
      ))}
    </Group>
  );
}

export function FlashcardDungeon() {
  return (
    <Container size="lg" py={60}>
      <SimpleGrid cols={{ base: 1, md: 2 }} spacing={36} mb={40} style={{ alignItems: 'stretch' }}>
        <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <Stack gap="md">
              <div className="project-tech-line-desktop"><TechLine /></div>

              <Title order={1} className="page-title">
                Flashcard Dungeon
              </Title>

              <div className="project-tech-line-mobile"><TechLine /></div>

              <Box
                className="fd-hero-image-mobile"
                style={{
                  overflow: 'hidden',
                  border: '1px solid var(--line)',
                  background: 'var(--surface)',
                }}
              >
                <ZoomableProjectImage src={fdBattleHero} clipSrc={fdBattleHeroClip} clipPauseSkips={heroAnswers} alt="Flashcard Dungeon multiple choice battle" fallbackSrc="https://placehold.co/1200x780/181c26/3e7cb1?text=Flashcard+Dungeon" />
              </Box>

              <Text size="lg" c="dimmed" maw={720} lh={1.75} style={{ textWrap: 'pretty' }}>
                Anki meets Duolingo: a gamified study app for languages and any other subject, powered by
                spaced repetition. I built it to learn Portuguese, and now hold a B1 certificate.
              </Text>

              <Group gap="sm" wrap="wrap">
                <Button
                  component="a"
                  href="https://flashcarddungeon.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="filled"
                  leftSection={<IconExternalLink size={16} />}
                >
                  Visit Live Site
                </Button>
              </Group>
            </Stack>
          </div>
        </div>

        <Box
          className="fd-hero-image-desktop"
          style={{
            overflow: 'hidden',
            border: '1px solid var(--line)',
            background: 'var(--surface)',
          }}
        >
          <ZoomableProjectImage src={fdBattleHero} clipSrc={fdBattleHeroClip} clipPauseSkips={heroAnswers} alt="Flashcard Dungeon multiple choice battle" fallbackSrc="https://placehold.co/1200x780/181c26/3e7cb1?text=Flashcard+Dungeon" />
        </Box>
      </SimpleGrid>

      <Section
        title="What is Flashcard Dungeon?"
        intro="A flashcard app you play as a dungeon crawler. It uses FSRS, a scheduler you may know from Anki, to bring each card back just before you forget it. The game makes you want to show up."
      >
        <Overview />
      </Section>

      <Section
        icon={fdOverviewPlay}
        title="Every card is a fight"
        intro="Modes come in three groups, and the color of your health bar tells you which one you are in. Lose all your health and the run ends."
      >
        <Stack gap={64}>
          <BattleGroup
            title="Review: green health bar"
            barColor="#2f9e5b"
            note="These modes make you recall the answer yourself, so they count. Answering a card that is due sets when you see it next."
          >
            <ShotRow shots={reviewBattles} />
          </BattleGroup>
          <BattleGroup
            title="Practice: blue health bar"
            barColor="#2f6fc4"
            note="Picking, matching, and rebuilding are easier than recalling, so these modes never change the schedule. The enemies and XP are the same, and you can play as much as you like."
          >
            <ShotRow shots={practiceBattles} />
          </BattleGroup>
          <BattleGroup
            title="Arcade: gold health bar"
            barColor="var(--highlight)"
            note="Quick games with your own cards, just for fun. Nothing here touches your schedule."
          >
            <ArcadeRow />
          </BattleGroup>
        </Stack>
      </Section>

      <Section
        icon={fdOverviewCollect}
        title="A reason to come back"
        intro="Every run gets you closer to something: a new enemy, a new fighter, or enough gold for a new dungeon."
      >
        <Stack gap={64}>
          <Route />
          <Bestiary />
          <FighterProgression />
          <Gold />
        </Stack>
      </Section>

      <Section
        icon={fdOverviewStudy}
        title="Less time on what you know"
        intro="Bring anything you want to learn, and spend your time on the cards you are about to forget."
      >
        <Stack gap={64}>
          <StudyPart title="Start with your own cards" intro="A list you already have is enough to start playing.">
            <div className="study-split">
              <IconRows items={cardSources} />
              <ListToCard />
            </div>
          </StudyPart>
          <StudyPart
            title="See each card less and less"
            intro={
              <>
                In <ModeName color="#46b974">Review</ModeName> modes, every right answer makes the wait longer.{' '}
                <ModeName color="#6ba3ee">Practice</ModeName> and <ModeName color="var(--highlight)">Arcade</ModeName>{' '}
                modes are easier, lighter play. Spotting an answer takes less recall than coming up with it, so they
                never change the schedule.
              </>
            }
          >
            <Box visibleFrom="sm">
              <CardHops direction="wide" />
            </Box>
            <Box hiddenFrom="sm">
              <CardHops direction="tall" />
            </Box>
            <Text size="sm" c="dimmed" ta="center" mt={12}>
              <Text span inherit c="#e0736b">
                Miss it
              </Text>{' '}
              and it is back in 10 minutes, then the waits build up again.
            </Text>
            <Text size="sm" c="dimmed" ta="center" mt={6}>
              <ModeName color="#46b974">All caught up?</ModeName> You can keep playing Review modes. The schedule
              won&rsquo;t change until the next card is due.
            </Text>
          </StudyPart>
          <StudyPart title="Or follow a course" intro="Planned courses are a path of small topics. Each has its own cards, with audio, images, and symbols where they help. Win the review to open the next section.">
            <div className="study-split">
              <IconRows items={plannedCourses} />
              <CoursePath />
            </div>
          </StudyPart>
        </Stack>
      </Section>

      <Section
        icon={fdOverviewTools}
        title="More than the cards"
        intro="Hear your words, keep notes beside them, and see whether the habit is sticking."
      >
        <Stack gap={64}>
          <StudyPart title="Listen as you learn" intro="Free text-to-speech reads your cards aloud. Pick a flag to hear good morning in that language. Native Portuguese recordings and adding your own audio are coming soon.">
            <Voices />
          </StudyPart>
          <StudyPart title="Picture it" intro="Add an icon to a card, deck, or note as a quick visual cue. Pick a pack to see it on a few cards.">
            <IconPacks />
          </StudyPart>
          <StudyPart title="Keep a notebook" intro="Some things need more room than a flashcard.">
            <div className="study-split">
              <IconRows items={noteTools} />
              <ExampleNote />
            </div>
          </StudyPart>
          <StudyPart title="Watch the habit grow" intro="Set a target you can keep, then see how you are doing.">
            <div className="study-split list-right habit-split">
              <ExampleWeeks />
              <IconRows items={habitTools} />
            </div>
          </StudyPart>
        </Stack>
      </Section>

      <Text size="xs" c="dimmed" lh={1.7}>
        Monster sprites adapted from{' '}
        <a className="inline-link" href="https://limezu.itch.io/fantasy-battlers" target="_blank" rel="noopener noreferrer">
          Fantasy Battlers
        </a>{' '}
        by LimeZu,{' '}
        <a className="inline-link" href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">
          CC BY 4.0
        </a>
        . Pixel icons from{' '}
        <a className="inline-link" href="https://butterymilk.itch.io/tiny-wonder-rpg-icons" target="_blank" rel="noopener noreferrer">
          Tiny Wonder RPG Icons
        </a>{' '}
        by Butter Milk. Game Icons by Lorc from{' '}
        <a className="inline-link" href="https://game-icons.net" target="_blank" rel="noopener noreferrer">
          game-icons.net
        </a>
        , recolored,{' '}
        <a className="inline-link" href="https://creativecommons.org/licenses/by/3.0/" target="_blank" rel="noopener noreferrer">
          CC BY 3.0
        </a>
        . Icon pack examples from{' '}
        <a className="inline-link" href="https://kerrielake.itch.io/pixel-emojis" target="_blank" rel="noopener noreferrer">
          Pixel Emojis
        </a>{' '}
        by Kerrie Lake,{' '}
        <a className="inline-link" href="https://kazzresources.itch.io/farming-season-icons" target="_blank" rel="noopener noreferrer">
          Farming Season
        </a>{' '}
        by Kazzter,{' '}
        <a className="inline-link" href="https://icefields.itch.io/solar-system-asset-pack" target="_blank" rel="noopener noreferrer">
          Solar system asset pack
        </a>{' '}
        by Icefields, and{' '}
        <a className="inline-link" href="https://shalamovr.itch.io/goofy-tech-icons" target="_blank" rel="noopener noreferrer">
          Goofy Retro Tech Icons
        </a>{' '}
        by shalamov.r. Flags from{' '}
        <a className="inline-link" href="https://jakaplus.itch.io/pixel-flags" target="_blank" rel="noopener noreferrer">
          Pixel Flags
        </a>{' '}
        by Jaka+.
      </Text>

      <Group justify="center" mt={48}>
        <Button
          component={Link}
          to="/projects"
          variant="outline"
          leftSection={<IconArrowLeft size={16} />}
        >
          Back to Projects
        </Button>
      </Group>
    </Container>
  );
}
