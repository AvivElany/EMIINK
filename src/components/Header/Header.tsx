import { useRef, useState } from 'react'
import { navLinks } from '../../data/content.ts'
import './Header.css'

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)
  const toggleRef = useRef<HTMLButtonElement>(null)

  const handleEscape = (key: string) => {
    if (key !== 'Escape' || !menuOpen) return
    closeMenu()
    toggleRef.current?.focus()
  }

  return (
    <header className="header" onKeyDown={(e) => handleEscape(e.key)}>
      <div className="wrap header-bar">
        <a href="#top" className="logo" aria-label="Emiink – חזרה לראש הדף" onClick={closeMenu}>
          EMI<span className="text-accent">INK</span>
        </a>
        {/* כפתור התפריט - מוצג רק במובייל */}
        <button
          type="button"
          className="header-toggle"
          ref={toggleRef}
          aria-label="תפריט"
          aria-expanded={menuOpen}
          aria-controls="header-nav"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="header-toggle-icon" aria-hidden="true" />
        </button>
        <nav id="header-nav" className={menuOpen ? 'header-nav is-open' : 'header-nav'} aria-label="ניווט ראשי">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} onClick={closeMenu}>
              {link.label}
            </a>
          ))}
        </nav>
        <a href="#contact" className="btn-pill btn-accent header-cta" onClick={closeMenu}>
          לקביעת תור
        </a>
      </div>
    </header>
  )
}
