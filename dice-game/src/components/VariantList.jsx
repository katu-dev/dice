import { useState } from 'react'
import { VARIANTS, MEGA_TIERS } from '../variants'
import { MdChevronRight, MdChevronLeft } from 'react-icons/md'
import { formatNumber } from '../utils/formatNumber'

function formatChance(chance) {
  if (chance >= 1) return 'always'
  const denom = Math.round(1 / chance)
  return `1 / ${formatNumber(denom)}`
}

function Row({ item }) {
  return (
    <div className={`flex flex-col gap-0.5 rounded-xl px-3 py-2 ${item.bg} ${item.shadow} shadow-md`}>
      <span className={`font-bold uppercase tracking-wide text-sm leading-tight ${item.text}`}>
        {item.name}
      </span>
      <div className="flex items-center justify-between">
        <span className={`text-xs font-medium opacity-75 ${item.text}`}>
          {formatChance(item.chance)}
        </span>
        <span className={`text-xs font-black ${item.text}`}>
          ×{item.multiplier}
        </span>
      </div>
    </div>
  )
}

export default function VariantList() {
  const [open, setOpen] = useState(false)

  return (
    <div
      className={`fixed top-0 right-0 h-full flex transition-transform duration-300 z-50 ${
        open ? 'translate-x-0' : 'translate-x-full'
      }`}
    >
      {/* Toggle tab */}
      <button
        onClick={() => setOpen(o => !o)}
        className="absolute -left-8 top-1/2 -translate-y-1/2 w-8 h-20 bg-gray-700 hover:bg-gray-600 rounded-l-xl flex items-center justify-center text-gray-300 transition-colors"
        aria-label="Toggle variant list"
      >
        {open ? <MdChevronRight size={20} /> : <MdChevronLeft size={20} />}
      </button>

      {/* Panel */}
      <div className="w-64 h-full bg-gray-800 border-l border-gray-700 flex flex-col overflow-hidden">
        <div className="px-4 py-4 border-b border-gray-700 shrink-0">
          <h2 className="text-white font-bold uppercase tracking-widest text-sm">Variant List</h2>
        </div>

        <div className="flex-1 overflow-y-auto px-3 py-3 flex flex-col gap-4">
          {/* Dice variants */}
          <div>
            <p className="text-gray-500 text-xs uppercase tracking-widest mb-2 px-1">Dice Variants</p>
            <div className="flex flex-col gap-2">
              {VARIANTS.map(v => <Row key={v.name} item={v} />)}
            </div>
          </div>

          {/* Mega tiers */}
          <div>
            <p className="text-gray-500 text-xs uppercase tracking-widest mb-2 px-1">Mega Tiers</p>
            <div className="flex flex-col gap-2">
              {MEGA_TIERS.map(t => <Row key={t.name} item={t} />)}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
