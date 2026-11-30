import styles from './LightsFrame.module.css'

// Must be divisible by 3 (three colors alternate), so the pattern closes seamlessly.
const SLOTS = 51
const DASH = '0.001 2.999' // one dot per 3 slots; each layer is shifted by one slot


function Layer({ className, offset, radius }) {
  const common = {
    x: 0,
    y: 0,
    width: '100%',
    height: '100%',
    rx: radius,
    pathLength: SLOTS,
    strokeDasharray: DASH,
    strokeDashoffset: offset,
  }
  return (
    <g className={className} fill="none" strokeLinecap="round">
      <rect {...common} className={styles.halo} />
      <rect {...common} className={styles.rim} />
      <rect {...common} className={styles.bulb} />
    </g>
  )
}

export default function LightsFrame({ radius = 13 }) {
  return (
    <svg className={styles.lights} aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
      <Layer className={styles.red} offset={0} radius={radius} />
      <Layer className={styles.green} offset={-1} radius={radius} />
      <Layer className={styles.gold} offset={-2} radius={radius} />
    </svg>
  )
}