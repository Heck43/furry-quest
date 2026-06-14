// 🌿 Arena.js — игровая арена~~
// рендерит всех персонажей и монстриков относительно камеры~~
import { View, Text, StyleSheet } from 'react-native'
import { colors } from '../../styles/tokens'

// тайловый фон леса~~
const TILE = 80
function Background({ cameraX, cameraY, screenW, screenH }) {
  const tiles = []
  const startX = Math.floor(cameraX / TILE) * TILE
  const startY = Math.floor(cameraY / TILE) * TILE
  const countX = Math.ceil(screenW / TILE) + 2
  const countY = Math.ceil(screenH / TILE) + 2

  for (let row = 0; row < countY; row++) {
    for (let col = 0; col < countX; col++) {
      const wx = startX + col * TILE
      const wy = startY + row * TILE
      const sx = wx - cameraX
      const sy = wy - cameraY
      // чередуем цвета для шахматного узора леса~~
      const isAlt = (Math.floor(wx / TILE) + Math.floor(wy / TILE)) % 2 === 0
      tiles.push(
        <View
          key={`${col}-${row}`}
          style={{
            position: 'absolute',
            left: sx,
            top: sy,
            width: TILE,
            height: TILE,
            backgroundColor: isAlt ? '#8BC4A0' : '#7AB890',
          }}
        />
      )
    }
  }
  return <>{tiles}</>
}

// декоративные деревья на фоне~~
function Trees({ cameraX, cameraY }) {
  // псевдослучайные позиции через детерминированный хэш~~
  const trees = []
  const gridSize = 200
  const startGX = Math.floor(cameraX / gridSize) - 1
  const startGY = Math.floor(cameraY / gridSize) - 1
  for (let gx = startGX; gx <= startGX + 8; gx++) {
    for (let gy = startGY; gy <= startGY + 12; gy++) {
      const seed = ((gx * 7919 + gy * 6271) % 100)
      if (seed < 30) {
        const wx = gx * gridSize + (seed * 6.1 % gridSize)
        const wy = gy * gridSize + (seed * 3.7 % gridSize)
        const sx = wx - cameraX
        const sy = wy - cameraY
        trees.push(
          <Text
            key={`tree-${gx}-${gy}`}
            style={{ position: 'absolute', left: sx - 12, top: sy - 12, fontSize: 24, opacity: 0.7 }}
          >
            🌲
          </Text>
        )
      }
    }
  }
  return <>{trees}</>
}

export function Arena({ state, screenW, screenH }) {
  const { player, monsters, projectiles, coins, damageNumbers } = state

  // камера центруется на игроке~~
  const cameraX = player.x - screenW / 2
  const cameraY = player.y - screenH / 2

  // конвертация мировых координат в экранные~~
  const sx = (wx) => wx - cameraX
  const sy = (wy) => wy - cameraY

  const playerSX = sx(player.x)
  const playerSY = sy(player.y)
  const playerSize = 44

  return (
    <View style={[styles.arena, { width: screenW, height: screenH }]}>
      {/* фон */}
      <Background cameraX={cameraX} cameraY={cameraY} screenW={screenW} screenH={screenH} />
      <Trees cameraX={cameraX} cameraY={cameraY} />

      {/* монетки */}
      {coins.map(coin => (
        <Text
          key={coin.id}
          style={{
            position: 'absolute',
            left: sx(coin.x) - 9,
            top: sy(coin.y) - 9,
            fontSize: 18,
          }}
        >
          🪙
        </Text>
      ))}

      {/* сундуки~~ няняня сундучки с сокровищами! */}
      {state.chests && state.chests.map(chest => (
        <Text
          key={chest.id}
          style={{
            position: 'absolute',
            left: sx(chest.x) - 16,
            top: sy(chest.y) - 16,
            fontSize: 28,
          }}
        >
          {chest.emoji}
        </Text>
      ))}

      {/* снаряды */}
      {projectiles.map(p => {
        const emojiMap = { arrow: '➡️', slash: '⚔️', magic: '🔮' }
        const pSize = p.size || 16
        return (
          <Text
            key={p.id}
            style={{
              position: 'absolute',
              left: sx(p.x) - pSize / 2,
              top: sy(p.y) - pSize / 2,
              fontSize: pSize,
              transform: [{ rotate: `${Math.atan2(p.dy, p.dx) * (180 / Math.PI)}deg` }],
            }}
          >
            {emojiMap[p.type] || '⚡'}
          </Text>
        )
      })}

      {/* монстрики */}
      {monsters.map(m => (
        <View
          key={m.id}
          style={{
            position: 'absolute',
            left: sx(m.x) - m.size / 2,
            top: sy(m.y) - m.size / 2,
            width: m.size,
            height: m.size,
            alignItems: 'center',
            justifyContent: 'center',
            opacity: m.flashTime > 0 ? 0.5 : 1,
          }}
        >
          <Text style={{ fontSize: m.size * 0.75 }}>{m.emoji}</Text>
          {/* мини HP бар над монстром */}
          <View style={styles.monsterHpBg}>
            <View
              style={[
                styles.monsterHpFill,
                { width: `${(m.hp / m.maxHp) * 100}%` },
              ]}
            />
          </View>
        </View>
      ))}

      {/* игрок */}
      <View
        style={{
          position: 'absolute',
          left: playerSX - playerSize / 2,
          top: playerSY - playerSize / 2,
          width: playerSize,
          height: playerSize,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {/* свечение вокруг игрока */}
        <View style={styles.playerGlow} />
        <Text style={{ fontSize: 34 }}>{player.character.emoji}</Text>
      </View>

      {/* числа урона и всплывающие сообщения баффов~~ */}
      {damageNumbers.map(dn => {
        const isString = typeof dn.amount === 'string'
        return (
          <Text
            key={dn.id}
            style={{
              position: 'absolute',
              left: sx(dn.x) - (isString ? 40 : 15),
              top: sy(dn.y),
              fontSize: isString ? 14 : 13,
              fontWeight: '800',
              color: dn.color || '#FF6666',
              opacity: dn.lifetime,
              textShadowColor: '#000',
              textShadowOffset: { width: 1, height: 1 },
              textShadowRadius: 2,
            }}
          >
            {isString ? dn.amount : `-${dn.amount}`}
          </Text>
        )
      })}
    </View>
  )
}

const styles = StyleSheet.create({
  arena: {
    overflow: 'hidden',
    position: 'relative',
  },
  monsterHpBg: {
    position: 'absolute',
    bottom: -4,
    left: 0,
    right: 0,
    height: 4,
    backgroundColor: '#3A1010',
    borderRadius: 2,
    overflow: 'hidden',
  },
  monsterHpFill: {
    height: 4,
    backgroundColor: '#E87C7C',
    borderRadius: 2,
  },
  playerGlow: {
    position: 'absolute',
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: 'rgba(200,149,108,0.3)',
  },
})
