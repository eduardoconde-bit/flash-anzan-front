import { useState } from 'react'
import { Panel, SectionTitle } from '../../components/Panel'

type AdminStudentsPageProps = {
  notify: (message: string) => void
}

const students = [
  ['Sophia', '17', 'Belém', 'PA', '(xx) xxxxx-xxxx', 'sophia@gmail.com', '5'],
  ['Pedro', '11', 'Rio', 'RJ', '(xx) xxxxx-xxxx', 'pedro@gmail.com', '10'],
  ['João', '27', 'Irema', 'GO', '(xx) xxxxx-xxxx', 'joao@gmail.com', '8'],
]

export function AdminStudentsPage({ notify }: AdminStudentsPageProps) {
  const [filter, setFilter] = useState('')
  const filteredStudents = students.filter((row) => row[0].toLowerCase().includes(filter.toLowerCase()))

  return (
    <Panel className="admin-students">
      <SectionTitle icon="👤">Alunos</SectionTitle>
      <label className="student-search"><span className="sr-only">Buscar aluno</span><input placeholder="Buscar aluno..." value={filter} onChange={(event) => setFilter(event.target.value)} /></label>
      <div className="table-scroll">
        <table>
          <thead>
            <tr><th></th><th>Foto</th><th>Nome</th><th>Idade</th><th>Cidade</th><th>Estado</th><th>Telefone</th><th>e-mail</th><th>Assinatura</th><th></th></tr>
          </thead>
          <tbody>
            {filteredStudents.map((row) => (
              <tr key={row[0]}>
                <td><input type="checkbox" aria-label={`Selecionar ${row[0]}`} /></td>
                <td><span className="table-avatar">◎</span></td>
                {row.map((cell, index) => <td key={`${row[0]}-${index}`}>{cell}</td>)}
                <td><button className="table-action" aria-label={`Editar ${row[0]}`}>✎</button><button className="table-action" aria-label={`Excluir ${row[0]}`}>▤</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <button className="primary-button save-table" onClick={() => notify('Alterações salvas.')}>Salvar Alterações</button>
    </Panel>
  )
}
