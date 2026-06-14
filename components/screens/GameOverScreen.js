// 💀 GameOverScreen.js — экран окончания игры~~
import { View, Text, StyleSheet, Dimensions } from 'react-native'
import { Button } from '../ui/Button'
import { colors, fontSize, fontWeight, spacing, radius } from '../../styles/tokens'

const { width } = Dimensions.get('window')

function formatTime(seconds) {
  const m = Math.floor(seconds / 60)
  const s = Math.floor(seconds % 60)
  return `${m}:${s.toString().padStart(2, '0')}`
}

export function GameOverScreen({ state, onRestart, onMenu }) {
  const { stats, wave, player } = state

  const statRows = [
    { label: 'Волн пройдено', value: wave.number, emoji: '🌊' },
    { label: 'Монстров убито', value: stats.kills, emoji: '💀' },
    { label: 'Золото собрано', value: stats.totalGold, emoji: '🪙' },
    { label: 'Уровень', value: player.level, emoji: '⭐' },
    { label: 'Время выживания', value: formatTime(stats.timeSurvived), emoji: '⏱' },
  ]

  return (
    <View style={styles.overlay}>
      <View style={styles.modal}>
        <Text style={styles.deadEmoji}>💀</Text>
        <Text style={styles.title}>Ты пал в бою...</Text>
        <Text style={styles.sub}>Но сражался достойно, {player.character.emoji}!</Text>

        {/* статистика */}
        <View style={styles.statsBlock}>
          {statRows.map(row => (
            <View key={row.label} style={styles.statRow}>
              <Text style={styles.statEmoji}>{row.emoji}</Text>
              <Text style={styles.statLabel}>{row.label}</Text>
              <Text style={styles.statValue}>{row.value}</Text>
            </View>
          ))}
        </View>

        {/* кнопки */}
        <View style={styles.btnGroup}>
          <Button title="🔄  Заново!" onPress={onRestart} style={{ width: '100%' }} />
          <Button
            title="← Меню"
            onPress={onMenu}
            variant="ghost"
            style={{ width: '100%' }}
          />
        </View>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(30,15,10,0.92)',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 300,
  },
  modal: {
    width: Math.min(width - 32, 380),
    backgroundColor: colors.bg,
    borderRadius: radius.xl,
    padding: spacing.xl,
    alignItems: 'center',
    gap: spacing.md,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.6,
    shadowRadius: 24,
    elevation: 14,
  },
  deadEmoji: { fontSize: 64 },
  title: {
    fontSize: fontSize.xl + 2,
    fontWeight: fontWeight.bold,
    color: colors.textDark,
    textAlign: 'center',
  },
  sub: {
    fontSize: fontSize.md,
    color: colors.textMuted,
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
  statsBlock: {
    width: '100%',
    backgroundColor: colors.bgCard,
    borderRadius: radius.lg,
    padding: spacing.md,
    gap: spacing.sm,
    borderWidth: 1.5,
    borderColor: colors.border,
  },
  statRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  statEmoji: { fontSize: 18, width: 24 },
  statLabel: {
    flex: 1,
    fontSize: fontSize.md,
    color: colors.textDark,
    fontWeight: fontWeight.medium,
  },
  statValue: {
    fontSize: fontSize.md,
    fontWeight: fontWeight.bold,
    color: colors.primary,
  },
  btnGroup: {
    width: '100%',
    gap: spacing.md,
    marginTop: spacing.sm,
  },
})
