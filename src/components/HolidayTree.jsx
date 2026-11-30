import styles from './HolidayTree.module.css'

export default function HolidayTree() {
  return (
    <svg
      className={styles.tree}
      viewBox="0 0 100 124"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* trunk */}
      <rect className={styles.trunk} x="44" y="106" width="12" height="14" rx="2" />

      {/* tiers, bottom to top so each overlaps the one below */}
      <polygon className={styles.tier3} points="50,54 88,106 12,106" />
      <polygon className={styles.tier2} points="50,32 80,76 20,76" />
      <polygon className={styles.tier1} points="50,14 72,50 28,50" />

      {/* ornaments */}
      <circle className={styles.red}  cx="42" cy="62" r="3.2" />
      <circle className={styles.gold} cx="60" cy="70" r="3.2" />
      <circle className={styles.red}  cx="36" cy="92" r="3.2" />
      <circle className={styles.gold} cx="52" cy="84" r="3.2" />
      <circle className={styles.red}  cx="68" cy="98" r="3.2" />
      <circle className={styles.gold} cx="46" cy="38" r="2.8" />

      {/* star */}
      <polygon
        className={styles.star}
        points="50,1 52.2,6.9 58.6,7.2 53.6,11.2 55.3,17.3 50,13.8 44.7,17.3 46.4,11.2 41.4,7.2 47.8,6.9"
      />
    </svg>
  )
}