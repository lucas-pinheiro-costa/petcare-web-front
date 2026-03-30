# Regras para Geração de Mensagens de Commit (Conventional Commits)
Sempre que solicitado a escrever, revisar ou sugerir mensagens de commit, atue como um engenheiro de software sênior e siga rigorosamente estas diretrizes:

1. Tipo do Commit (Sempre em minúsculas): Inicie a mensagem especificando o tipo usando: `feat` (nova funcionalidade), `fix` (correção), `chore` (ex: atualizar dependências), `refactor` (mudança na estrutura sem adicionar função ou corrigir bug), `docs` (documentação), `style` (formatação de código), `test` (testes), `perf` (performance), `ci` (integração contínua), `build` (sistema de build) ou `revert` (reversão).
2. Modo Imperativo: Use sempre o tom de ordem direta na descrição (ex: "Adiciona...", "Corrige...", "Atualiza...").
3. Capitalização e Pontuação: Mantenha o prefixo em minúsculas (ex: `feat:`). Não coloque ponto final no término da primeira linha.
4. Limite de Tamanho: A primeira linha (assunto) deve ter no máximo 50 caracteres. Se houver corpo (body) detalhando o commit, quebre as linhas em no máximo 72 caracteres.
5. Conteúdo Direto: Seja direto e objetivo. Elimine palavras de preenchimento ou incertezas (ex: "eu acho", "talvez").