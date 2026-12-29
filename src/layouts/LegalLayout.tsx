import { Link, Outlet, useLocation } from 'react-router'
import './LegalLayout.css'

export default function LegalLayout() {
  const { pathname } = useLocation()
  const other =
    pathname === '/privacy'
      ? { to: '/accessibility', label: 'הצהרת נגישות' }
      : { to: '/privacy', label: 'מדיניות פרטיות' }

  return (
    <div className="legal">
      <a className="skip-link" href="#main">
        דלג לתוכן הראשי
      </a>
      <header className="legal-header">
        <div className="legal-bar">
          <Link to="/" className="legal-logo" aria-label="Emiink – חזרה לדף הבית">
            Emi<span>ink</span>
          </Link>
          <Link to="/" className="legal-back">
            חזרה לדף הבית
          </Link>
        </div>
      </header>

      <main id="main" className="legal-main">
        <Outlet />
      </main>

      <footer className="legal-footer">
        <div className="legal-bar">
          <span>© Emiink</span>
          <nav aria-label="מידע משפטי">
            <Link to="/">דף הבית</Link>
            <Link to={other.to}>{other.label}</Link>
          </nav>
        </div>
      </footer>
    </div>
  )
}
