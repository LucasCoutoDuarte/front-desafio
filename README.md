# ApoioBem

[![CI](https://github.com/LucasCoutoDuarte/front-desafio/actions/workflows/ci.yml/badge.svg)](https://github.com/LucasCoutoDuarte/front-desafio/actions/workflows/ci.yml)
![React](https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![Vitest](https://img.shields.io/badge/testes-Vitest-6E9F18?logo=vitest&logoColor=white)

Interface web que conecta pessoas afetadas por desastres ambientais a psicólogos voluntários. O paciente pede ajuda ou agenda uma consulta, o psicólogo atende os casos mais urgentes primeiro e um administrador confere quem pode atender.

**[Abrir a demonstração](https://lucascoutoduarte.github.io/front-desafio/)**: clique em **Entrar** e escolha um perfil. Os dados são fictícios e não é preciso criar conta.

A API fica em outro repositório: [back-desafio](https://github.com/LucasCoutoDuarte/back-desafio) (Node.js, Express, PostgreSQL e Prisma).

![Página inicial do ApoioBem](docs/home.png)

| Paciente: busca e agendamento | Psicólogo: fila por urgência |
| --- | --- |
| ![Lista de psicólogos com filtros](docs/psicologos.png) | ![Pedidos de ajuda ordenados por urgência](docs/pedidos.png) |

## Rode a demonstração no seu computador

O modo demonstração usa dados fictícios no próprio navegador. Não precisa de back-end nem de banco.

```bash
git clone https://github.com/LucasCoutoDuarte/front-desafio.git
cd front-desafio
npm install
npm run demo
```

Abra `http://localhost:5173`, clique em **Entrar** e escolha um perfil: paciente, psicóloga ou administração.

## O que cada perfil faz

| Perfil | Funcionalidades |
| --- | --- |
| Paciente | Busca psicólogos por especialidade, cidade e tipo de atendimento, agenda e cancela consultas, cria e encerra pedidos de ajuda |
| Psicólogo(a) | Assume pedidos por ordem de urgência, confirma e finaliza consultas, pausa a própria agenda |
| Administrador(a) | Confere o CRP e aprova ou remove psicólogos |

## Destaques técnicos

- **Sessão que sobrevive ao recarregar.** O token é validado na API ao abrir o site. Se venceu, a pessoa volta ao login e depois à página que tinha pedido. ([AuthContext.jsx](src/context/AuthContext.jsx))
- **Listagens sem código repetido.** Um hook cuida de paginação, erro e nova tentativa, e cancela a busca anterior quando o filtro muda. ([useList.js](src/hooks/useList.js))
- **Filtros na URL.** O botão voltar funciona e uma busca pode ser compartilhada por link. ([useFilters.js](src/hooks/useFilters.js))
- **Demonstração e testes com a mesma base.** Um adaptador do Axios imita as respostas da API, então as telas rodam o mesmo código com ou sem back-end. ([adapter.js](src/services/demo/adapter.js))
- **Acessibilidade.** Campos com rótulo e erro associados, navegação por teclado, `<dialog>` nativo e respeito à preferência por menos movimento.

## Como rodar com a API

Requer Node.js 22.12 ou superior (para os testes, 22.22.2+ ou 24.15+) e o [back-desafio](https://github.com/LucasCoutoDuarte/back-desafio) em execução.

```bash
npm install
npm run dev
```

O front usa `http://localhost:3000/api` por padrão. Para outro endereço, copie `.env.example` para `.env` e altere `VITE_API_URL`.

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Desenvolvimento, com a API |
| `npm run demo` | Desenvolvimento, com dados fictícios |
| `npm run build` | Build de produção em `dist/` |
| `npm run build:demo` | Build da demonstração, para publicar sem back-end |
| `npm test` | Testes de integração das telas |
| `npm run lint` | Análise do código com ESLint |

## Arquitetura

```
Páginas → Hooks → Axios (token e erros) → API ou adaptador de demonstração
```

```
src/
├── components/     botões, campos, modais, listagem e navegação
├── context/        sessão do usuário
├── hooks/          listagens, filtros na URL e ações com andamento e erro
├── pages/          uma tela por arquivo
├── routes/         rotas públicas, protegidas e por perfil
├── services/       cliente HTTP e modo demonstração
├── styles/         estilos globais e da página inicial
├── test/           testes de integração
└── utils/          datas, textos e regras de formulário
```

## Testes

Os testes abrem as telas e interagem como uma pessoa faria: login, sessão vencida, busca, agendamento, cadastro, pedido de ajuda, aprovação e falha de conexão. O CI roda lint, testes e build em cada pull request e a cada push na `main`.

## Publicação

A cada push na `main`, o GitHub Actions gera a demonstração e publica no GitHub Pages ([pages.yml](.github/workflows/pages.yml)).

Para publicar com a API, o arquivo `vercel.json` já faz as rotas funcionarem na Vercel. Basta definir `VITE_API_URL`.

## Próximos passos

- Horários livres do psicólogo visíveis no agendamento
- Chat em tempo real
- Notificações
- Tema escuro

## Autor

**Lucas Couto Duarte** · [GitHub](https://github.com/LucasCoutoDuarte)
