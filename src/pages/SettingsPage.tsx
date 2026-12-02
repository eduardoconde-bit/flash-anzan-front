import { useState } from 'react'
import { Panel, SectionTitle } from '../components/Panel'

type SettingsPageProps = {
  onSave: () => void
}

const textColors = [
  { value: '#777777', label: 'Cinza' },
  { value: '#000080', label: 'Azul' },
  { value: '#050505', label: 'Preto' },
  { value: '#ffffff', label: 'Branco' },
]

export function SettingsPage({ onSave }: SettingsPageProps) {
  const [color, setColor] = useState('#777777')
  const [font, setFont] = useState('normal')
  const [size, setSize] = useState(15)

  return (
    <Panel className="settings-panel">
      <SectionTitle icon="⚙">Configurações</SectionTitle>
      <div className="settings-content">
        <fieldset className="setting-group">
          <legend>Cor do texto</legend>
          <div className="color-options">
            {textColors.map((option) => (
              <button
                key={option.value}
                className={`color-swatch${color === option.value ? ' active' : ''}`}
                style={{ backgroundColor: option.value, color: option.value === '#ffffff' ? '#333' : '#fff' }}
                onClick={() => setColor(option.value)}
                aria-label={option.label}
                aria-pressed={color === option.value}
              >
                1,23
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset className="setting-group">
          <legend>Fonte</legend>
          <div className="font-options">
            <button className={font === 'normal' ? 'active' : ''} onClick={() => setFont('normal')} aria-pressed={font === 'normal'}>1,23</button>
            <button className={`italic-preview${font === 'italic' ? ' active' : ''}`} onClick={() => setFont('italic')} aria-pressed={font === 'italic'}>1,23</button>
          </div>
        </fieldset>
        <fieldset className="setting-group size-setting">
          <legend>Tamanho da Fonte</legend>
          <div className="size-controls"><input type="range" min="12" max="30" value={size} onChange={(event) => setSize(Number(event.target.value))} aria-label="Tamanho da fonte" /><span>{size}</span><button onClick={() => setSize(Math.min(30, size + 1))} aria-label="Aumentar tamanho">+</button><button onClick={() => setSize(Math.max(12, size - 1))} aria-label="Diminuir tamanho">−</button></div>
        </fieldset>
        <p className="settings-preview" style={{ color, fontSize: `${size}px`, fontStyle: font }}>Prévia do texto</p>
        <button className="primary-button" onClick={onSave}>Atualizar</button>
      </div>
    </Panel>
  )
}
