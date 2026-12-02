type BrandMarkProps = {
  large?: boolean
}

export function BrandMark({ large = false }: BrandMarkProps) {
  return (
    <span className={`brand-mark${large ? ' brand-mark-large' : ''}`} aria-hidden="true">
      <span className="brand-abacus">✦</span>
      <span className="brand-face">◉</span>
      <span className="brand-letters">meu<br />soroban</span>
    </span>
  )
}
