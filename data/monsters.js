// 🍄 monsters.js — типы монстриков~~
// злодейская нечисть леса мрррр~~

export const monsterTypes = {
  mushroom: {
    id: 'mushroom',
    name: 'Гриб-зомби',
    emoji: '🍄',
    hp: 30,
    speed: 60,     // px/s
    damage: 8,
    xp: 5,
    gold: 1,
    size: 36,
    color: '#8B4513',
    hitFlash: '#FF6666',
  },
  bat: {
    id: 'bat',
    name: 'Летучая мышка',
    emoji: '🦇',
    hp: 15,
    speed: 120,
    damage: 5,
    xp: 4,
    gold: 1,
    size: 28,
    color: '#4A3060',
    hitFlash: '#FF6666',
  },
  worm: {
    id: 'worm',
    name: 'Злая гусеница',
    emoji: '🐛',
    hp: 70,
    speed: 40,
    damage: 14,
    xp: 10,
    gold: 3,
    size: 40,
    color: '#3A7030',
    hitFlash: '#FF6666',
  },
  boar: {
    id: 'boar',
    name: 'Кабанчик-берсерк',
    emoji: '🐗',
    hp: 110,
    speed: 80,
    damage: 22,
    xp: 20,
    gold: 5,
    size: 46,
    color: '#5A3020',
    hitFlash: '#FF6666',
  },
}

// какие монстрики появляются на каждой волне~~
export function getMonstersForWave(wave) {
  const pool = []
  pool.push('mushroom', 'mushroom', 'mushroom')
  if (wave >= 2) pool.push('bat', 'bat')
  if (wave >= 4) pool.push('worm')
  if (wave >= 6) pool.push('boar')
  if (wave >= 8) pool.push('bat', 'worm', 'boar')
  return pool
}

// сколько монстриков на волне~~
export function getWaveSize(wave) {
  // ууууу сколько монстриков! теперь их будет целая орда, спасите мои ушки~~ >w<
  return Math.min(6 + wave * 6, 120)
}
