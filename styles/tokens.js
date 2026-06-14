// 🐾 tokens.js — дизайн-токены для furry quest~~
// тёплая пастельная палитра без неона мрррр~~

export const colors = {
  // фоны
  bg: '#FFF8F0',
  bgDark: '#3D2B1F',
  bgCard: '#FAECD8',
  bgOverlay: 'rgba(61,43,31,0.82)',

  // основные
  primary: '#C8956C',       // тёплый ореховый
  primaryDark: '#A06840',
  accent: '#D4A7C7',        // лавандово-розовый
  accentDark: '#A87CA0',

  // игровые
  hp: '#E87C7C',            // красный HP
  hpBg: '#5A2020',
  xp: '#8BC4A0',            // зелёный XP
  xpBg: '#1E4030',
  gold: '#D4A843',          // золото
  goldDark: '#9A7420',

  // текст
  textLight: '#FFF8F0',
  textDark: '#3D2B1F',
  textMuted: '#9A7860',

  // ui
  green: '#8BC4A0',
  greenDark: '#4A8A60',
  red: '#E87C7C',
  border: '#D4B896',
  shadow: 'rgba(61,43,31,0.25)',

  // game entities
  arenaGrass: '#8BC4A0',
  arenaDark: '#5A9A70',
  playerGlow: 'rgba(200,149,108,0.4)',
  monsterGlow: 'rgba(232,124,124,0.4)',
  projArrow: '#C8956C',
  projMagic: '#D4A7C7',
  projSlash: '#FFF8F0',

  // звёздочки
  star: '#D4A843',
  starEmpty: '#9A7860',
}

export const spacing = {
  xs: 4, sm: 8, md: 16, lg: 24, xl: 32, xxl: 48,
}

export const radius = {
  sm: 8, md: 16, lg: 24, xl: 32, full: 999,
}

export const fontSize = {
  xs: 10, sm: 12, md: 14, lg: 18, xl: 24, xxl: 32, hero: 48,
}

export const fontWeight = {
  normal: '400',
  medium: '600',
  bold: '800',
}

// размеры игровых сущностей
export const entitySize = {
  player: 44,
  projectile: 16,
  coin: 18,
  mushroom: 36,
  bat: 28,
  worm: 40,
  boar: 46,
}
