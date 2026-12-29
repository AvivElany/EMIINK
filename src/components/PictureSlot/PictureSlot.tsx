import type { Picture } from '../../interfaces/content.ts'
import './PictureSlot.css'

interface Props extends Picture {
  className?: string
}

// מציג תמונה אם יש, אחרת ריבוע עם תיאור של מה שיבוא כאן
export default function PictureSlot({ src, alt, label, className = '' }: Props) {
  if (src) return <img className={`picture-slot ${className}`} src={src} alt={alt ?? label} />
  return <div className={`picture-slot ${className}`}>{label}</div>
}
