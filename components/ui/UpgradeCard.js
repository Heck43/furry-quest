// ⭐ UpgradeCard.js — карточка улучшения при level up~~
import { TouchableOpacity, View, Text, StyleSheet } from 'react-native'
import { colors, radius, fontSize, fontWeight, spacing } from '../../styles/tokens'

export function UpgradeCard({ upgrade, onSelect }) {
  return (
    <TouchableOpacity onPress={onSelect} activeOpacity={0.8} style={styles.card}>
      <Text style={styles.emoji}>{upgrade.emoji}</Text>
      <Text style={styles.title}>{upgrade.title}</Text>
      <Text style={styles.desc}>{upgrade.desc}</Text>
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.bgCard,
    borderRadius: radius.lg,
    padding: spacing.lg,
    alignItems: 'center',
    gap: spacing.sm,
    borderWidth: 2,
    borderColor: colors.primary,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 6,
  },
  emoji: {
    fontSize: 44,
  },
  title: {
    fontSize: fontSize.lg,
    fontWeight: fontWeight.bold,
    color: colors.textDark,
    textAlign: 'center',
  },
  desc: {
    fontSize: fontSize.md,
    color: colors.primary,
    textAlign: 'center',
    fontWeight: fontWeight.medium,
  },
})
