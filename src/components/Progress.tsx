export function Progress() {
  return (
    <div className="progress-card">
      <div className="progress-label"><span>Fases Concluídas</span><strong>140 <small>/2100</small></strong></div>
      <div className="progress-track"><span style={{ width: '22%' }} /></div>
    </div>
  )
}

export function AccessStats() {
  return (
    <div className="access-stats">
      <span><i />Dias seguidos de acesso <b>4</b></span>
      <span><i />Total de acessos <b>12</b></span>
    </div>
  )
}
