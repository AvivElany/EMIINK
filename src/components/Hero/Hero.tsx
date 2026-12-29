import { contact } from '../../config.ts'
import { heroCaption, heroPicture } from '../../data/content.ts'
import PictureSlot from '../PictureSlot/PictureSlot.tsx'
import './Hero.css'

export default function Hero() {
  return (
    <section id="top" className="hero halftone">
      <div className="wrap hero-inner">
        <div className="hero-copy">
          <p className="hero-tag">בינתיים, באזור רחובות...</p>
          <h1>
            לכל אחד
            <br />
            יש גיבור‑על.
            <br />
            <span>שלך יהיה על העור.</span>
          </h1>
          <p className="hero-lead">
            קעקועים בסגנון קומיקס: גיבורי-על, נבלים, פריימים מהחוברות, ועיצובים מקוריים בהשראתם. קווים חדים, צבע
            שמתפוצץ, והרבה אהבה לז'אנר.
          </p>
          <div className="hero-actions">
            <a href={contact.whatsappUrl} className="btn-pill btn-ink">
              דברו איתי בוואטסאפ
            </a>
            <a href="#gallery" className="btn-pill btn-paper hero-secondary">
              לראות עבודות
            </a>
          </div>
        </div>

        <div className="hero-art">
          <div className="hero-frame">
            <PictureSlot className="hero-picture" {...heroPicture} />
            <p className="hero-caption">{heroCaption}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
