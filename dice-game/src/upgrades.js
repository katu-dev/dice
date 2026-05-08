export const UPGRADES = [
  {
    id: 'coinGain',
    name: 'Coin Gain',
    description: 'Increases coins earned per roll',
    baseCost: 10,
    costMult: 1.12,
    maxLevel: 250,
    // value: base + level * perLevel
    base: 1,
    perLevel: 1,
    unit: 'coins/roll',
    format: (level) => `+${1 + level}`,
  },
  {
    id: 'coinMulti',
    name: 'Coin Multi',
    description: 'Multiplies coins earned after each roll',
    baseCost: 50,
    costMult: 1.25,
    maxLevel: 90,
    base: 1,
    perLevel: 0.1,
    unit: 'x multiplier',
    format: (level) => `×${(1 + level * 0.1).toFixed(1)}`,
  },
  {
    id: 'maxRoll',
    name: 'Max Roll',
    description: 'Increases the highest number your dice can roll',
    baseCost: 250,
    costMult: 10,
    maxLevel: 4,
    base: 0,
    perLevel: 1,
    unit: 'max bonus',
    format: (level) => `+${level} max`,
  },
]

export const UPGRADE_MAP = Object.fromEntries(UPGRADES.map(u => [u.id, u]))

export function getCost(upgrade, currentLevel) {
  return Math.floor(upgrade.baseCost * Math.pow(upgrade.costMult, currentLevel))
}

// Derived values from upgrade levels
export function computeUpgradeEffects(levels) {
  const coinGainLevel = levels.coinGain ?? 0
  const coinMultiLevel = levels.coinMulti ?? 0
  const maxRollLevel = levels.maxRoll ?? 0

  return {
    coinGain: 1 + coinGainLevel,           // base 1 + 1 per level
    coinMulti: 1 + coinMultiLevel * 0.1,   // base 1x + 0.1x per level
    maxBonus: maxRollLevel,                 // +1 per level to max
  }
}
