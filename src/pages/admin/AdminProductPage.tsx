import type { FormEvent } from 'react'
import { Panel, SectionTitle } from '../../components/Panel'
import { TextField } from '../../components/TextField'

type AdminProductPageProps = {
  notify: (message: string) => void
}

export function AdminProductPage({ notify }: AdminProductPageProps) {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    notify('Produto atualizado na demonstração.')
  }

  return (
    <Panel className="admin-product">
      <SectionTitle icon="📦">Produto</SectionTitle>
      <form className="product-form" onSubmit={handleSubmit}>
        <TextField label="Nome do produto" />
        <TextField label="ID" />
        <button className="primary-button" type="submit">Atualizar produto</button>
      </form>
    </Panel>
  )
}
