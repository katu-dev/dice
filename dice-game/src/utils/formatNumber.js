const TIERS = [
  { value: 1e63,  suffix: 'Vg'  },  // vigintillion
  { value: 1e60,  suffix: 'Ndc' },  // novemdecillion
  { value: 1e57,  suffix: 'Odc' },  // octodecillion
  { value: 1e54,  suffix: 'Spdc'},  // septendecillion
  { value: 1e51,  suffix: 'Sxdc'},  // sexdecillion
  { value: 1e48,  suffix: 'Qndc'},  // quindecillion
  { value: 1e45,  suffix: 'Qddc'},  // quattuordecillion
  { value: 1e42,  suffix: 'Tdc' },  // tredecillion
  { value: 1e39,  suffix: 'Ddc' },  // duodecillion
  { value: 1e36,  suffix: 'Udc' },  // undecillion
  { value: 1e33,  suffix: 'De'  },  // decillion
  { value: 1e30,  suffix: 'No'  },  // nonillion
  { value: 1e27,  suffix: 'Oc'  },  // octillion
  { value: 1e24,  suffix: 'Sp'  },  // septillion
  { value: 1e21,  suffix: 'Sx'  },  // sextillion
  { value: 1e18,  suffix: 'Qn'  },  // quintillion
  { value: 1e15,  suffix: 'Qd'  },  // quadrillion
  { value: 1e12,  suffix: 'T'   },  // trillion
  { value: 1e9,   suffix: 'B'   },  // billion
  { value: 1e6,   suffix: 'M'   },  // million
  { value: 1e3,   suffix: 'K'   },  // thousand
]

export function formatNumber(n) {
  if (n === null || n === undefined) return '0'
  const abs = Math.abs(n)
  for (const { value, suffix } of TIERS) {
    if (abs >= value) {
      const divided = n / value
      const formatted = parseFloat(divided.toFixed(2))
      return `${formatted}${suffix}`
    }
  }
  return parseFloat(n.toFixed(1)).toString()
}
