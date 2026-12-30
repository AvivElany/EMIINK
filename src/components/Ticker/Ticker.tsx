import { tickerWords } from '../../data/content.ts'
import './Ticker.css'

// המילים חוזרות כדי שכל קבוצה תהיה רחבה יותר מהמסך
const words = [...tickerWords, ...tickerWords, ...tickerWords]

export default function Ticker() {
  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker-track">
        {/* שתי קבוצות זהות ליצירת לולאה ללא תפר */}
        {[0, 1].map((group) => (
          <div key={group} className="ticker-group">
            {words.map((word, index) => (
              <span key={index}>
                {word}
                <span className="ticker-star text-accent">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
