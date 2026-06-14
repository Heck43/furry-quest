// 🌱 initialState.js — начальное состояние игры~~
// создаётся при старте новой игры с выбранным персонажем~~

let _nextId = 1
export function genId() {
  return _nextId++
}

export function createInitialState(character) {
  _nextId = 1

  return {
    // фаза: 'game' | 'levelup' | 'shop' | 'gameover'
    phase: 'game',

    // данные игрока~~
    player: {
      x: 0,
      y: 0,
      hp: character.stats.hp,
      maxHp: character.stats.maxHp,
      xp: 0,
      xpToNext: 40,
      level: 1,
      gold: 10,
      spd: character.stats.spd,
      atk: character.stats.atk,
      def: character.stats.def,
      atkCooldown: character.stats.atkCooldown,
      atkCooldownTimer: 0, // няняня таймер для автоатаки~~ мррр
      pierce: character.stats.pierce,
      lastAtkTime: -9999,
      character: {
        id: character.id,
        emoji: character.emoji,
        name: character.name,
        projectileType: character.projectileType,
      },
    },

    // сущности на арене~~
    monsters: [],
    projectiles: [],
    coins: [],
    chests: [], // оййй тут будут лежать сундучки с сокровищами~~ ня~~
    damageNumbers: [], // всплывающий урон

    // волны~~
    wave: {
      number: 1,
      timer: 0,           // мс с начала волны
      lastSpawnTime: -5000,
      spawnInterval: 2500, // мс между спавнами
      totalToSpawn: 6,
      spawned: 0,
      complete: false,
    },

    // карточки при level up~~
    pendingUpgrades: [],
    usedUpgradeIds: [],

    // снаряжение (null = пусто)~~
    equipment: {
      weapon: null,
      armor: null,
      amulet: null,
    },

    // предметы в магазине~~
    shopItems: [],

    // статистика~~
    stats: {
      kills: 0,
      totalGold: 0,
      timeSurvived: 0,
    },
  }
}
