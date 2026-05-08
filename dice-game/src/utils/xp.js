// XP required to reach level L (i.e. total XP needed to complete level L)
// XP(L) = 25 * 1.35^(L-1)
export function xpForLevel(level) {
  return Math.floor(25 * Math.pow(1.35, level - 1))
}

// Given total accumulated XP, return { level, currentXP, neededXP, progress }
export function computeLevel(totalXP) {
  let level = 1
  let remaining = totalXP

  while (true) {
    const needed = xpForLevel(level)
    if (remaining < needed) {
      return {
        level,
        currentXP: remaining,
        neededXP: needed,
        progress: remaining / needed,
      }
    }
    remaining -= needed
    level++
  }
}

// Prestige points earned from coins
// PP = 0 if coins < 1000, else coins / 317.4
export function computePrestigePoints(coins) {
  if (coins < 1000) return 0
  return coins / 317.4
}
