import { Link } from 'react-router'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-bar">
        <span>© Emiink</span>
        <nav aria-label="מידע משפטי">
          <Link to="/accessibility">הצהרת נגישות</Link>
          <Link to="/privacy">מדיניות פרטיות</Link>
        </nav>
      </div>
    </footer>
  )
}
