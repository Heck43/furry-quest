// 🎒 items.js — снаряжение в магазине~~
// три слота: оружие, броня, амулет~~

export const shopItemPool = [
  // оружия~~
  {
    id: 'bow_1', slot: 'weapon', name: 'Лёгкий лук', emoji: '🏹',
    cost: 40, stars: 0, maxStars: 3,
    desc: '+12 урона',
    bonuses: [
      { atk: 12 },
      { atk: 20, atkCooldown: -100 },
      { atk: 30, atkCooldown: -200 },
    ],
  },
  {
    id: 'sword_1', slot: 'weapon', name: 'Железный меч', emoji: '⚔️',
    cost: 45, stars: 0, maxStars: 3,
    desc: '+18 урона',
    bonuses: [
      { atk: 18 },
      { atk: 30 },
      { atk: 45, pierce: 1 },
    ],
  },
  {
    id: 'staff_1', slot: 'weapon', name: 'Волшебный посох', emoji: '🪄',
    cost: 50, stars: 0, maxStars: 3,
    desc: '+15 урона, пробивание +1',
    bonuses: [
      { atk: 15, pierce: 1 },
      { atk: 25, pierce: 1 },
      { atk: 38, pierce: 2 },
    ],
  },

  // броня~~
  {
    id: 'leather_1', slot: 'armor', name: 'Кожаный доспех', emoji: '🥋',
    cost: 35, stars: 0, maxStars: 3,
    desc: '+10 защиты',
    bonuses: [
      { def: 10 },
      { def: 18 },
      { def: 28, maxHp: 20 },
    ],
  },
  {
    id: 'mail_1', slot: 'armor', name: 'Кольчуга', emoji: '🛡️',
    cost: 55, stars: 0, maxStars: 3,
    desc: '+20 защиты',
    bonuses: [
      { def: 20 },
      { def: 35 },
      { def: 50, maxHp: 40 },
    ],
  },
  {
    id: 'robe_1', slot: 'armor', name: 'Мантия мага', emoji: '🧥',
    cost: 40, stars: 0, maxStars: 3,
    desc: '+8 защиты, +30 HP',
    bonuses: [
      { def: 8, maxHp: 30 },
      { def: 15, maxHp: 60 },
      { def: 22, maxHp: 100 },
    ],
  },

  // амулеты~~
  {
    id: 'amulet_speed', slot: 'amulet', name: 'Амулет скорости', emoji: '💨',
    cost: 40, stars: 0, maxStars: 3,
    desc: '+20 скорости движения',
    bonuses: [
      { spd: 20 },
      { spd: 35 },
      { spd: 55, atkCooldown: -100 },
    ],
  },
  {
    id: 'amulet_hp', slot: 'amulet', name: 'Амулет жизни', emoji: '❤️',
    cost: 45, stars: 0, maxStars: 3,
    desc: '+50 HP',
    bonuses: [
      { maxHp: 50 },
      { maxHp: 90 },
      { maxHp: 140 },
    ],
  },
  {
    id: 'amulet_atk', slot: 'amulet', name: 'Амулет ярости', emoji: '🔥',
    cost: 50, stars: 0, maxStars: 3,
    desc: '+10 урона, -15% кулдаун',
    bonuses: [
      { atk: 10, atkCooldown: -80 },
      { atk: 18, atkCooldown: -150 },
      { atk: 28, atkCooldown: -220 },
    ],
  },
]

// получить 3 случайных предмета для магазина~~
export function getShopItems(wave) {
  const shuffled = [...shopItemPool].sort(() => Math.random() - 0.5)
  return shuffled.slice(0, 3).map(item => ({
    ...item,
    upgradeBonus: item.bonuses[0],
    upgradeCost: item.cost,
  }))
}

// стоимость следующего улучшения звезды~~
export function getStarUpgradeCost(item) {
  return Math.round(item.cost * (item.stars + 1) * 0.7)
}
