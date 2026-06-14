// 🕹️ Joystick.js — виртуальный джойстик~~
// drag для движения персонажа мрррр~~
import { useRef, useCallback } from 'react'
import { View, PanResponder, StyleSheet } from 'react-native'
import { colors, radius } from '../../styles/tokens'

const JOYSTICK_SIZE = 110
const KNOB_SIZE = 46
const MAX_OFFSET = (JOYSTICK_SIZE - KNOB_SIZE) / 2

export function Joystick({ onMove, style }) {
  const knobOffset = useRef({ x: 0, y: 0 })
  const knobViewRef = useRef(null)

  const updateKnob = useCallback((dx, dy) => {
    const dist = Math.sqrt(dx * dx + dy * dy)
    const clamped = dist > MAX_OFFSET ? MAX_OFFSET / dist : 1
    const cx = dx * clamped
    const cy = dy * clamped
    knobOffset.current = { x: cx, y: cy }

    // сообщаем направление игровому циклу~~
    onMove(cx / MAX_OFFSET, cy / MAX_OFFSET)

    if (knobViewRef.current) {
      knobViewRef.current.setNativeProps({
        style: {
          transform: [{ translateX: cx }, { translateY: cy }],
        },
      })
    }
  }, [onMove])

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderMove: (_, g) => updateKnob(g.dx, g.dy),
      onPanResponderRelease: () => {
        updateKnob(0, 0)
      },
      onPanResponderTerminate: () => {
        updateKnob(0, 0)
      },
    })
  ).current

  return (
    <View style={[styles.base, style]} {...panResponder.panHandlers}>
      <View ref={knobViewRef} style={styles.knob} />
    </View>
  )
}

const styles = StyleSheet.create({
  base: {
    width: JOYSTICK_SIZE,
    height: JOYSTICK_SIZE,
    borderRadius: radius.full,
    backgroundColor: 'rgba(61,43,31,0.35)',
    borderWidth: 2,
    borderColor: 'rgba(200,149,108,0.5)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  knob: {
    width: KNOB_SIZE,
    height: KNOB_SIZE,
    borderRadius: radius.full,
    backgroundColor: 'rgba(200,149,108,0.8)',
    borderWidth: 2,
    borderColor: colors.primary,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.5,
    shadowRadius: 6,
    elevation: 4,
  },
})
