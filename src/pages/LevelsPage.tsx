import { AccessStats, Progress } from '../components/Progress'
import { Panel } from '../components/Panel'
import type { Screen } from '../types'

type LevelsPageProps = {
  navigate: (screen: Screen) => void
}

const levels = [
  '20 Kyu', '19 Kyu', '18 Kyu', '17 Kyu', '16 Kyu', '15 Kyu', '14 Kyu', '13 Kyu', '12 Kyu', '11 Kyu',
  '10 Kyu', '9 Kyu', '8 Kyu', '7 Kyu', '6 Kyu', '16 Dan', '17 Dan', '18 Dan', '19 Dan', '20 Dan',
]

export function LevelsPage({ navigate }: LevelsPageProps) {
  return (
    <Panel className="levels-panel">
      <Progress />
      <AccessStats />
      <button className="accordion-trigger level-placeholder"><span className="accordion-square" />··········<span className="chevron">⌄</span></button>
      <div className="levels-card">
        <h2><span className="accordion-square" />Níveis</h2>
        <div className="level-grid">
          {levels.map((level, index) => (
            <button key={level} onClick={() => navigate('training')}>
              <strong>{level}</strong>
              <small>{index < 5 ? '1 dígito, 3 parcelas, 5 s' : '2 dígitos, 4 parcelas, 8 s'}</small>
            </button>
          ))}
        </div>
      </div>
    </Panel>
  )
}
