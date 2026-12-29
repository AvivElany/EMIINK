import { navLinks } from '../../data/content.ts'
import './Header.css'

export default function Header() {
  return (
    <header className="header">
      <div className="wrap header-bar">
        <a href="#top" className="logo" aria-label="Emiink – חזרה לראש הדף">
          EMI<span className="text-accent">INK</span>
        </a>
        <nav className="header-nav" aria-label="ניווט ראשי">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
        <a href="#contact" className="btn-pill btn-accent header-cta">
          לקביעת תור
        </a>
      </div>
    </header>
  )
}
