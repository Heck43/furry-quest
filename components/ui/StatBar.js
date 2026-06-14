// 📊 StatBar.js — полосочка HP/XP~~
import { View, Text, StyleSheet } from 'react-native'
import { colors, radius, fontSize, fontWeight } from '../../styles/tokens'

export function StatBar({ value, max, color = colors.hp, bgColor, label, showText = false, height = 10 }) {
  const pct = Math.max(0, Math.min(1, value / (max || 1)))
  return (
    <View style={styles.wrap}>
      {label ? <Text style={styles.label}>{label}</Text> : null}
      <View style={[styles.track, { height, backgroundColor: bgColor || colors.hpBg }]}>
        <View style={[styles.fill, { width: `${pct * 100}%`, backgroundColor: color, height }]} />
      </View>
      {showText ? (
        <Text style={styles.text}>{Math.ceil(value)} / {max}</Text>
      ) : null}
    </View>
  )
}

const styles = StyleSheet.create({
  wrap: { gap: 2 },
  label: { fontSize: fontSize.xs, color: colors.textMuted, fontWeight: fontWeight.medium },
  track: { borderRadius: radius.full, overflow: 'hidden', width: '100%' },
  fill: { borderRadius: radius.full },
  text: { fontSize: fontSize.xs, color: colors.textLight, fontWeight: fontWeight.bold, textAlign: 'right' },
})
