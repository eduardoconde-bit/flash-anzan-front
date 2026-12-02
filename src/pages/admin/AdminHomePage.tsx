import { Panel } from '../../components/Panel'
import type { Screen } from '../../types'

type AdminHomePageProps = {
  navigate: (screen: Screen) => void
}

const adminTiles: { label: string; icon: string; screen: Screen }[] = [
  { label: 'Alunos', icon: '👤', screen: 'admin-students' },
  { label: 'Cadastrar', icon: '👤+', screen: 'admin-register' },
  { label: 'Mensagem', icon: '✉', screen: 'admin-message' },
  { label: 'Produto', icon: '📦', screen: 'admin-product' },
]

export function AdminHomePage({ navigate }: AdminHomePageProps) {
  return (
    <Panel className="admin-home">
      <div className="admin-tile-grid">
        {adminTiles.map((tile) => (
          <button key={tile.label} className="admin-tile" onClick={() => navigate(tile.screen)}>
            <span aria-hidden="true">{tile.icon}</span>{tile.label}
          </button>
        ))}
      </div>
    </Panel>
  )
}
