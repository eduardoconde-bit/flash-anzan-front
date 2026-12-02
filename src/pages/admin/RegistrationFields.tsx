import { TextField } from '../../components/TextField'

export function AddressFields() {
  return (
    <fieldset className="form-card address-card">
      <legend>Endereço</legend>
      <div className="address-grid">
        <TextField label="CEP" /><TextField label="Endereço" className="span-3" />
        <TextField label="Número" /><TextField label="Complemento" /><TextField label="Bairro" />
        <TextField label="Cidade" /><TextField label="Estado" /><TextField label="País" />
      </div>
    </fieldset>
  )
}

export function PersonalFields() {
  return (
    <fieldset className="form-card">
      <legend>Informações Pessoais</legend>
      <TextField label="Nome" />
      <TextField label="E-mail" type="email" />
      <TextField label="Telefone (WhatsApp)" />
      <TextField label="Nascimento" />
    </fieldset>
  )
}

export function PasswordFields() {
  return (
    <fieldset className="form-card password-card">
      <legend>Senha</legend>
      <TextField label="Digite nova senha" type="password" />
      <TextField label="Novamente a mesma senha" type="password" />
    </fieldset>
  )
}
