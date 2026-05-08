import { useState } from 'react'
import { MdChevronRight, MdChevronLeft } from 'react-icons/md'
import { UPGRADES, getCost } from '../upgrades'
import { formatNumber } from '../utils/formatNumber'

function UpgradeCard({ upgrade, level, coins, onBuy, onBuyMax }) {
  const maxed = level >= upgrade.maxLevel
  const cost = getCost(upgrade, level)
  const canAfford = !maxed && coins >= cost

  return (
    <div className="bg-gray-700 rounded-xl p-3 flex flex-col gap-2">
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="text-white font-bold text-sm">{upgrade.name}</p>
          <p className="text-gray-400 text-xs leading-snug">{upgrade.description}</p>
        </div>
        <span className="text-gray-500 text-xs shrink-0">
          {level}/{upgrade.maxLevel}
        </span>
      </div>

      <div className="flex items-center justify-between gap-2">
        <span className="text-yellow-300 text-sm font-bold">
          {upgrade.format(level)}
        </span>
        <div className="flex gap-1">
          <button
            onClick={onBuy}
            disabled={!canAfford}
            className={`px-2 py-1 rounded-lg text-xs font-bold transition-colors ${
              maxed
                ? 'bg-gray-600 text-gray-500 cursor-not-allowed'
                : canAfford
                ? 'bg-yellow-400 hover:bg-yellow-300 text-gray-900 cursor-pointer'
                : 'bg-gray-600 text-gray-500 cursor-not-allowed'
            }`}
          >
            {maxed ? 'MAX' : `${formatNumber(cost)} coins`}
          </button>
          {!maxed && (
            <button
              onClick={onBuyMax}
              disabled={!canAfford}
              className={`px-2 py-1 rounded-lg text-xs font-bold transition-colors ${
                canAfford
                  ? 'bg-yellow-600 hover:bg-yellow-500 text-white cursor-pointer'
                  : 'bg-gray-600 text-gray-500 cursor-not-allowed'
              }`}
            >
              Max
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

export default function UpgradePanel({ coins, levels, onBuy, onBuyMax }) {
  const [open, setOpen] = useState(false)

  return (
    <div
      className={`fixed top-0 left-0 h-full flex transition-transform duration-300 z-50 ${
        open ? 'translate-x-0' : '-translate-x-full'
      }`}
    >
      {/* Panel */}
      <div className="w-64 h-full bg-gray-800 border-r border-gray-700 flex flex-col overflow-hidden">
        <div className="px-4 py-4 border-b border-gray-700 shrink-0">
          <h2 className="text-white font-bold uppercase tracking-widest text-sm">Upgrades</h2>
        </div>

        <div className="flex-1 overflow-y-auto px-3 py-3 flex flex-col gap-3">
          {UPGRADES.map(u => (
            <UpgradeCard
              key={u.id}
              upgrade={u}
              level={levels[u.id] ?? 0}
              coins={coins}
              onBuy={() => onBuy(u.id)}
              onBuyMax={() => onBuyMax(u.id)}
            />
          ))}
        </div>
      </div>

      {/* Toggle tab */}
      <button
        onClick={() => setOpen(o => !o)}
        className="absolute -right-8 top-1/2 -translate-y-1/2 w-8 h-20 bg-gray-700 hover:bg-gray-600 rounded-r-xl flex items-center justify-center text-gray-300 transition-colors"
        aria-label="Toggle upgrades"
      >
        {open ? <MdChevronLeft size={20} /> : <MdChevronRight size={20} />}
      </button>
    </div>
  )
}
