import type { Screen } from './types'

export const routeNames: Record<Screen, string> = {
  login: 'login',
  student: 'painel',
  ranking: 'ranking',
  messages: 'mensagens',
  settings: 'configuracoes',
  profile: 'perfil',
  phases: 'fases',
  levels: 'niveis',
  training: 'treino',
  admin: 'admin',
  'admin-students': 'admin-alunos',
  'admin-register': 'admin-cadastro',
  'admin-message': 'admin-mensagem',
  'admin-product': 'admin-produto',
}

export function screenFromHash(): Screen {
  const slug = window.location.hash.replace(/^#\/?/, '')
  return (Object.entries(routeNames).find(([, value]) => value === slug)?.[0] ??
    'login') as Screen
}
