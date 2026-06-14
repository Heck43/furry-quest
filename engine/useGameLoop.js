// 🔄 useGameLoop.js — хук игрового цикла~~
// requestAnimationFrame + мутабельный ref для производительности~~

import { useRef, useCallback, useEffect, useState } from 'react'
import { Dimensions } from 'react-native'
import { updateGame } from './gameLogic'

const { width: SCREEN_W, height: SCREEN_H } = Dimensions.get('window')

export function useGameLoop(initialState) {
  // весь изменяемый state хранится в ref — без лишних ре-рендеров~~
  const stateRef = useRef(initialState)
  const inputRef = useRef({ dx: 0, dy: 0 })
  const rafRef = useRef(null)
  const lastTimeRef = useRef(null)
  const pausedRef = useRef(false)

  // этот счётчик тригерит ре-рендер в компоненте~~
  const [tick, setTick] = useState(0)

  const loop = useCallback((timestamp) => {
    if (pausedRef.current) {
      rafRef.current = requestAnimationFrame(loop)
      return
    }

    if (!lastTimeRef.current) lastTimeRef.current = timestamp
    const delta = (timestamp - lastTimeRef.current) / 1000
    lastTimeRef.current = timestamp

    const state = stateRef.current
    const { dx, dy } = inputRef.current

    updateGame(state, delta, dx, dy, SCREEN_W, SCREEN_H)

    setTick(t => t + 1)
    rafRef.current = requestAnimationFrame(loop)
  }, [])

  // старт цикла~~
  const start = useCallback(() => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current)
    lastTimeRef.current = null
    pausedRef.current = false
    rafRef.current = requestAnimationFrame(loop)
  }, [loop])

  // стоп~~
  const stop = useCallback(() => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current)
      rafRef.current = null
    }
  }, [])

  // пауза когда phase != 'game'~~
  useEffect(() => {
    pausedRef.current = stateRef.current.phase !== 'game'
  })

  // очистка при размонтировании~~
  useEffect(() => () => stop(), [stop])

  // обновить inputRef (вызывается из Joystick)~~
  const setInput = useCallback((dx, dy) => {
    inputRef.current.dx = dx
    inputRef.current.dy = dy
  }, [])

  return {
    state: stateRef.current,
    stateRef,
    start,
    stop,
    setInput,
    SCREEN_W,
    SCREEN_H,
  }
}
