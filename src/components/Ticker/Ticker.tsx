import { tickerWords } from '../../data/content.ts'
import './Ticker.css'

// המילים חוזרות כדי למלא את כל רוחב המסך
const words = [...tickerWords, ...tickerWords.slice(0, 4)]

export default function Ticker() {
  return (
    <div className="ticker" aria-hidden="true">
      {words.map((word, index) => (
        <span key={index}>
          {index > 0 && <span className="text-accent"> ✦ </span>}
          {word}
        </span>
      ))}
    </div>
  )
}
