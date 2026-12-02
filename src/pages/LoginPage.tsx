import type { FormEvent } from 'react'
import { BrandMark } from '../components/BrandMark'

type LoginPageProps = {
  onLogin: () => void
  onAdmin: () => void
}

export function LoginPage({ onLogin, onAdmin }: LoginPageProps) {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    onLogin()
  }

  return (
    <main className="login-shell">
      <header className="login-topbar"><strong>Flash Anzan</strong></header>
      <section className="login-card">
        <div className="login-brand">
          <BrandMark large />
          <div className="login-brand-name">meu<br />soroban</div>
        </div>
        <form className="login-form" onSubmit={handleSubmit}>
          <label className="field">
            <span>E-mail</span>
            <input type="email" autoComplete="email" required />
          </label>
          <label className="field">
            <span>Senha</span>
            <input type="password" autoComplete="current-password" required />
          </label>
          <button className="primary-button login-submit" type="submit">Entrar</button>
          <button className="text-button login-demo" type="button" onClick={onLogin}>Ver demonstração</button>
          <button className="text-button login-admin" type="button" onClick={onAdmin}>Acesso administrativo</button>
        </form>
      </section>
      <footer className="login-footer">
        Todos os direitos reservados - Meu Soroban<br />
        contato@meusoroban.com.br
      </footer>
    </main>
  )
}
