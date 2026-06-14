// ⭐ upgrades.js — карточки прокачки при level up~~
// три случайные на выбор мрррр~~

export const upgradePool = [
  {
    id: 'atk_1',
    emoji: '⚔️',
    title: 'Острое оружие',
    desc: '+20% к урону',
    apply: (player) => { player.atk = Math.round(player.atk * 1.2) },
  },
  {
    id: 'spd_1',
    emoji: '💨',
    title: 'Быстрые лапки',
    desc: '+15% к скорости движения',
    apply: (player) => { player.spd = Math.round(player.spd * 1.15) },
  },
  {
    id: 'atkspd_1',
    emoji: '🏹',
    title: 'Быстрый выстрел',
    desc: '-20% к перезарядке атаки',
    apply: (player) => { player.atkCooldown = Math.round(player.atkCooldown * 0.8) },
  },
  {
    id: 'hp_1',
    emoji: '❤️',
    title: 'Крепкое здоровье',
    desc: '+40 к максимальному HP',
    apply: (player) => {
      player.maxHp += 40
      player.hp += 40
    },
  },
  {
    id: 'def_1',
    emoji: '🛡️',
    title: 'Крепкая броня',
    desc: '+8 к защите',
    apply: (player) => { player.def += 8 },
  },
  {
    id: 'pierce_1',
    emoji: '🔥',
    title: 'Пробивной удар',
    desc: 'Снаряды пробивают +1 врага',
    apply: (player) => { player.pierce += 1 },
  },
  {
    id: 'heal_1',
    emoji: '💊',
    title: 'Лечебные травки',
    desc: 'Восстановить 30 HP прямо сейчас',
    apply: (player) => { player.hp = Math.min(player.hp + 30, player.maxHp) },
  },
  {
    id: 'atk_2',
    emoji: '💥',
    title: 'Берсерк',
    desc: '+35% к урону, -10 HP',
    apply: (player) => {
      player.atk = Math.round(player.atk * 1.35)
      player.hp = Math.max(1, player.hp - 10)
    },
  },
  {
    id: 'spd_2',
    emoji: '⚡',
    title: 'Молниеносный',
    desc: '+25% к скорости движения',
    apply: (player) => { player.spd = Math.round(player.spd * 1.25) },
  },
  {
    id: 'atkspd_2',
    emoji: '🌀',
    title: 'Вихрь атак',
    desc: '-30% к перезарядке атаки',
    apply: (player) => { player.atkCooldown = Math.round(player.atkCooldown * 0.7) },
  },
  {
    id: 'hp_2',
    emoji: '💖',
    title: 'Богатырское здоровье',
    desc: '+70 к максимальному HP',
    apply: (player) => {
      player.maxHp += 70
      player.hp += 70
    },
  },
]

// выбрать N случайных карточек~~
export function getRandomUpgrades(n, usedIds = []) {
  const available = upgradePool.filter(u => !usedIds.includes(u.id))
  const shuffled = [...available].sort(() => Math.random() - 0.5)
  return shuffled.slice(0, Math.min(n, shuffled.length))
}
