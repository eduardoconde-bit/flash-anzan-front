import { useState } from 'react'
import { AccessStats, Progress } from '../components/Progress'
import { Panel } from '../components/Panel'
import type { Screen } from '../types'

type StudentHomePageProps = {
  navigate: (screen: Screen) => void
}

export function StudentHomePage({ navigate }: StudentHomePageProps) {
  const [expanded, setExpanded] = useState<string | null>(null)

  return (
    <Panel className="student-home">
      <Progress />
      <AccessStats />
      <div className="accordion-list">
        {['1 dígito', '2 dígitos', '3 dígitos', '4 dígitos', '5 dígitos', '6 dígitos'].map((label, index) => (
          <div className={`accordion-item${expanded === label ? ' is-open' : ''}`} key={label}>
            <button className="accordion-trigger" onClick={() => setExpanded(expanded === label ? null : label)} aria-expanded={expanded === label}>
              <span className="accordion-square" />{label}<span className="chevron">⌄</span>
            </button>
            {expanded === label && <PhasePreview digits={index + 1} onSelect={() => navigate('phases')} />}
          </div>
        ))}
        <button className="accordion-trigger" onClick={() => navigate('levels')}><span className="accordion-square" />Níveis<span className="chevron">›</span></button>
        <button className="accordion-trigger" onClick={() => navigate('training')}><span className="accordion-square" />Treino Personalizado<span className="chevron">›</span></button>
      </div>
    </Panel>
  )
}

function PhasePreview({ digits, onSelect }: { digits: number; onSelect: () => void }) {
  return (
    <div className="phase-preview">
      <div className="phase-number-grid">
        {Array.from({ length: 8 }, (_, index) => (
          <button key={index} onClick={onSelect}>{index + 1 + digits * 7}</button>
        ))}
      </div>
      <button className="text-button" onClick={onSelect}>Ver todas as fases <span aria-hidden="true">→</span></button>
    </div>
  )
}
