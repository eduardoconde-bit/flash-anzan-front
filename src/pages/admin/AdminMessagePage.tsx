import type { FormEvent } from 'react'
import { Panel, SectionTitle } from '../../components/Panel'
import { TextField } from '../../components/TextField'

type AdminMessagePageProps = {
  notify: (message: string) => void
}

export function AdminMessagePage({ notify }: AdminMessagePageProps) {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    notify('Mensagem de demonstração enviada.')
  }

  return (
    <Panel className="admin-message">
      <SectionTitle icon="✉">Mensagem</SectionTitle>
      <form className="admin-message-form" onSubmit={handleSubmit}>
        <TextField label="Assunto" />
        <label className="field"><span>Mensagem</span><textarea rows={5} /></label>
        <TextField label="Link" />
        <label className="upload-card">
          <span>Imagem</span>
          <input type="file" accept="image/jpeg,image/png" />
          <span className="camera-button">◎</span>
          <small>JPEG, PNG</small>
        </label>
        <button className="primary-button" type="submit">Enviar Mensagem</button>
      </form>
    </Panel>
  )
}
