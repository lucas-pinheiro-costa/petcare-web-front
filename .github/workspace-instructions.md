# Instruções do Workspace

## Mensagens de Commit

- Siga as regras de Conventional Commits descritas em [.github/copilot-instructions.md](.github/copilot-instructions.md).

## Comandos principais

- **Testes:** `npm test` (Vitest)
- **Lint:** `npm run lint` (ESLint)
- **Build:** Não há build explícito, pois o projeto é TypeScript puro e não gera artefatos.

## Convenções de Código

- Use TypeScript com tipagem estrita (veja [tsconfig.json](tsconfig.json)).
- Testes unitários devem ser escritos em arquivos `.test.ts` usando Vitest.
- Siga as regras de lint definidas em [eslint.config.js](eslint.config.js).

## Documentação

- Consulte o [README.md](README.md) para informações sobre o projeto, licença e links para recursos externos.

## Pitfalls

- Certifique-se de instalar dependências com `npm install` antes de rodar testes ou lint.
- O projeto permite importação de arquivos `.ts` diretamente (veja `allowImportingTsExtensions` em [tsconfig.json](tsconfig.json)).

---

Essas instruções servem como referência rápida para contribuir e manter o padrão do projeto.