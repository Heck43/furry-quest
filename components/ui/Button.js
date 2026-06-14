// 🎮 Button.js — красивая кнопочка~~
import { TouchableOpacity, Text, StyleSheet } from 'react-native'
import { colors, radius, fontSize, fontWeight, spacing } from '../../styles/tokens'

export function Button({ title, onPress, variant = 'primary', style, textStyle, disabled }) {
  const bg =
    variant === 'primary' ? colors.primary :
    variant === 'accent' ? colors.accent :
    variant === 'dark' ? colors.bgDark :
    variant === 'ghost' ? 'transparent' : colors.primary

  const tc =
    variant === 'ghost' ? colors.primary :
    variant === 'accent' ? colors.bgDark : colors.textLight

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.78}
      style={[styles.btn, { backgroundColor: disabled ? colors.textMuted : bg }, style]}
    >
      <Text style={[styles.text, { color: tc }, textStyle]}>{title}</Text>
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  btn: {
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xl,
    borderRadius: radius.lg,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.35,
    shadowRadius: 8,
    elevation: 4,
  },
  text: {
    fontSize: fontSize.lg,
    fontWeight: fontWeight.bold,
    letterSpacing: 0.5,
  },
})
