// 🎮 GameScreen.js — основной экран игры~~
// arena + HUD + joystick + оверлеи (levelup/shop/gameover)~~
import { useEffect, useCallback, useRef } from 'react'
import { View, StyleSheet, Dimensions } from 'react-native'
import { StatusBar } from 'expo-status-bar'

import { useGameLoop } from '../../engine/useGameLoop'
import { applyUpgrade, buyItem, upgradeItem, startNextWave } from '../../engine/gameLogic'
import { createInitialState } from '../../engine/initialState'

import { Arena } from '../game/Arena'
import { HUD } from '../game/HUD'
import { Joystick } from '../game/Joystick'
import { UpgradeScreen } from './UpgradeScreen'
import { ShopScreen } from './ShopScreen'
import { GameOverScreen } from './GameOverScreen'

const { width: SCREEN_W, height: SCREEN_H } = Dimensions.get('window')

export function GameScreen({ character, onMenu }) {
  // создаём начальный state один раз при монтировании~~
  const initialState = useRef(createInitialState(character)).current

  const { state, stateRef, start, stop, setInput } = useGameLoop(initialState)

  // запустить цикл при монтировании~~
  useEffect(() => {
    start()
    return () => stop()
  }, [start, stop])

  // обработчик джойстика~~
  const handleJoystick = useCallback((dx, dy) => {
    setInput(dx, dy)
  }, [setInput])

  // выбор улучшения~~
  const handleUpgrade = useCallback((upgrade) => {
    applyUpgrade(stateRef.current, upgrade)
    start() // возобновляем анимацию~~
  }, [stateRef, start])

  // покупка предмета в магазине~~
  const handleBuy = useCallback((item) => {
    buyItem(stateRef.current, item)
    // форсируем ре-рендер через stop/start не нужен, фаза = shop (пауза)~~
  }, [stateRef])

  // улучшить звезду снаряжения~~
  const handleUpgradeItem = useCallback((slot) => {
    upgradeItem(stateRef.current, slot)
  }, [stateRef])

  // продолжить после магазина~~
  const handleContinue = useCallback(() => {
    startNextWave(stateRef.current)
    start()
  }, [stateRef, start])

  // перезапуск игры~~
  const handleRestart = useCallback(() => {
    stop()
    const newState = createInitialState(character)
    // мутируем ref прямо~~
    Object.assign(stateRef.current, newState)
    start()
  }, [character, stateRef, start, stop])

  const phase = state.phase

  return (
    <View style={styles.screen}>
      <StatusBar style="light" hidden />

      {/* игровая арена */}
      <Arena state={state} screenW={SCREEN_W} screenH={SCREEN_H} />

      {/* HUD */}
      <HUD player={state.player} wave={state.wave} equipment={state.equipment} />

      {/* джойстик */}
      {phase === 'game' ? (
        <Joystick
          onMove={handleJoystick}
          style={styles.joystick}
        />
      ) : null}

      {/* оверлей level up */}
      {phase === 'levelup' ? (
        <UpgradeScreen
          upgrades={state.pendingUpgrades}
          player={state.player}
          onSelect={handleUpgrade}
        />
      ) : null}

      {/* оверлей магазина */}
      {phase === 'shop' ? (
        <ShopScreen
          state={state}
          onBuy={handleBuy}
          onUpgrade={handleUpgradeItem}
          onContinue={handleContinue}
        />
      ) : null}

      {/* оверлей game over */}
      {phase === 'gameover' ? (
        <GameOverScreen
          state={state}
          onRestart={handleRestart}
          onMenu={onMenu}
        />
      ) : null}
    </View>
  )
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#3D2B1F',
    overflow: 'hidden',
  },
  joystick: {
    position: 'absolute',
    bottom: 48,
    left: 32,
    zIndex: 150,
  },
})
