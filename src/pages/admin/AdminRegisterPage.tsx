import { Panel, SectionTitle } from '../../components/Panel'
import { AddressFields, PasswordFields, PersonalFields } from './RegistrationFields'

type AdminRegisterPageProps = {
  notify: (message: string) => void
}

export function AdminRegisterPage({ notify }: AdminRegisterPageProps) {
  return (
    <Panel className="profile-panel admin-register">
      <SectionTitle icon="👤">Cadastrar Aluno</SectionTitle>
      <div className="profile-layout">
        <div className="profile-left">
          <div className="photo-card"><button className="camera-button" aria-label="Adicionar foto">◎</button><span>Sophia Soares</span></div>
          <PersonalFields />
        </div>
        <div className="profile-right">
          <AddressFields />
          <PasswordFields />
          <button className="primary-button" onClick={() => notify('Cadastro de demonstração concluído.')}>Cadastrar Aluno</button>
        </div>
      </div>
    </Panel>
  )
}
