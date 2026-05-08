import { formatNumber } from '../utils/formatNumber'

export default function XPBar({ level, currentXP, neededXP, progress, prestigePoints, coins, onPrestige }) {
  const ppGain = coins < 1000 ? 0 : coins / 317.4
  const canPrestige = coins >= 1000

  return (
    <div className="w-full flex items-center gap-4 px-6 py-2 bg-gray-800 border-b border-gray-700 shrink-0">
      {/* Level badge */}
      <div className="shrink-0 flex flex-col items-center">
        <span className="text-gray-400 text-xs uppercase tracking-widest leading-none">Level</span>
        <span className="text-white font-black text-xl leading-tight">{level}</span>
      </div>

      {/* XP bar */}
      <div className="flex-1 flex flex-col gap-1">
        <div className="w-full h-3 bg-gray-700 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full transition-all duration-500"
            style={{ width: `${Math.min(progress * 100, 100)}%` }}
          />
        </div>
        <div className="flex justify-between">
          <span className="text-gray-500 text-xs">{formatNumber(currentXP)} / {formatNumber(neededXP)} XP</span>
          {prestigePoints > 0 && (
            <span className="text-purple-400 text-xs font-bold">{formatNumber(prestigePoints)} PP total</span>
          )}
        </div>
      </div>

      {/* Prestige button */}
      <button
        onClick={onPrestige}
        disabled={!canPrestige}
        title={canPrestige ? `Gain ${formatNumber(ppGain)} PP` : 'Need 1,000 coins to prestige'}
        className={`shrink-0 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
          canPrestige
            ? 'bg-purple-600 hover:bg-purple-500 text-white cursor-pointer'
            : 'bg-gray-700 text-gray-500 cursor-not-allowed'
        }`}
      >
        Prestige
        {canPrestige && (
          <span className="block text-purple-200 font-normal">+{formatNumber(ppGain)} PP</span>
        )}
      </button>
    </div>
  )
}
