import { useEffect, useState, useRef } from 'react'
import { VARIANT_MAP, MEGA_TIER_MAP, getScore } from '../variants'
import { formatNumber } from '../utils/formatNumber'

export default function Dice({ rollId, value, rolling, variant, megaTier, megaFinalValue, size = 160, simpleMode = false }) {
  const [displayValue, setDisplayValue] = useState(value)
  const [megaActive, setMegaActive] = useState(false)
  const animFrameRef = useRef(null)
  const delayRef = useRef(null)

  useEffect(() => {
    setDisplayValue(value)
    setMegaActive(false)
    cancelAnimationFrame(animFrameRef.current)
    clearTimeout(delayRef.current)

    if (megaTier && megaFinalValue != null) {
      const start = value
      const end = megaFinalValue
      const duration = 600

      delayRef.current = setTimeout(() => {
        setMegaActive(true)

        const startTime = performance.now()
        function tick(now) {
          const elapsed = now - startTime
          const progress = Math.min(elapsed / duration, 1)
          const eased = 1 - Math.pow(1 - progress, 3)
          setDisplayValue(Math.round(start + (end - start) * eased))
          if (progress < 1) {
            animFrameRef.current = requestAnimationFrame(tick)
          }
        }
        animFrameRef.current = requestAnimationFrame(tick)
      }, 1000)
    }

    return () => {
      clearTimeout(delayRef.current)
      cancelAnimationFrame(animFrameRef.current)
    }
  }, [rollId])

  const isMegaVisible = !!megaTier && megaActive
  const tier = megaTier ? MEGA_TIER_MAP[megaTier] : null
  const v = VARIANT_MAP[variant] ?? VARIANT_MAP['basic']
  const score = getScore(value, variant, megaTier, megaFinalValue)

  const fontSize = Math.round(size * 0.44)
  const scoreFontSize = Math.round(size * 0.14)
  const labelFontSize = Math.round(size * 0.11)
  const showLabels = !simpleMode && size >= 80

  // Label: e.g. "mega silver", "giga basic", "basic"
  const label = isMegaVisible
    ? `${tier.name} ${variant}`
    : variant

  // Background: when mega is active use tier style, otherwise variant style
  const bgClass = isMegaVisible
    ? `${tier.bg} ${tier.shadow}`
    : `${v.bg} ${v.shadow}`

  const textClass = isMegaVisible ? tier.text : v.text

  return (
    <div
      className={`flex flex-col items-center justify-center rounded-2xl shadow-2xl transition-all duration-300 ${
        rolling ? 'opacity-60' : 'opacity-100'
      } ${bgClass}`}
      style={{
        width: size,
        height: size,
        transform: rolling ? 'scale(0.9)' : isMegaVisible ? 'scale(1.2)' : 'scale(1)',
      }}
    >
      {showLabels && (
        <span
          className={`font-semibold uppercase tracking-widest opacity-70 ${textClass}`}
          style={{ fontSize: labelFontSize }}
        >
          {label}
        </span>
      )}

      <span
        className={`font-black select-none transition-colors duration-300 leading-none ${textClass}`}
        style={{ fontSize }}
      >
        {displayValue}
      </span>

      {showLabels && (
        <span
          className={`font-bold opacity-80 ${textClass}`}
          style={{ fontSize: scoreFontSize }}
        >
          {formatNumber(score)}
        </span>
      )}
    </div>
  )
}
