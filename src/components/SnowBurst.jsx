import { useMemo } from 'react'
import styles from './SnowBurst.module.css'

const COUNT = 300

// Each time `burstKey` changes, a fresh batch of flakes falls once.
export default function SnowBurst({ burstKey }) {
  const flakes = useMemo(
    () =>
      Array.from({ length: COUNT }, (_, i) => {
        const depth = Math.random()          // 0 = far and small, 1 = near and big
        return {
          id: i,
          left: Math.random() * 100,         // % across the screen
          size: 3 + depth * 9,               // 3 to 12px
          delay: Math.random() * 500,        // ms
          duration: 1800 - depth * 700,      // bigger flakes fall faster
          drift: (Math.random() - 0.5) * 70, // px sideways
          peak: 0.45 + depth * 0.55,         // small flakes are fainter
        }
      }),
    [burstKey]
  )

  if (!burstKey) return null

  return (
    <div className={styles.burst} key={burstKey} aria-hidden="true">
      {flakes.map(f => (
        <span
          key={f.id}
          className={styles.flake}
          style={{
            left: `${f.left}%`,
            width: f.size,
            height: f.size,
            animationDelay: `${f.delay}ms`,
            animationDuration: `${f.duration}ms`,
            '--drift': `${f.drift}px`,
            '--peak': f.peak,
          }}
        />
      ))}
    </div>
  )
}