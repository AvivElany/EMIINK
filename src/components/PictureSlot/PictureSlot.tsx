import { motion } from 'motion/react'
import { slideIn } from '../../hooks/slideIn.ts'
import type { Picture } from '../../interfaces/content.ts'
import './PictureSlot.css'

interface Props extends Picture {
  className?: string
  slide?: number // מקום בסדר הכניסה; בלי ערך אין אנימציה
}

// מציג תמונה אם יש, אחרת ריבוע עם תיאור של מה שיבוא כאן
export default function PictureSlot({ src, alt, label, className = '', slide }: Props) {
  const animation = slide === undefined ? {} : slideIn(slide)
  if (src) return <motion.img {...animation} className={`picture-slot ${className}`} src={src} alt={alt ?? label} />
  return (
    <motion.div {...animation} className={`picture-slot ${className}`}>
      {label}
    </motion.div>
  )
}
