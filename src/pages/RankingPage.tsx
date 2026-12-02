import { useState } from 'react'
import { Panel, SectionTitle } from '../components/Panel'

const rankingRows = [
  { place: 1, name: 'Sophia Soares', score: '1.015', flag: '🇧🇷' },
  { place: 2, name: 'Gabriel', score: '902', flag: '🇺🇸' },
  { place: 3, name: 'Pedro', score: '853', flag: '🇧🇷' },
  { place: 4, name: 'Eva', score: '853', flag: '🇧🇷' },
  { place: 5, name: 'João', score: '687', flag: '🇧🇷' },
  { place: 10, name: 'Felipe', score: '347', flag: '🇧🇷' },
]

export function RankingPage() {
  const [metric, setMetric] = useState('Fases concluídas')
  const [state, setState] = useState('Todos os estados')
  const metrics = ['Fases concluídas', 'Níveis', 'Tentativas', 'Login consecutivo', 'Total de acesso']

  return (
    <Panel className="ranking-panel">
      <SectionTitle icon="▮">Ranking</SectionTitle>
      <div className="ranking-toolbar">
        <div className="ranking-tabs" role="tablist" aria-label="Ordenar ranking">
          {metrics.map((item) => <button key={item} role="tab" aria-selected={metric === item} className={metric === item ? 'selected' : ''} onClick={() => setMetric(item)}>{item}</button>)}
        </div>
        <label className="select-pill"><span className="sr-only">Filtrar por estado</span>
          <select value={state} onChange={(event) => setState(event.target.value)}>
            <option>Todos os estados</option><option>Pará</option><option>Rio de Janeiro</option><option>Goiás</option>
          </select>
          <span aria-hidden="true">⌕</span>
        </label>
      </div>
      <div className="ranking-list">
        {rankingRows.slice(0, 5).map((row, index) => (
          <div className="ranking-row" key={row.place}>
            <strong className={`rank-place rank-${index + 1}`}>{index < 3 ? '♛' : row.place}</strong>
            <span className="rank-avatar" />
            <span className="rank-name">{row.name}</span>
            <span className="rank-score">{row.score}</span>
            <span className="rank-flag" aria-label="Brasil">{row.flag}</span>
          </div>
        ))}
        <div className="ranking-ellipsis">·····</div>
        <div className="ranking-row">
          <strong className="rank-place">{rankingRows[5].place}</strong><span className="rank-avatar" />
          <span className="rank-name">{rankingRows[5].name}</span><span className="rank-score">{rankingRows[5].score}</span><span className="rank-flag">🇧🇷</span>
        </div>
        <p className="your-position">Sua posição</p>
        <div className="ranking-row your-row">
          <strong className="rank-place">158</strong><span className="rank-avatar" /><span className="rank-name">Roberto</span><span className="rank-score">17</span><span className="rank-flag">🇧🇷</span>
        </div>
      </div>
    </Panel>
  )
}
