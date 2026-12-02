import { BrandMark } from './BrandMark'
import type { Screen } from '../types'

type HeaderProps = {
  admin: boolean
  title?: string
  navigate: (screen: Screen) => void
  onLogout: () => void
}

export function Header({ admin, title, navigate, onLogout }: HeaderProps) {
  if (admin) {
    return (
      <header className="topbar admin-topbar">
        <button className="admin-brand" onClick={() => navigate('admin')} aria-label="Início do administrador">
          {title}
        </button>
      </header>
    )
  }

  return (
    <header className="topbar">
      <button className="brand-button" onClick={() => navigate('student')} aria-label="Ir para o painel">
        <BrandMark />
        <span>Flash Anzan</span>
      </button>
      <nav className="header-actions" aria-label="Atalhos">
        <button className="icon-button notification-button" onClick={() => navigate('messages')} aria-label="Mensagens, 2 novas">
          <span aria-hidden="true">✉</span><i>2</i>
        </button>
        <button className="icon-button" onClick={() => navigate('ranking')} aria-label="Ranking">▮▰</button>
        <button className="icon-button" onClick={() => navigate('settings')} aria-label="Configurações">⚙</button>
        <button className="student-identity" onClick={() => navigate('profile')} aria-label="Editar perfil de Sophia Soares">
          <span className="avatar">👩🏻‍🎓</span>
          <span className="identity-copy"><span>Sophia Soares</span><strong>9º Kyu</strong></span>
        </button>
        <button className="logout-button" onClick={onLogout} aria-label="Sair">Sair</button>
      </nav>
    </header>
  )
}
