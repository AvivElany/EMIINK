import { contact } from '../../config.ts'
import { gallery } from '../../data/content.ts'
import PictureSlot from '../PictureSlot/PictureSlot.tsx'
import './Gallery.css'

export default function Gallery() {
  return (
    <section id="gallery">
      <div className="wrap gallery-inner">
        <div className="gallery-head">
          <h2 className="section-title">
            הגיליון
            <br />
            <span className="text-accent">האחרון.</span>
          </h2>
          <a href={contact.instagramUrl} className="gallery-more" target="_blank" rel="noopener noreferrer">
            עוד עבודות באינסטגרם <span aria-hidden="true">←</span>
          </a>
        </div>

        <div className="gallery-grid">
          {gallery.map(({ shape, ...picture }, index) => (
            <PictureSlot key={picture.label} className={`tile tile-${shape}`} slide={index} {...picture} />
          ))}
        </div>
      </div>
    </section>
  )
}
