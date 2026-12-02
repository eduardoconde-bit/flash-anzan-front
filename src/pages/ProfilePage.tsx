import { Panel, SectionTitle } from '../components/Panel'
import { TextField } from '../components/TextField'

type ProfilePageProps = {
  onSave: () => void
}

export function ProfilePage({ onSave }: ProfilePageProps) {
  return (
    <Panel className="profile-panel">
      <SectionTitle>Editar Perfil</SectionTitle>
      <div className="profile-layout">
        <div className="profile-left">
          <div className="photo-card"><button className="camera-button" aria-label="Alterar foto">◎</button><span>Sophia Soares</span></div>
          <fieldset className="form-card">
            <legend>Informações Pessoais</legend>
            <TextField label="Nome" defaultValue="Sophia Soares" />
            <TextField label="E-mail" defaultValue="sophia@gmail.com" type="email" />
            <TextField label="Telefone (WhatsApp)" defaultValue="(91) 99999-9999" />
            <TextField label="Nascimento" defaultValue="12/08/2010" />
          </fieldset>
        </div>
        <div className="profile-right">
          <fieldset className="form-card address-card">
            <legend>Endereço</legend>
            <div className="address-grid">
              <TextField label="CEP" defaultValue="66000-000" /><TextField label="Endereço" className="span-3" defaultValue="Rua das Flores" />
              <TextField label="Número" defaultValue="120" /><TextField label="Complemento" defaultValue="Apto 2" /><TextField label="Bairro" defaultValue="Centro" />
              <TextField label="Cidade" defaultValue="Belém" /><TextField label="Estado" defaultValue="PA" /><TextField label="País" defaultValue="Brasil" />
            </div>
          </fieldset>
          <fieldset className="form-card password-card">
            <legend>Senha</legend>
            <TextField label="Digite nova senha" type="password" />
            <TextField label="Novamente a mesma senha" type="password" />
          </fieldset>
          <button className="primary-button" onClick={onSave}>Salvar Alterações</button>
        </div>
      </div>
    </Panel>
  )
}
