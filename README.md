# Meu Soroban – Flash Anzan

Protótipo responsivo em React e TypeScript, baseado nas referências visuais do produto. Os dados e ações são demonstrativos; autenticação, persistência e regras de negócio ainda não estão conectadas a um backend.

## Executar localmente

```sh
npm install
npm run dev
```

## Build de produção

```sh
npm run build
npm run preview
```

O build estático é gerado em `dist/` e pode ser publicado na Vercel como um projeto Vite.

## Telas

- Login e painel do aluno
- Fases, níveis e treino personalizado com sequência temporizada, resposta e pontuação
- Ranking, mensagens, configurações e perfil
- Início e formulários da área administrativa

As rotas do protótipo usam fragmentos de URL (`#/painel`, `#/ranking`, `#/admin`, etc.) para permitir navegação sem configuração de servidor.

## Organização do código

- `src/components/`: elementos compartilhados, como cabeçalho, painel e campos.
- `src/pages/`: telas do aluno e páginas administrativas.
- `src/App.tsx`: composição das páginas e estado de navegação.
- `src/routes.ts` e `src/types.ts`: rotas e tipos da aplicação.
- `src/index.css` e `src/App.css`: tokens globais e estilos das telas.
