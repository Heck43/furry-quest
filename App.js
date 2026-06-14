// 🐾 App.js — корневой компонент Furry Quest~~
// навигация: menu → charselect → game~~
import { useState, useCallback } from 'react'
import { View, StyleSheet } from 'react-native'
import { StatusBar } from 'expo-status-bar'

import { MenuScreen } from './components/screens/MenuScreen'
import { CharacterSelectScreen } from './components/screens/CharacterSelectScreen'
import { GameScreen } from './components/screens/GameScreen'

export default function App() {
  // screen: 'menu' | 'charselect' | 'game'
  const [screen, setScreen] = useState('menu')
  const [selectedCharacter, setSelectedCharacter] = useState(null)

  const handlePlay = useCallback(() => setScreen('charselect'), [])
  const handleBack = useCallback(() => setScreen('menu'), [])

  const handleStart = useCallback((char) => {
    setSelectedCharacter(char)
    setScreen('game')
  }, [])

  const handleMenu = useCallback(() => {
    setSelectedCharacter(null)
    setScreen('menu')
  }, [])

  return (
    <View style={styles.root}>
      <StatusBar style="dark" />
      {screen === 'menu' && <MenuScreen onPlay={handlePlay} />}
      {screen === 'charselect' && (
        <CharacterSelectScreen onBack={handleBack} onStart={handleStart} />
      )}
      {screen === 'game' && selectedCharacter && (
        <GameScreen character={selectedCharacter} onMenu={handleMenu} />
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#FFF8F0',
  },
})
