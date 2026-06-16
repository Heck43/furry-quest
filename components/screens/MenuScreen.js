// 🏠 MenuScreen.js — главное меню~~
import { View, Text, StyleSheet, Dimensions } from 'react-native'
import { StatusBar } from 'expo-status-bar'
import { Button } from '../ui/Button'
import { colors, fontSize, fontWeight, spacing, radius } from '../../styles/tokens'

const { width, height } = Dimensions.get('window')

export function MenuScreen({ onPlay }) {
  return (
    <View style={styles.screen}>
      <StatusBar style="light" />

      {/* декоративный фон из кружков */}
      <View style={[styles.orb, styles.orb1]} />
      <View style={[styles.orb, styles.orb2]} />
      <View style={[styles.orb, styles.orb3]} />

      <View style={styles.content}>
        {/* логотип */}
        <View style={styles.logoWrap}>
          <Text style={styles.logoEmoji}>🐾</Text>
          <Text style={styles.logoTitle}>Furry Quest</Text>
          <Text style={styles.logoSub}>action roguelike</Text>
        </View>

        {/* персонажи-превью */}
        <View style={styles.previewRow}>
          {['🦊', '🐺', '🐱'].map((e, i) => (
            <View key={i} style={styles.previewCircle}>
              <Text style={styles.previewEmoji}>{e}</Text>
            </View>
          ))}
        </View>

        {/* описание */}
        <View style={styles.descCard}>
          {/* уууу тут мы убираем словечко фурри, чтобы папочке было приятнее~~ мррр~~ */}
          <Text style={styles.descText}>
            Выбери своего героя и выживай в волнах монстров!{'\n'}
            Прокачивай снаряжение и становись сильнее 🌿
          </Text>
        </View>

        {/* кнопки */}
        <View style={styles.btnGroup}>
          <Button title="🎮  Играть!" onPress={onPlay} style={styles.playBtn} />
        </View>

        {/* монстрики снизу */}
        <View style={styles.monstersRow}>
          {['🍄', '🦇', '🐛', '🐗'].map((e, i) => (
            <Text key={i} style={styles.monsterEmoji}>{e}</Text>
          ))}
        </View>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.bg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  orb: {
    position: 'absolute',
    borderRadius: radius.full,
    opacity: 0.18,
  },
  orb1: {
    width: 280, height: 280,
    backgroundColor: colors.primary,
    top: -80, right: -80,
  },
  orb2: {
    width: 200, height: 200,
    backgroundColor: colors.accent,
    bottom: 60, left: -60,
  },
  orb3: {
    width: 140, height: 140,
    backgroundColor: colors.green,
    top: height * 0.4, right: -30,
  },
  content: {
    alignItems: 'center',
    gap: spacing.xl,
    paddingHorizontal: spacing.xl,
    width: '100%',
    maxWidth: 380,
  },
  logoWrap: {
    alignItems: 'center',
    gap: spacing.xs,
  },
  logoEmoji: {
    fontSize: 72,
    marginBottom: spacing.sm,
  },
  logoTitle: {
    fontSize: fontSize.xxl + 6,
    fontWeight: fontWeight.bold,
    color: colors.textDark,
    letterSpacing: 1,
  },
  logoSub: {
    fontSize: fontSize.md,
    color: colors.textMuted,
    fontWeight: fontWeight.medium,
    letterSpacing: 3,
    textTransform: 'uppercase',
  },
  previewRow: {
    flexDirection: 'row',
    gap: spacing.lg,
    alignItems: 'center',
  },
  previewCircle: {
    width: 72,
    height: 72,
    borderRadius: radius.full,
    backgroundColor: colors.bgCard,
    borderWidth: 2,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  previewEmoji: { fontSize: 36 },
  descCard: {
    backgroundColor: colors.bgCard,
    borderRadius: radius.lg,
    padding: spacing.lg,
    borderWidth: 1.5,
    borderColor: colors.border,
    width: '100%',
  },
  descText: {
    fontSize: fontSize.md,
    color: colors.textDark,
    textAlign: 'center',
    lineHeight: 22,
    fontWeight: fontWeight.medium,
  },
  btnGroup: {
    width: '100%',
    gap: spacing.md,
  },
  playBtn: {
    paddingVertical: spacing.lg,
  },
  monstersRow: {
    flexDirection: 'row',
    gap: spacing.xl,
    opacity: 0.6,
  },
  monsterEmoji: { fontSize: 28 },
})
