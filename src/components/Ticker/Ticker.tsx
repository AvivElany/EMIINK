import { useState } from 'react'
import { tickerWords } from '../../data/content.ts'
import './Ticker.css'

// המילים חוזרות כדי שכל קבוצה תהיה רחבה יותר מהמסך
const words = [...tickerWords, ...tickerWords, ...tickerWords]

export default function Ticker() {
  const [paused, setPaused] = useState(false)

  return (
    <div className={paused ? 'ticker is-paused' : 'ticker'}>
      <div className="ticker-viewport" aria-hidden="true">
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
      {/* עצירה גם במגע ובמקלדת */}
      <button
        type="button"
        className="ticker-toggle"
        aria-label="עצירת השורה הרצה"
        aria-pressed={paused}
        onClick={() => setPaused((value) => !value)}
      >
        <span aria-hidden="true">{paused ? '▶\uFE0E' : '❚❚'}</span>
      </button>
    </div>
  )
}
