import { motion } from 'motion/react'
import { slideIn } from '../../hooks/slideIn.ts'
import { flashDesigns } from '../../data/content.ts'
import PictureSlot from '../PictureSlot/PictureSlot.tsx'
import './Flash.css'

export default function Flash() {
  return (
    <section id="flash" className="flash halftone">
      <div className="wrap flash-inner">
        <div className="flash-head">
          <h2 className="section-title">פלאשים זמינים</h2>
          <p>עיצובים מוכנים שמחכים לגיבור/ה הנכון/ה. ראית משהו שעושה לך את זה? תשלחו הודעה עם שם העיצוב.</p>
        </div>

        <div className="flash-list">
          {flashDesigns.map(({ name, price, tilt, ...picture }, index) => (
            <motion.article key={picture.label} className="flash-card" style={{ rotate: tilt }} {...slideIn(index)}>
              <PictureSlot className="flash-picture" {...picture} />
              <div className="flash-info">
                <span>{name}</span>
                <span>{price} ₪</span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
