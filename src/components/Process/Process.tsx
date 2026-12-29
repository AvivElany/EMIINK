import { processSteps } from '../../data/content.ts'
import './Process.css'

export default function Process() {
  return (
    <section id="process" className="process">
      <div className="wrap process-inner">
        <h2 className="section-title">איך זה עובד</h2>
        <div className="process-list">
          {processSteps.map((step, index) => (
            <div key={step.title} className="step">
              <span className="step-badge">פרק {index + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
