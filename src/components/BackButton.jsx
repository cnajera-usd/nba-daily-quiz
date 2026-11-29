import { Link } from 'react-router-dom'
import styles from './BackButton.module.css'

export default function BackButton({ to = '/', label = 'Home' }) {
  return (
    <Link to={to} className={styles.back} aria-label={`Back to ${label}`}>
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M15 18l-6-6 6-6" />
      </svg>
      <span>{label}</span>
    </Link>
  )
}