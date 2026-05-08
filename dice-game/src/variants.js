// Variants ordered from most common to rarest.
// Each entry: { name, multiplier, chance (as 1/n fraction denominator), bg, shadow, text }
export const VARIANTS = [
  {
    name: 'basic',
    multiplier: 1,
    chance: 1,        // always (fallback)
    bg: 'bg-white',
    shadow: '',
    text: 'text-gray-900',
  },
  {
    name: 'bronze',
    multiplier: 1.25,
    chance: 1 / 4,
    bg: 'bg-gradient-to-br from-orange-300 to-orange-500',
    shadow: 'shadow-orange-400/50',
    text: 'text-orange-950',
  },
  {
    name: 'silver',
    multiplier: 1.5,
    chance: 1 / 8,
    bg: 'bg-gradient-to-br from-slate-300 to-slate-500',
    shadow: 'shadow-slate-400/50',
    text: 'text-slate-900',
  },
  {
    name: 'golden',
    multiplier: 3,
    chance: 1 / 16,
    bg: 'bg-gradient-to-br from-yellow-300 to-yellow-500',
    shadow: 'shadow-yellow-400/50',
    text: 'text-yellow-900',
  },
  {
    name: 'crystal',
    multiplier: 6,
    chance: 1 / 32,
    bg: 'bg-gradient-to-br from-sky-100 via-white to-sky-300',
    shadow: 'shadow-sky-300/60',
    text: 'text-sky-800',
  },
  {
    name: 'diamond',
    multiplier: 10,
    chance: 1 / 48,
    bg: 'bg-gradient-to-br from-cyan-300 via-cyan-200 to-cyan-600',
    shadow: 'shadow-cyan-500/60',
    text: 'text-cyan-950',
  },
  {
    name: 'aquamarine',
    multiplier: 15,
    chance: 1 / 64,
    bg: 'bg-gradient-to-br from-teal-300 to-emerald-400',
    shadow: 'shadow-teal-400/50',
    text: 'text-teal-950',
  },
  {
    name: 'sapphire',
    multiplier: 25,
    chance: 1 / 100,
    bg: 'bg-gradient-to-br from-blue-400 to-blue-700',
    shadow: 'shadow-blue-500/50',
    text: 'text-white',
  },
  {
    name: 'garnet',
    multiplier: 35,
    chance: 1 / 160,
    bg: 'bg-gradient-to-br from-rose-400 to-rose-700',
    shadow: 'shadow-rose-500/50',
    text: 'text-white',
  },
  {
    name: 'ruby',
    multiplier: 50,
    chance: 1 / 320,
    bg: 'bg-gradient-to-br from-red-500 to-red-800',
    shadow: 'shadow-red-600/60',
    text: 'text-white',
  },
  {
    name: 'amethyst',
    multiplier: 100,
    chance: 1 / 640,
    bg: 'bg-gradient-to-br from-purple-400 to-purple-700',
    shadow: 'shadow-purple-500/60',
    text: 'text-white',
  },
]

// Mega tiers
export const MEGA_TIERS = [
  { name: 'mega',        chance: 1 / 100,       multiplier: 5,   bg: 'bg-gradient-to-br from-red-400 to-red-700',       shadow: 'shadow-red-500/60',    text: 'text-white' },
  { name: 'giga',        chance: 1 / 10000,     multiplier: 20,  bg: 'bg-gradient-to-br from-orange-500 to-red-800',    shadow: 'shadow-orange-600/70', text: 'text-white' },
  { name: 'colossal',    chance: 1 / 1000000,   multiplier: 100, bg: 'bg-gradient-to-br from-pink-500 to-purple-900',   shadow: 'shadow-pink-600/80',   text: 'text-white' },
  { name: 'gargantuan',  chance: 1 / 100000000, multiplier: 500, bg: 'bg-gradient-to-br from-violet-600 to-black',      shadow: 'shadow-violet-700/90', text: 'text-white' },
]

// Build a lookup map by name
export const VARIANT_MAP = Object.fromEntries(VARIANTS.map(v => [v.name, v]))
export const MEGA_TIER_MAP = Object.fromEntries(MEGA_TIERS.map(t => [t.name, t]))

// Roll a variant based on cumulative odds (rarest checked first)
export function rollVariant() {
  const r = Math.random()
  const rare = [...VARIANTS].reverse().filter(v => v.name !== 'basic')
  for (const v of rare) {
    if (r < v.chance) return v.name
  }
  return 'basic'
}

// Roll a mega tier (or null)
export function rollMegaTier() {
  const r = Math.random()
  for (const tier of [...MEGA_TIERS].reverse()) {
    if (r < tier.chance) return tier.name
  }
  return null
}

export function getScore(value, variantName, megaTier, megaFinalValue) {
  const base = megaTier ? megaFinalValue : value
  const variantMult = VARIANT_MAP[variantName]?.multiplier ?? 1
  return Math.round(base * variantMult * 10) / 10
}
