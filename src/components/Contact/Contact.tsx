import { motion } from 'motion/react'
import { Link } from 'react-router'
import { contact } from '../../config.ts'
import './Contact.css'

const burstPoints =
  '100,0 118,24 152,6 146,38 196,36 162,58 200,84 150,82 160,116 120,96 100,120 80,96 40,116 50,82 0,84 38,58 4,36 54,38 48,6 82,24'

export default function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="wrap contact-inner">
        {/* "פופ" חד-פעמי כשהפיצוץ מגיע למסך */}
        <motion.div
          className="burst"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ type: 'spring', duration: 0.5, bounce: 0.3 }}
        >
          <svg viewBox="0 0 200 120" preserveAspectRatio="none" aria-hidden="true">
            <polygon points={burstPoints} vectorEffect="non-scaling-stroke" />
          </svg>
          <h2  lang="he" className="contact-title">
            נו, מה?
            <br />
            מקעקעים??!
          </h2>
        </motion.div>

        <p className="contact-lead">שלחו הודעה עם הדמות או הרעיון, ונקבע ייעוץ. מבטיחה לענות מהר.</p>

        <div className="contact-actions">
          <a href={contact.whatsappUrl} className="btn-pill btn-accent" target="_blank" rel="noopener noreferrer">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 21l2.1-5.5A8.4 8.4 0 1 1 21 11.5z" />
            </svg>
            {contact.whatsappLabel}
          </a>
          <a href={contact.instagramUrl} className="btn-pill btn-paper contact-instagram" target="_blank" rel="noopener noreferrer">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="0.6" />
            </svg>
            <span lang="en" dir="ltr">
              {contact.instagramHandle}
            </span>
          </a>
        </div>

        {/* הודעה לפי סעיף 11 לחוק הגנת הפרטיות */}
        <p className="contact-privacy">
          הפנייה היא מרצונך בלבד. הפרטים שיישלחו ישמשו למענה, לעיצוב ולתיאום תור. <Link to="/privacy">מדיניות הפרטיות</Link>
        </p>

        <p className="contact-address">{contact.address}, אזור רחובות · בתיאום מראש</p>
      </div>
    </section>
  )
}
