import { useEffect, useRef, useState, type FormEvent, type MouseEvent } from 'react'

type SorobanExecutionProps = {
  digits: number
  parcels: number
  seconds: number
  repetitions: number
  continuous: boolean
  onClose: () => void
}

type Round = {
  values: number[]
  total: number
}

type Phase = 'countdown' | 'running' | 'answer' | 'result' | 'finished'

function createRound(digits: number, parcels: number): Round {
  const min = digits === 1 ? 1 : 10 ** (digits - 1)
  const max = 10 ** digits - 1
  const values = Array.from({ length: parcels }, () =>
    Math.floor(Math.random() * (max - min + 1)) + min,
  )

  return { values, total: values.reduce((sum, value) => sum + value, 0) }
}

export function SorobanExecution({
  digits,
  parcels,
  seconds,
  repetitions,
  continuous,
  onClose,
}: SorobanExecutionProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const answerRef = useRef<HTMLInputElement>(null)
  const [round, setRound] = useState(() => createRound(digits, parcels))
  const [phase, setPhase] = useState<Phase>('countdown')
  const [countdown, setCountdown] = useState(3)
  const [index, setIndex] = useState(0)
  const [repetition, setRepetition] = useState(1)
  const [answer, setAnswer] = useState('')
  const [correctCount, setCorrectCount] = useState(0)
  const [wasCorrect, setWasCorrect] = useState(false)
  const interval = Math.max(300, (seconds * 1000) / parcels)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    dialog.showModal()
    return () => {
      if (dialog.open) dialog.close()
    }
  }, [])

  useEffect(() => {
    if (phase !== 'countdown') return

    const timeout = window.setTimeout(() => {
      if (countdown === 1) {
        setPhase('running')
      } else {
        setCountdown((current) => current - 1)
      }
    }, 1000)

    return () => window.clearTimeout(timeout)
  }, [countdown, phase])

  useEffect(() => {
    if (phase !== 'running') return

    const timeout = window.setTimeout(() => {
      if (index + 1 === round.values.length) {
        setPhase('answer')
      } else {
        setIndex((current) => current + 1)
      }
    }, interval)

    return () => window.clearTimeout(timeout)
  }, [index, interval, phase, round.values.length])

  useEffect(() => {
    if (phase === 'answer') answerRef.current?.focus()
  }, [phase])

  const submitAnswer = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const correct = Number(answer) === round.total
    setWasCorrect(correct)
    if (correct) setCorrectCount((count) => count + 1)
    setPhase('result')
  }

  const continueSession = () => {
    if (!continuous && repetition >= repetitions) {
      setPhase('finished')
      return
    }

    setRepetition((current) => current + 1)
    setRound(createRound(digits, parcels))
    setIndex(0)
    setAnswer('')
    setPhase('running')
  }

  const closeOnBackdrop = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) onClose()
  }

  return (
    <dialog
      ref={dialogRef}
      className="soroban-dialog"
      aria-label="Execução do desafio Flash Anzan"
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onClick={closeOnBackdrop}
    >
      <section className="soroban-execution">
        <header className="execution-header">
          <div>
            <span className="execution-kicker">FLASH ANZAN</span>
            <h2>{phase === 'countdown' ? 'Prepare-se!' : phase === 'finished' ? 'Desafio concluído' : 'Execução do desafio'}</h2>
          </div>
          <button className="execution-close" type="button" onClick={onClose} aria-label="Fechar desafio">×</button>
        </header>

        {phase !== 'finished' && (
          <div className="execution-meta">
            <span>Repetição <strong>{repetition}{continuous ? '' : `/${repetitions}`}</strong></span>
            {phase === 'running' && <span>Número <strong>{index + 1}/{parcels}</strong></span>}
            {phase !== 'running' && phase !== 'countdown' && <span>Dígitos <strong>{digits}</strong></span>}
          </div>
        )}

        {phase === 'countdown' && (
          <div className="countdown-display" aria-live="assertive">
            <p>O desafio começa em</p>
            <span className="countdown-number" key={countdown}>{countdown}</span>
          </div>
        )}

        {phase === 'running' && (
          <div className="execution-display" aria-live="polite">
            <span className="execution-number">{round.values[index]}</span>
            <div
              className="execution-progress"
              role="progressbar"
              aria-label="Progresso da sequência"
              aria-valuemin={0}
              aria-valuemax={parcels}
              aria-valuenow={index + 1}
            >
              <span style={{ width: `${((index + 1) / parcels) * 100}%` }} />
            </div>
            <p>Some mentalmente os números</p>
          </div>
        )}

        {phase === 'answer' && (
          <form className="execution-answer" onSubmit={submitAnswer}>
            <span className="answer-icon" aria-hidden="true">＝</span>
            <label htmlFor="soroban-answer">Qual é o resultado?</label>
            <input
              ref={answerRef}
              id="soroban-answer"
              type="number"
              inputMode="numeric"
              value={answer}
              onChange={(event) => setAnswer(event.target.value)}
              placeholder="Digite sua resposta"
              required
            />
            <button className="primary-button" type="submit">Conferir resposta</button>
          </form>
        )}

        {phase === 'result' && (
          <div className="execution-result" role="status">
            <span className={wasCorrect ? 'result-mark correct' : 'result-mark incorrect'}>{wasCorrect ? '✓' : '×'}</span>
            <h3>{wasCorrect ? 'Muito bem!' : 'Continue praticando'}</h3>
            <p>Resultado correto: <strong>{round.total}</strong></p>
            <button className="primary-button" type="button" onClick={continueSession}>
              {!continuous && repetition >= repetitions ? 'Ver resultado' : 'Próxima repetição'}
            </button>
          </div>
        )}

        {phase === 'finished' && (
          <div className="execution-result">
            <span className="result-mark correct">✓</span>
            <h3>Você concluiu o treino</h3>
            <p>Acertos: <strong>{correctCount} de {repetitions}</strong></p>
            <button className="primary-button" type="button" onClick={onClose}>Finalizar</button>
          </div>
        )}

        {phase === 'running' && <p className="execution-hint">Cada número aparece por {interval / 1000} s</p>}
      </section>
    </dialog>
  )
}
