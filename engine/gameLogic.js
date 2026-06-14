// ⚙️ gameLogic.js — ядро игровой логики~~
// вызывается каждый кадр, изменяет state напрямую (мутация)~~

import { genId } from './initialState'
import { monsterTypes, getMonstersForWave, getWaveSize } from '../data/monsters'
import { getRandomUpgrades } from '../data/upgrades'
import { getShopItems } from '../data/items'

// расстояние между двумя точками~~
function dist(ax, ay, bx, by) {
  const dx = ax - bx
  const dy = ay - by
  return Math.sqrt(dx * dx + dy * dy)
}

// найти ближайшего монстра к игроку~~
function nearestMonster(state) {
  let best = null
  let bestDist = Infinity
  for (const m of state.monsters) {
    const d = dist(state.player.x, state.player.y, m.x, m.y)
    if (d < bestDist) {
      bestDist = d
      best = m
    }
  }
  return best
}

// заспавнить монстра на краю экрана~~
function spawnMonster(state, screenW, screenH) {
  const pool = getMonstersForWave(state.wave.number)
  const typeId = pool[Math.floor(Math.random() * pool.length)]
  const template = monsterTypes[typeId]

  // спавн со случайной стороны вокруг игрока~~
  const angle = Math.random() * Math.PI * 2
  const spawnRadius = Math.max(screenW, screenH) * 0.65
  const x = state.player.x + Math.cos(angle) * spawnRadius
  const y = state.player.y + Math.sin(angle) * spawnRadius

  state.monsters.push({
    id: genId(),
    typeId,
    emoji: template.emoji,
    x,
    y,
    hp: template.hp,
    maxHp: template.hp,
    speed: template.speed,
    damage: template.damage,
    xp: template.xp,
    gold: template.gold,
    size: template.size,
    color: template.color,
    lastHitTime: -9999,
    flashTime: 0,
  })
}

// заспавнить снаряд в сторону цели~~
function spawnProjectile(state, target) {
  const { player } = state
  const dx = target.x - player.x
  const dy = target.y - player.y
  const len = Math.sqrt(dx * dx + dy * dy) || 1

  const projType = player.character.projectileType
  const emojiMap = { arrow: '➡️', slash: '💥', magic: '🟣' }
  const speedMap = { arrow: 420, slash: 320, magic: 360 }
  const colorMap = { arrow: '#C8956C', slash: '#FFF8F0', magic: '#D4A7C7' }

  state.projectiles.push({
    id: genId(),
    x: player.x,
    y: player.y,
    dx: dx / len,
    dy: dy / len,
    speed: speedMap[projType] || 380,
    damage: player.atk,
    pierce: player.pierce,
    pierceLeft: player.pierce,
    hit: new Set(),
    type: projType,
    color: colorMap[projType] || '#C8956C',
    lifetime: 2.5, // секунд
  })
}

// создать всплывающий номер урона~~
function spawnDamageNumber(state, x, y, amount) {
  state.damageNumbers.push({
    id: genId(),
    x,
    y,
    amount,
    lifetime: 1.0,
    vy: -60,
  })
}

// главная функция обновления игры~~
export function updateGame(state, delta, inputDx, inputDy, screenW, screenH) {
  if (state.phase !== 'game') return

  const dt = Math.min(delta, 0.05) // cap delta для стабильности~~
  const { player, wave } = state

  // 1. движение игрока~~
  if (inputDx !== 0 || inputDy !== 0) {
    const len = Math.sqrt(inputDx * inputDx + inputDy * inputDy)
    player.x += (inputDx / len) * player.spd * dt
    player.y += (inputDy / len) * player.spd * dt
  }

  // 2. таймер и статистика~~
  wave.timer += dt * 1000
  state.stats.timeSurvived += dt

  // 3. спавн монстриков~~
  if (
    wave.spawned < wave.totalToSpawn &&
    wave.timer - wave.lastSpawnTime > wave.spawnInterval
  ) {
    const batch = Math.min(
      1 + Math.floor(wave.number / 3),
      wave.totalToSpawn - wave.spawned
    )
    for (let i = 0; i < batch; i++) {
      spawnMonster(state, screenW, screenH)
    }
    wave.spawned += batch
    wave.lastSpawnTime = wave.timer
  }

  // 4. движение монстриков к игроку~~
  for (const m of state.monsters) {
    const dx = player.x - m.x
    const dy = player.y - m.y
    const d = Math.sqrt(dx * dx + dy * dy) || 1
    m.x += (dx / d) * m.speed * dt
    m.y += (dy / d) * m.speed * dt
    if (m.flashTime > 0) m.flashTime -= dt
  }

  // 5. автоатака~~
  if (
    state.monsters.length > 0 &&
    wave.timer - player.lastAtkTime > player.atkCooldown
  ) {
    const target = nearestMonster(state)
    if (target) {
      spawnProjectile(state, target)
      player.lastAtkTime = wave.timer
    }
  }

  // 6. движение снарядов~~
  for (const p of state.projectiles) {
    p.x += p.dx * p.speed * dt
    p.y += p.dy * p.speed * dt
    p.lifetime -= dt
  }

  // 7. попадание снарядов в монстров~~
  for (const p of state.projectiles) {
    if (p.pierceLeft <= 0) continue
    for (const m of state.monsters) {
      if (p.hit.has(m.id)) continue
      const d = dist(p.x, p.y, m.x, m.y)
      if (d < (p.size || 10) + m.size * 0.4) {
        const rawDmg = p.damage
        const finalDmg = Math.max(1, rawDmg - Math.floor(m.maxHp * 0.05)) // небольшая защита монстра~~
        m.hp -= finalDmg
        p.hit.add(m.id)
        p.pierceLeft--
        m.flashTime = 0.15
        spawnDamageNumber(state, m.x, m.y - m.size * 0.5, finalDmg)
        if (p.pierceLeft <= 0) break
      }
    }
  }

  // 8. удалить мёртвых монстров, дропнуть монетки и XP~~
  const dead = state.monsters.filter(m => m.hp <= 0)
  for (const m of dead) {
    state.stats.kills++
    player.xp += m.xp
    state.stats.totalGold += m.gold
    state.coins.push({ id: genId(), x: m.x + (Math.random() - 0.5) * 12, y: m.y + (Math.random() - 0.5) * 12, value: m.gold })
  }
  state.monsters = state.monsters.filter(m => m.hp > 0)

  // 9. удалить истёкшие снаряды~~
  state.projectiles = state.projectiles.filter(p => p.lifetime > 0 && p.pierceLeft > 0)

  // 10. удалить истёкшие числа урона~~
  for (const dn of state.damageNumbers) {
    dn.y += dn.vy * dt
    dn.lifetime -= dt
  }
  state.damageNumbers = state.damageNumbers.filter(d => d.lifetime > 0)

  // 11. монстры атакуют игрока~~
  for (const m of state.monsters) {
    const d = dist(m.x, m.y, player.x, player.y)
    if (d < 20 + m.size * 0.45) {
      if (wave.timer - m.lastHitTime > 600) {
        const rawDmg = m.damage
        const finalDmg = Math.max(1, rawDmg - player.def)
        player.hp -= finalDmg
        m.lastHitTime = wave.timer
      }
    }
  }

  // 12. сбор монеток~~
  const collectRadius = 38
  state.coins = state.coins.filter(coin => {
    const d = dist(coin.x, coin.y, player.x, player.y)
    if (d < collectRadius) {
      player.gold += coin.value
      return false
    }
    return true
  })

  // 13. level up~~
  if (player.xp >= player.xpToNext) {
    player.xp -= player.xpToNext
    player.level++
    player.xpToNext = Math.round(player.xpToNext * 1.45)
    player.maxHp += 8
    player.hp = Math.min(player.hp + 15, player.maxHp)
    state.pendingUpgrades = getRandomUpgrades(3, state.usedUpgradeIds)
    state.phase = 'levelup'
    return
  }

  // 14. волна закончилась~~
  if (wave.spawned >= wave.totalToSpawn && state.monsters.length === 0 && !wave.complete) {
    wave.complete = true

    // каждые 3 волны — магазин~~
    if (wave.number % 3 === 0) {
      state.shopItems = getShopItems(wave.number)
      state.phase = 'shop'
    } else {
      startNextWave(state)
    }
    return
  }

  // 15. смерть игрока~~
  if (player.hp <= 0) {
    player.hp = 0
    state.phase = 'gameover'
  }
}

// начало новой волны~~
export function startNextWave(state) {
  const nextNum = state.wave.number + 1
  const size = getWaveSize(nextNum)
  state.wave = {
    number: nextNum,
    timer: 0,
    lastSpawnTime: -3000,
    spawnInterval: Math.max(1000, 2500 - nextNum * 80),
    totalToSpawn: size,
    spawned: 0,
    complete: false,
  }
  state.phase = 'game'
}

// применить улучшение к игроку~~
export function applyUpgrade(state, upgrade) {
  upgrade.apply(state.player)
  state.usedUpgradeIds.push(upgrade.id)
  state.pendingUpgrades = []
  state.phase = 'game'
}

// купить предмет в магазине~~
export function buyItem(state, item) {
  const { player } = state
  if (player.gold < item.cost) return false

  player.gold -= item.cost

  // применить бонусы первой звезды~~
  const bonus = item.bonuses[0]
  if (bonus.atk) player.atk += bonus.atk
  if (bonus.def) player.def += bonus.def
  if (bonus.spd) player.spd += bonus.spd
  if (bonus.maxHp) { player.maxHp += bonus.maxHp; player.hp += bonus.maxHp }
  if (bonus.atkCooldown) player.atkCooldown = Math.max(200, player.atkCooldown + bonus.atkCooldown)
  if (bonus.pierce) player.pierce += bonus.pierce

  const equipped = { ...item, stars: 1 }
  state.equipment[item.slot] = equipped
  return true
}

// улучшить звезду снаряжения~~
export function upgradeItem(state, slot) {
  const { player } = state
  const item = state.equipment[slot]
  if (!item || item.stars >= item.maxStars) return false

  const cost = Math.round(item.cost * item.stars * 0.8)
  if (player.gold < cost) return false

  player.gold -= cost

  const prevBonus = item.bonuses[item.stars - 1]
  const nextBonus = item.bonuses[item.stars]

  // убрать старые бонусы~~
  if (prevBonus.atk) player.atk -= prevBonus.atk
  if (prevBonus.def) player.def -= prevBonus.def
  if (prevBonus.spd) player.spd -= prevBonus.spd

  // применить новые~~
  if (nextBonus.atk) player.atk += nextBonus.atk
  if (nextBonus.def) player.def += nextBonus.def
  if (nextBonus.spd) player.spd += nextBonus.spd
  if (nextBonus.maxHp) { player.maxHp += (nextBonus.maxHp - (prevBonus.maxHp || 0)) }
  if (nextBonus.atkCooldown && !prevBonus.atkCooldown) player.atkCooldown = Math.max(200, player.atkCooldown + nextBonus.atkCooldown)
  if (nextBonus.pierce && !prevBonus.pierce) player.pierce += nextBonus.pierce

  item.stars++
  return true
}
