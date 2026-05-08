import { useState, useEffect, useRef, useCallback } from 'react'
import Dice from './components/Dice'
import VariantList from './components/VariantList'
import UpgradePanel from './components/UpgradePanel'
import SettingsMenu from './components/SettingsMenu'
import XPBar from './components/XPBar'
import { rollVariant, rollMegaTier, getScore, MEGA_TIER_MAP } from './variants'
import { formatNumber } from './utils/formatNumber'
import { getCost, computeUpgradeEffects, UPGRADE_MAP } from './upgrades'
import { computeLevel, computePrestigePoints } from './utils/xp'

function randomBetween(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

let rollIdCounter = 0

function rollDice(count, min, max) {
  return Array.from({ length: count }, () => {
    const value = randomBetween(min, max)
    const megaTier = rollMegaTier()
    const variant = rollVariant()
    const multiplier = megaTier ? MEGA_TIER_MAP[megaTier].multiplier : 1
    return {
      rollId: ++rollIdCounter,
      value,
      variant,
      megaTier,
      megaFinalValue: megaTier ? value * multiplier : null,
    }
  })
}

function clamp(val, min, max) {
  return Math.min(Math.max(val, min), max)
}

export default function App() {
  const [min, setMin] = useState(1)
  const [max, setMax] = useState(6)
  const [count, setCount] = useState(1)
  const [dice, setDice] = useState(() => rollDice(1, 1, 6))
  const [rolling, setRolling] = useState(false)
  const [diceSize, setDiceSize] = useState(160)
  const [showAdvanced, setShowAdvanced] = useState(false)
  const [coins, setCoins] = useState(0)
  const [upgradeLevels, setUpgradeLevels] = useState({ coinGain: 0, coinMulti: 0, maxRoll: 0 })
  const [totalXP, setTotalXP] = useState(0)
  const [prestigePoints, setPrestigePoints] = useState(0)
  const xpMult = 1 // base, upgradeable later
  const containerRef = useRef(null)

  const { coinGain, coinMulti, maxBonus } = computeUpgradeEffects(upgradeLevels)
  const effectiveMax = max + maxBonus

  const computeSize = useCallback((width, height, n) => {
    const GAP = 32
    const PADDING = 64
    const MAX = 160
    const MIN = 40
    const aw = width - PADDING
    const ah = height - PADDING
    let best = MIN
    for (let cols = 1; cols <= n; cols++) {
      const rows = Math.ceil(n / cols)
      const sw = (aw - GAP * (cols - 1)) / cols
      const sh = (ah - GAP * (rows - 1)) / rows
      const s = Math.min(sw, sh, MAX)
      if (s >= MIN && s > best) best = s
    }
    return Math.floor(best)
  }, [])

  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    const ro = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect
      setDiceSize(computeSize(width, height, count))
    })
    ro.observe(el)
    return () => ro.disconnect()
  }, [count, computeSize])

  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    const { width, height } = el.getBoundingClientRect()
    setDiceSize(computeSize(width, height, count))
  }, [count, computeSize])

  useEffect(() => {
    const interval = setInterval(() => {
      setRolling(true)
      setTimeout(() => {
        const newDice = rollDice(count, min, effectiveMax)
        setDice(newDice)
        setRolling(false)
        const rollScore = newDice.reduce(
          (sum, d) => sum + getScore(d.value, d.variant, d.megaTier, d.megaFinalValue),
          0
        )
        setCoins(c => c + rollScore * coinGain * coinMulti)
        setTotalXP(x => x + rollScore * xpMult)
      }, 300)
    }, 3000)
    return () => clearInterval(interval)
  }, [min, effectiveMax, count, coinGain, coinMulti])

  function handleMin(e) {
    const val = parseInt(e.target.value)
    if (isNaN(val)) return
    setMin(val)
    if (val > max) setMax(val)
  }

  function handleMax(e) {
    const val = parseInt(e.target.value)
    if (isNaN(val)) return
    setMax(val)
    if (val < min) setMin(val)
  }

  function handleCount(e) {
    const val = parseInt(e.target.value)
    if (isNaN(val) || val < 1) return
    setCount(val)
    setDice(rollDice(val, min, effectiveMax))
  }

  function handleBuyUpgrade(id) {
    const upgrade = UPGRADE_MAP[id]
    const currentLevel = upgradeLevels[id] ?? 0
    if (currentLevel >= upgrade.maxLevel) return
    const cost = getCost(upgrade, currentLevel)
    if (coins < cost) return
    setCoins(c => c - cost)
    setUpgradeLevels(prev => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }))
  }

  function handleBuyMax(id) {
    const upgrade = UPGRADE_MAP[id]
    let currentLevel = upgradeLevels[id] ?? 0
    let totalCost = 0
    let levelsBought = 0

    while (currentLevel < upgrade.maxLevel) {
      const cost = getCost(upgrade, currentLevel)
      if (coins < totalCost + cost) break
      totalCost += cost
      currentLevel++
      levelsBought++
    }

    if (levelsBought === 0) return
    setCoins(c => c - totalCost)
    setUpgradeLevels(prev => ({ ...prev, [id]: (prev[id] ?? 0) + levelsBought }))
  }

  function handlePrestige() {
    const pp = computePrestigePoints(coins)
    if (pp <= 0) return
    setPrestigePoints(p => p + pp)
    setCoins(0)
    setUpgradeLevels({ coinGain: 0, coinMulti: 0, maxRoll: 0 })
  }

  const totalScore = dice.reduce(
    (sum, d) => sum + getScore(d.value, d.variant, d.megaTier, d.megaFinalValue),
    0
  )

  const coinsPerRoll = totalScore * coinGain * coinMulti

  const inputCls =
    'w-20 text-center bg-gray-800 text-white text-xl font-bold rounded-lg px-3 py-2 border border-gray-600 focus:outline-none focus:border-white'
  const labelCls = 'flex flex-col items-center gap-2'
  const spanCls = 'text-gray-400 text-sm uppercase tracking-widest'
  const dividerCls = 'w-px h-12 bg-gray-700 mt-6'

  const { level, currentXP, neededXP, progress } = computeLevel(totalXP)
  const ppGainPreview = computePrestigePoints(coins)

  return (
    <div className="h-screen bg-gray-900 flex flex-col overflow-hidden">
      {/* XP Bar */}
      <XPBar
        level={level}
        currentXP={currentXP}
        neededXP={neededXP}
        progress={progress}
        prestigePoints={prestigePoints}
        coins={coins}
        onPrestige={handlePrestige}
      />

      <div className="flex flex-col items-center justify-between flex-1 py-6 px-6 overflow-hidden">
      <div className="flex flex-col items-center gap-1 shrink-0">
        <h1 className="text-white text-4xl font-bold tracking-widest uppercase">
          Dice Roll
        </h1>
        <div className="flex items-center gap-6 mt-1">
          <p className="text-gray-400 text-lg tracking-wide">
            Score:{' '}
            <span className="text-white font-bold">{formatNumber(totalScore)}</span>
          </p>
          <div className="w-px h-5 bg-gray-700" />
          <p className="text-yellow-400 text-lg tracking-wide">
            Coins:{' '}
            <span className="text-yellow-300 font-bold">{formatNumber(coins)}</span>
          </p>
        </div>
      </div>

      <div ref={containerRef} className="flex flex-wrap items-center justify-center gap-8 p-8 w-full flex-1">
        {dice.map((d, i) => (
          <Dice
            key={i}
            rollId={d.rollId}
            value={d.value}
            rolling={rolling}
            variant={d.variant}
            megaTier={d.megaTier}
            megaFinalValue={d.megaFinalValue}
            size={diceSize}
            simpleMode={!showAdvanced}
          />
        ))}
      </div>

      {/* Row 1: dice count */}
      <div className="flex items-center gap-6 shrink-0">
        <label className={labelCls}>
          <span className={spanCls}>Dice</span>
          <input type="number" value={count} min={1} onChange={handleCount} className={inputCls} />
        </label>
      </div>

      {/* Row 2: simple mode toggle */}
      <div className="flex items-center gap-6 shrink-0">
      </div>

      <p className="text-gray-600 text-sm tracking-wide shrink-0">
        Rolling every 3 seconds
      </p>

      </div>

      <VariantList />
      <UpgradePanel coins={coins} levels={upgradeLevels} onBuy={handleBuyUpgrade} onBuyMax={handleBuyMax} />
      <SettingsMenu showAdvanced={showAdvanced} onToggleAdvanced={setShowAdvanced} />
    </div>
  )
}
