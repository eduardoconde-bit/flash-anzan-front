import { Panel, SectionTitle } from '../components/Panel'

export function MessagesPage() {
  return (
    <Panel className="messages-panel">
      <SectionTitle icon="✉">Mensagens</SectionTitle>
      <div className="message-card">
        <div className="message-card-icon">✉</div>
        <div><h2>Atualize seus dados cadastrais</h2><p>E comece a fazer os desafios.</p><small>Hoje</small></div>
      </div>
      <div className="message-card">
        <div className="message-card-icon">✉</div>
        <div><h2>Inscrições abertas para turma on-line.</h2><p><a href="https://meusoroban.com.br">https://meusoroban.com.br</a></p><small>Ontem</small></div>
      </div>
    </Panel>
  )
}
