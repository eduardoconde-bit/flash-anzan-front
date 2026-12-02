type TextFieldProps = {
  label: string
  type?: 'text' | 'email' | 'password'
  defaultValue?: string
  className?: string
}

export function TextField({ label, type = 'text', defaultValue, className = '' }: TextFieldProps) {
  return (
    <label className={`field ${className}`}>
      <span>{label}</span>
      <input type={type} defaultValue={defaultValue} />
    </label>
  )
}
