# Notes App

Aplicativo de notas que roda no navegador, sem backend. Os dados ficam salvos localmente com IndexedDB.

Este é um projeto de estudo, criado para aprender React e TypeScript na prática, e ainda está em desenvolvimento.

## Funcionalidades

- Categorias com nome e cor, com busca pelo nome
- Notas dentro de cada categoria, com miniatura opcional a partir de uma URL externa
- Seções de texto em cada nota: criar, editar, copiar e excluir
- Cópia do texto completo de uma nota
- Abas para categorias e notas abertas
- Exclusão com opção de desfazer (categorias também pedem confirmação)
- Dados mantidos após recarregar a página

## Tecnologias

- React e TypeScript
- Vite
- `useReducer` + Context para o estado
- IndexedDB, com a biblioteca [`idb`](https://github.com/jakearchibald/idb)
- CSS Modules e variáveis CSS
- Vitest para os testes
- ESLint e Prettier

## Como executar

É necessário ter o [Node.js](https://nodejs.org/) instalado (o projeto foi desenvolvido com a versão 24).

```bash
git clone https://github.com/<seu-usuario>/<nome-do-repositorio>.git
cd <nome-do-repositorio>
npm install
npm run dev
```

Depois, abra o endereço exibido no terminal (normalmente `http://localhost:5173`).

## Scripts

| Comando                | O que faz                                     |
| ---------------------- | --------------------------------------------- |
| `npm run dev`          | Inicia o servidor de desenvolvimento          |
| `npm run build`        | Verifica os tipos e gera a versão de produção |
| `npm run preview`      | Serve localmente a versão de produção         |
| `npm run lint`         | Executa o ESLint                              |
| `npm run format`       | Formata o código com o Prettier               |
| `npm run format:check` | Confere a formatação sem alterar arquivos     |
| `npm test`             | Executa os testes em modo de observação       |
| `npm run test:run`     | Executa os testes uma vez                     |

## Estrutura de pastas

```
src/
├── components/   # Componentes de interface reutilizáveis
├── features/     # Categorias, notas, seções e abas
├── lib/          # Banco de dados, área de transferência e afins
├── navigation/   # Estado de navegação e abas abertas
├── store/        # Dados da aplicação (reducer, ações e contextos)
├── styles/       # Estilos globais
├── test/         # Dados compartilhados entre os testes
└── types/        # Tipos TypeScript
```

## Decisões técnicas

- **Dados normalizados:** categorias, notas e seções ficam em coleções separadas, ligadas por id.
- **Reducers puros:** ids e datas são gerados fora deles, o que facilita os testes.
- **Gravação parcial:** ao mudar o estado, somente os registros alterados ou removidos são enviados ao IndexedDB.
- **Sem biblioteca de rotas:** a navegação é feita por estado, com um sistema de abas.

## Limitações atuais

- Os dados existem apenas no navegador em que foram criados. Limpar os dados do site apaga as notas.
- As abas abertas não são restauradas ao recarregar a página.

## Próximos passos

- [ ] Análise e melhorias de desempenho
- [ ] Testes de componentes
- [ ] Revisão de acessibilidade e acabamento visual
