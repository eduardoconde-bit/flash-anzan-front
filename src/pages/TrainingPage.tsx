import { useState } from 'react'
import { Panel, SectionTitle } from '../components/Panel'

type TrainingPageProps = {
  notify: (message: string) => void
}

type StepperProps = {
  label: string
  value: number
  min: number
  max: number
  step?: number
  suffix?: string
  onChange: (value: number) => void
}

function Stepper({ label, value, min, max, step, suffix = '', onChange }: StepperProps) {
  const increment = step ?? 1

  return (
    <div className="stepper-card">
      <div className="stepper-heading">
        <span>{label}</span>
        <span>{value}{suffix}</span>
        <button onClick={() => onChange(Math.min(max, value + increment))} aria-label={`Aumentar ${label}`}>+</button>
        <button onClick={() => onChange(Math.max(min, value - increment))} aria-label={`Diminuir ${label}`}>−</button>
      </div>
      <input type="range" min={min} max={max} step={increment} value={value} onChange={(event) => onChange(Number(event.target.value))} aria-label={label} />
    </div>
  )
}

export function TrainingPage({ notify }: TrainingPageProps) {
  const [digits, setDigits] = useState(1)
  const [parcels, setParcels] = useState(4)
  const [seconds, setSeconds] = useState(8)
  const [repetitions, setRepetitions] = useState(5)
  const [challenge, setChallenge] = useState(false)

  return (
    <Panel className="training-panel">
      <SectionTitle>Treino Personalizado</SectionTitle>
      <div className="training-controls">
        <Stepper label="Dígitos" value={digits} min={1} max={6} onChange={setDigits} />
        <Stepper label="Parcelas" value={parcels} min={2} max={20} onChange={setParcels} />
        <Stepper label="Segundos" value={seconds} min={1} max={30} step={0.5} suffix=".0" onChange={setSeconds} />
        <button className="primary-button challenge-button" onClick={() => setChallenge(!challenge)}>{challenge ? 'Parar desafio' : '▶ Começar desafio'}</button>
        <Stepper label="Repetições" value={repetitions} min={1} max={20} onChange={setRepetitions} />
        <button className="primary-button challenge-button" onClick={() => { setChallenge(true); notify('Desafio contínuo iniciado.') }}>◎ Desafio contínuo</button>
        {challenge && (
          <div className="challenge-card">
            <strong>Desafio de demonstração</strong>
            <span>{Array.from({ length: parcels }, (_, index) => ((index + 2) * 3) % 10).join('  +  ')}</span>
            <label>Seu resultado<input inputMode="numeric" placeholder="Digite o resultado" /></label>
            <button className="primary-button" onClick={() => { setChallenge(false); notify('Resposta registrada. Bom treino!') }}>Conferir resposta</button>
          </div>
        )}
      </div>
    </Panel>
  )
}
