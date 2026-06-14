// 🛒 ShopScreen.js — магазин между волнами~~
import { View, Text, TouchableOpacity, ScrollView, StyleSheet, Dimensions } from 'react-native'
import { colors, fontSize, fontWeight, spacing, radius } from '../../styles/tokens'
import { Button } from '../ui/Button'
import { getStarUpgradeCost } from '../../data/items'

const { width } = Dimensions.get('window')

function ItemCard({ item, gold, equipment, onBuy, onUpgrade }) {
  const equipped = equipment[item.slot]
  const isEquipped = equipped && equipped.id === item.id
  const canUpgrade = isEquipped && equipped.stars < equipped.maxStars
  const upgradeCost = isEquipped ? getStarUpgradeCost(equipped) : 0

  return (
    <View style={styles.itemCard}>
      <Text style={styles.itemEmoji}>{item.emoji}</Text>
      <Text style={styles.itemName}>{item.name}</Text>
      <Text style={styles.itemSlot}>{item.slot === 'weapon' ? '⚔️ Оружие' : item.slot === 'armor' ? '🛡️ Броня' : '💎 Амулет'}</Text>
      <Text style={styles.itemDesc}>{item.desc}</Text>

      {/* звёздочки если надет */}
      {isEquipped ? (
        <View style={styles.starsRow}>
          {Array.from({ length: equipped.maxStars }).map((_, i) => (
            <Text key={i} style={{ fontSize: 16, color: i < equipped.stars ? colors.gold : colors.starEmpty }}>★</Text>
          ))}
        </View>
      ) : null}

      {/* кнопки */}
      {!isEquipped ? (
        <TouchableOpacity
          onPress={() => onBuy(item)}
          disabled={gold < item.cost}
          style={[styles.buyBtn, gold < item.cost && styles.btnDisabled]}
          activeOpacity={0.8}
        >
          <Text style={styles.buyTxt}>🪙 {item.cost} Купить</Text>
        </TouchableOpacity>
      ) : canUpgrade ? (
        <TouchableOpacity
          onPress={() => onUpgrade(item.slot)}
          disabled={gold < upgradeCost}
          style={[styles.upgradeBtn, gold < upgradeCost && styles.btnDisabled]}
          activeOpacity={0.8}
        >
          <Text style={styles.upgradeTxt}>⬆️ Улучшить {upgradeCost}🪙</Text>
        </TouchableOpacity>
      ) : isEquipped ? (
        <View style={styles.maxTag}>
          <Text style={styles.maxTxt}>✅ Надето ★★★</Text>
        </View>
      ) : null}
    </View>
  )
}

export function ShopScreen({ state, onBuy, onUpgrade, onContinue }) {
  const { player, shopItems, equipment, wave } = state

  return (
    <View style={styles.overlay}>
      <View style={styles.modal}>
        {/* заголовок */}
        <Text style={styles.waveEmoji}>🌊</Text>
        <Text style={styles.title}>Волна {wave.number} пройдена!</Text>
        <Text style={styles.sub}>Магазинчик</Text>

        {/* баланс */}
        <View style={styles.goldChip}>
          <Text style={styles.goldTxt}>🪙 {player.gold} монет</Text>
        </View>

        {/* товары */}
        <ScrollView
          showsVerticalScrollIndicator={false}
          style={{ width: '100%' }}
          contentContainerStyle={{ gap: spacing.sm }}
        >
          {shopItems.map(item => (
            <ItemCard
              key={item.id}
              item={item}
              gold={player.gold}
              equipment={equipment}
              onBuy={onBuy}
              onUpgrade={onUpgrade}
            />
          ))}
        </ScrollView>

        <Button
          title="Следующая волна →"
          onPress={onContinue}
          style={{ width: '100%', marginTop: spacing.md }}
        />
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(61,43,31,0.88)',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 200,
  },
  modal: {
    width: Math.min(width - 24, 400),
    maxHeight: '88%',
    backgroundColor: colors.bg,
    borderRadius: radius.xl,
    padding: spacing.xl,
    alignItems: 'center',
    gap: spacing.md,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.5,
    shadowRadius: 20,
    elevation: 12,
  },
  waveEmoji: { fontSize: 48 },
  title: { fontSize: fontSize.xl, fontWeight: fontWeight.bold, color: colors.textDark },
  sub: { fontSize: fontSize.md, color: colors.textMuted, fontWeight: fontWeight.medium },
  goldChip: {
    backgroundColor: colors.goldDark + '30',
    borderRadius: radius.full,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderWidth: 1.5,
    borderColor: colors.gold,
  },
  goldTxt: { fontSize: fontSize.lg, fontWeight: fontWeight.bold, color: colors.gold },
  itemCard: {
    backgroundColor: colors.bgCard,
    borderRadius: radius.lg,
    padding: spacing.md,
    borderWidth: 1.5,
    borderColor: colors.border,
    alignItems: 'center',
    gap: spacing.xs,
  },
  itemEmoji: { fontSize: 36 },
  itemName: { fontSize: fontSize.md, fontWeight: fontWeight.bold, color: colors.textDark },
  itemSlot: { fontSize: fontSize.xs, color: colors.textMuted },
  itemDesc: { fontSize: fontSize.sm, color: colors.primary, textAlign: 'center' },
  starsRow: { flexDirection: 'row', gap: 4 },
  buyBtn: {
    backgroundColor: colors.primary,
    borderRadius: radius.md,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.lg,
    marginTop: spacing.xs,
  },
  upgradeBtn: {
    backgroundColor: colors.gold,
    borderRadius: radius.md,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.lg,
    marginTop: spacing.xs,
  },
  btnDisabled: { opacity: 0.4 },
  buyTxt: { fontSize: fontSize.sm, fontWeight: fontWeight.bold, color: colors.textLight },
  upgradeTxt: { fontSize: fontSize.sm, fontWeight: fontWeight.bold, color: colors.bgDark },
  maxTag: {
    marginTop: spacing.xs,
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.md,
    backgroundColor: colors.green + '30',
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: colors.green,
  },
  maxTxt: { fontSize: fontSize.sm, color: colors.green, fontWeight: fontWeight.bold },
})
