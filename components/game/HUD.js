// 🎯 HUD.js — интерфейс во время игры~~
// HP, XP, золото, номер волны~~
import { View, Text, StyleSheet } from 'react-native'
import { StatBar } from '../ui/StatBar'
import { colors, spacing, fontSize, fontWeight, radius } from '../../styles/tokens'

export function HUD({ player, wave, equipment }) {
  const { hp, maxHp, xp, xpToNext, level, gold } = player
  const { number } = wave

  return (
    <View style={styles.hud} pointerEvents="none">
      {/* верхняя строка: HP и XP */}
      <View style={styles.topRow}>
        {/* HP блок */}
        <View style={styles.statBlock}>
          <View style={styles.labelRow}>
            <Text style={styles.icon}>❤️</Text>
            <Text style={styles.labelTxt}>{Math.ceil(hp)} / {maxHp}</Text>
          </View>
          <StatBar value={hp} max={maxHp} color={colors.hp} bgColor={colors.hpBg} height={8} />
        </View>

        {/* уровень в центре */}
        <View style={styles.levelBadge}>
          <Text style={styles.levelTxt}>Ур.{level}</Text>
        </View>

        {/* XP блок */}
        <View style={styles.statBlock}>
          <View style={styles.labelRow}>
            <Text style={styles.icon}>⭐</Text>
            <Text style={styles.labelTxt}>{xp} / {xpToNext}</Text>
          </View>
          <StatBar value={xp} max={xpToNext} color={colors.xp} bgColor={colors.xpBg} height={8} />
        </View>
      </View>

      {/* нижняя строчка: золото и волна */}
      <View style={styles.bottomRow}>
        <View style={styles.chip}>
          <Text style={styles.chipTxt}>🪙 {gold}</Text>
        </View>
        <View style={styles.chip}>
          <Text style={styles.chipTxt}>🌊 Волна {number}</Text>
        </View>
      </View>

      {/* слоты снаряжения */}
      <View style={styles.equipRow}>
        {['weapon', 'armor', 'amulet'].map(slot => {
          const item = equipment[slot]
          const icons = { weapon: '⚔️', armor: '🛡️', amulet: '💎' }
          return (
            <View key={slot} style={[styles.equipSlot, item && styles.equipSlotFilled]}>
              <Text style={styles.equipEmoji}>{item ? item.emoji : icons[slot]}</Text>
              {item ? (
                <Text style={styles.equipStars}>{'★'.repeat(item.stars)}</Text>
              ) : null}
            </View>
          )
        })}
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  hud: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 100,
    paddingHorizontal: spacing.md,
    paddingTop: spacing.lg,
    gap: spacing.sm,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  statBlock: {
    flex: 1,
    gap: 3,
    backgroundColor: 'rgba(61,43,31,0.65)',
    borderRadius: radius.md,
    padding: spacing.sm,
  },
  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  icon: { fontSize: 12 },
  labelTxt: {
    fontSize: fontSize.xs,
    color: colors.textLight,
    fontWeight: fontWeight.bold,
  },
  levelBadge: {
    backgroundColor: colors.primary,
    borderRadius: radius.full,
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    alignItems: 'center',
  },
  levelTxt: {
    fontSize: fontSize.xs,
    color: colors.textLight,
    fontWeight: fontWeight.bold,
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  chip: {
    backgroundColor: 'rgba(61,43,31,0.65)',
    borderRadius: radius.full,
    paddingHorizontal: spacing.md,
    paddingVertical: 4,
  },
  chipTxt: {
    fontSize: fontSize.sm,
    color: colors.gold,
    fontWeight: fontWeight.bold,
  },
  equipRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: spacing.sm,
  },
  equipSlot: {
    width: 40,
    height: 40,
    borderRadius: radius.md,
    backgroundColor: 'rgba(61,43,31,0.55)',
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  equipSlotFilled: {
    borderColor: colors.gold,
    backgroundColor: 'rgba(61,43,31,0.8)',
  },
  equipEmoji: { fontSize: 18 },
  equipStars: {
    fontSize: 8,
    color: colors.gold,
    position: 'absolute',
    bottom: 2,
    right: 3,
  },
})
