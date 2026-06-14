// 🦊 CharacterSelectScreen.js — выбор персонажа~~
import { useState } from 'react'
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native'
import { StatusBar } from 'expo-status-bar'
import { characters } from '../../data/characters'
import { Button } from '../ui/Button'
import { colors, fontSize, fontWeight, spacing, radius } from '../../styles/tokens'

function StatDots({ value, max = 5 }) {
  return (
    <View style={styles.dotsRow}>
      {Array.from({ length: max }).map((_, i) => (
        <View
          key={i}
          style={[styles.dot, i < value && styles.dotFilled]}
        />
      ))}
    </View>
  )
}

function CharacterCard({ char, selected, onSelect }) {
  return (
    <TouchableOpacity
      onPress={onSelect}
      activeOpacity={0.82}
      style={[styles.card, selected && styles.cardSelected, { borderColor: selected ? char.color : colors.border }]}
    >
      {/* аватарка */}
      <View style={[styles.avatar, { backgroundColor: selected ? char.color + '30' : colors.bgCard }]}>
        <Text style={styles.avatarEmoji}>{char.emoji}</Text>
      </View>

      <Text style={styles.charName}>{char.name}</Text>
      <Text style={styles.charClass}>{char.class}</Text>
      <Text style={styles.charDesc}>{char.description}</Text>

      {/* характеристики */}
      <View style={styles.statsBlock}>
        {[
          { label: 'Атака', value: char.displayStats.atk },
          { label: 'Защита', value: char.displayStats.def },
          { label: 'Скорость', value: char.displayStats.spd },
          { label: 'Магия', value: char.displayStats.magic },
        ].map(stat => (
          <View key={stat.label} style={styles.statRow}>
            <Text style={styles.statLabel}>{stat.label}</Text>
            <StatDots value={stat.value} />
          </View>
        ))}
      </View>

      {/* HP */}
      <View style={styles.hpChip}>
        <Text style={styles.hpTxt}>❤️ {char.stats.hp} HP</Text>
      </View>
    </TouchableOpacity>
  )
}

export function CharacterSelectScreen({ onBack, onStart }) {
  const [selected, setSelected] = useState(characters[0].id)

  const selectedChar = characters.find(c => c.id === selected)

  return (
    <View style={styles.screen}>
      <StatusBar style="dark" />

      {/* шапка */}
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.backBtn}>
          <Text style={styles.backTxt}>← Назад</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Выбери героя</Text>
        <View style={{ width: 60 }} />
      </View>

      {/* карточки */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.cardsList}
      >
        {characters.map(char => (
          <CharacterCard
            key={char.id}
            char={char}
            selected={selected === char.id}
            onSelect={() => setSelected(char.id)}
          />
        ))}
      </ScrollView>

      {/* кнопка старта */}
      <View style={styles.footer}>
        <Button
          title={`Играть за ${selectedChar.emoji} ${selectedChar.name}!`}
          onPress={() => onStart(selectedChar)}
          style={styles.startBtn}
        />
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xl + spacing.lg,
    paddingBottom: spacing.lg,
  },
  backBtn: { padding: spacing.sm },
  backTxt: {
    fontSize: fontSize.md,
    color: colors.primary,
    fontWeight: fontWeight.bold,
  },
  title: {
    fontSize: fontSize.xl,
    fontWeight: fontWeight.bold,
    color: colors.textDark,
  },
  cardsList: {
    paddingHorizontal: spacing.lg,
    gap: spacing.md,
    paddingBottom: spacing.md,
  },
  card: {
    width: 220,
    backgroundColor: colors.bgCard,
    borderRadius: radius.xl,
    padding: spacing.lg,
    borderWidth: 2,
    borderColor: colors.border,
    alignItems: 'center',
    gap: spacing.sm,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 5,
  },
  cardSelected: {
    shadowOpacity: 0.5,
    elevation: 8,
  },
  avatar: {
    width: 90,
    height: 90,
    borderRadius: radius.full,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  avatarEmoji: { fontSize: 56 },
  charName: {
    fontSize: fontSize.lg,
    fontWeight: fontWeight.bold,
    color: colors.textDark,
    textAlign: 'center',
  },
  charClass: {
    fontSize: fontSize.sm,
    color: colors.textMuted,
    fontWeight: fontWeight.medium,
    textTransform: 'uppercase',
    letterSpacing: 2,
  },
  charDesc: {
    fontSize: fontSize.sm,
    color: colors.textDark,
    textAlign: 'center',
    lineHeight: 18,
    opacity: 0.8,
  },
  statsBlock: {
    width: '100%',
    gap: spacing.xs,
    marginTop: spacing.sm,
    backgroundColor: 'rgba(200,149,108,0.1)',
    borderRadius: radius.md,
    padding: spacing.md,
  },
  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statLabel: {
    fontSize: fontSize.sm,
    color: colors.textDark,
    fontWeight: fontWeight.medium,
    width: 70,
  },
  dotsRow: {
    flexDirection: 'row',
    gap: 4,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.border,
  },
  dotFilled: {
    backgroundColor: colors.primary,
  },
  hpChip: {
    backgroundColor: colors.hpBg + 'AA',
    borderRadius: radius.full,
    paddingHorizontal: spacing.md,
    paddingVertical: 4,
    marginTop: spacing.xs,
  },
  hpTxt: {
    fontSize: fontSize.sm,
    color: colors.hp,
    fontWeight: fontWeight.bold,
  },
  footer: {
    padding: spacing.xl,
    paddingBottom: spacing.xxl,
  },
  startBtn: {
    paddingVertical: spacing.lg,
  },
})
