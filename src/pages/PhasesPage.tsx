import { useState } from 'react'
import { AccessStats, Progress } from '../components/Progress'
import { Panel } from '../components/Panel'
import type { Screen } from '../types'

type PhasesPageProps = {
  navigate: (screen: Screen) => void
}

export function PhasesPage({ navigate }: PhasesPageProps) {
  const [open, setOpen] = useState('1 dígito')

  return (
    <Panel className="phases-panel">
      <Progress />
      <AccessStats />
      <div className="accordion-list phases-accordion">
        {['1 dígito', '2 dígitos', '3 dígitos', '4 dígitos', '5 dígitos', '6 dígitos'].map((label) => (
          <div className={`accordion-item${open === label ? ' is-open' : ''}`} key={label}>
            <button className="accordion-trigger" onClick={() => setOpen(open === label ? '' : label)} aria-expanded={open === label}>
              <span className="accordion-square" />{label}<span className="chevron">⌄</span>
            </button>
            {open === label && <PhaseGrid navigate={navigate} />}
          </div>
        ))}
      </div>
    </Panel>
  )
}

function PhaseGrid({ navigate }: PhasesPageProps) {
  const numbers = [1, 2, 3, 14, 15, 16, 17, 38, 337, 338, 339, 350]

  return (
    <div className="phase-grid">
      <div className="phase-tile-grid">
        {numbers.map((number, index) => (
          <button key={`${number}-${index}`} onClick={() => navigate('training')}>{number}</button>
        ))}
      </div>
      <div className="phase-dots">······<br />······<br />······</div>
    </div>
  )
}
