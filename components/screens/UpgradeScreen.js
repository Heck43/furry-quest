// ⭐ UpgradeScreen.js — выбор улучшения при level up~~
import { View, Text, StyleSheet, Dimensions } from 'react-native'
import { UpgradeCard } from '../ui/UpgradeCard'
import { colors, fontSize, fontWeight, spacing, radius } from '../../styles/tokens'

const { width } = Dimensions.get('window')

export function UpgradeScreen({ upgrades, player, onSelect }) {
  return (
    <View style={styles.overlay}>
      <View style={styles.modal}>
        {/* заголовок */}
        <Text style={styles.levelEmoji}>⭐</Text>
        <Text style={styles.title}>Уровень {player.level}!</Text>
        <Text style={styles.sub}>Выбери улучшение</Text>

        {/* карточки */}
        <View style={styles.cards}>
          {upgrades.map(upg => (
            <UpgradeCard
              key={upg.id}
              upgrade={upg}
              onSelect={() => onSelect(upg)}
            />
          ))}
        </View>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(61,43,31,0.85)',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 200,
  },
  modal: {
    width: Math.min(width - 32, 380),
    backgroundColor: colors.bg,
    borderRadius: radius.xl,
    padding: spacing.xl,
    alignItems: 'center',
    gap: spacing.md,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.5,
    shadowRadius: 20,
    elevation: 12,
  },
  levelEmoji: { fontSize: 48 },
  title: {
    fontSize: fontSize.xxl,
    fontWeight: fontWeight.bold,
    color: colors.textDark,
  },
  sub: {
    fontSize: fontSize.md,
    color: colors.textMuted,
    fontWeight: fontWeight.medium,
    marginBottom: spacing.sm,
  },
  cards: {
    width: '100%',
    gap: spacing.md,
  },
})
