import { motion } from 'motion/react'
import { slideIn } from '../../hooks/slideIn.ts'
import { aboutPicture, aboutText, facts } from '../../data/content.ts'
import PictureSlot from '../PictureSlot/PictureSlot.tsx'
import './About.css'

export default function About() {
  return (
    <section id="about">
      <div className="wrap about-inner">
        <motion.div className="about-art" {...slideIn(1)}>
          <div className="about-frame">
            <PictureSlot className="about-picture" {...aboutPicture} />
          </div>
        </motion.div>

        <div className="about-copy">
          <p className="about-tag">סיפור המקור</p>
          <h2 className="section-title">
            נעים מאוד,
            <br />
            <span className="text-accent">אני Emiink.</span>
          </h2>
          <p className="about-text">{aboutText}</p>
          <div className="about-facts">
            {facts.map((fact) => (
              <div key={fact.title} className="fact">
                <p className="fact-title">{fact.title}</p>
                <p className="fact-text">{fact.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
