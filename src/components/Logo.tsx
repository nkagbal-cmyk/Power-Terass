import { Link } from 'react-router-dom'

export function Logo({ onClick }: { onClick?: () => void }) {
  return (
    <Link to="/" className="brand" aria-label="Power Terass — Accueil" onClick={onClick}>
      <img className="brand-mark" src="/logo-mark.svg" alt="" width="62" height="35" />
      <span className="brand-word">
        <span className="brand-name">
          POWER <em>TERASS</em>
        </span>
        <span className="brand-sub">Terrassement · VRD · Engins</span>
      </span>
    </Link>
  )
}
