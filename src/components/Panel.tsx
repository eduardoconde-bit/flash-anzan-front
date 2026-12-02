import type { ReactNode } from 'react'

type PanelProps = {
  children: ReactNode
  className?: string
}

export function Panel({ children, className = '' }: PanelProps) {
  return <main className={`panel ${className}`}>{children}</main>
}

type SectionTitleProps = {
  children: ReactNode
  icon?: string
}

export function SectionTitle({ children, icon }: SectionTitleProps) {
  return <h1 className="section-title">{icon && <span aria-hidden="true">{icon}</span>}{children}</h1>
}
