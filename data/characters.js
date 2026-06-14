// 🦊 characters.js — все доступные персонажи~~
// три фуряшки на выбор, каждая со своим стилем~~ мрррр

export const characters = [
  {
    id: 'fox',
    name: 'Лиса-лучница',
    emoji: '🦊',
    class: 'Ловкость',
    description: 'Быстрая и меткая. Держит врагов на расстоянии дальним боем.',
    color: '#C8956C',
    stats: {
      hp: 80,
      maxHp: 80,
      atk: 14,
      def: 4,
      spd: 170,           // скорость движения px/s
      atkCooldown: 750,   // мс между выстрелами
      pierce: 1,          // пробитие снарядом
    },
    projectileType: 'arrow',
    displayStats: { atk: 3, def: 1, spd: 5, magic: 1 }, // для UI (из 5)
  },
  {
    id: 'wolf',
    name: 'Волк-воин',
    emoji: '🐺',
    class: 'Сила',
    description: 'Мощный и стойкий. Наносит огромный урон в ближнем бою.',
    color: '#8090C0',
    stats: {
      hp: 140,
      maxHp: 140,
      atk: 26,
      def: 14,
      spd: 130,
      atkCooldown: 1100,
      pierce: 1,
    },
    projectileType: 'slash',
    displayStats: { atk: 5, def: 5, spd: 2, magic: 1 },
  },
  {
    id: 'cat',
    name: 'Кот-маг',
    emoji: '🐱',
    class: 'Магия',
    description: 'Хитрый чародей. Запускает магические шары сразу в нескольких врагов.',
    color: '#D4A7C7',
    stats: {
      hp: 65,
      maxHp: 65,
      atk: 18,
      def: 3,
      spd: 145,
      atkCooldown: 600,
      pierce: 2,          // шар пробивает 2 врага
    },
    projectileType: 'magic',
    displayStats: { atk: 4, def: 1, spd: 3, magic: 5 },
  },
]
