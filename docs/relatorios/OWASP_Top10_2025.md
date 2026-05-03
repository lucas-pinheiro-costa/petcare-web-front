# Relatório de vulnerabilidades do sistema PetCare

Este relatório apresenta uma análise de segurança executada no código-fonte da interface de administração do sistema PetCare. O objetivo principal deste documento é identificar, avaliar e propor soluções mitigatórias para vulnerabilidades arquiteturais e de implementação presentes na base de código atual. A auditoria foi fundamentada no OWASP Top 10:2025, um documento padrão de conscientização que elenca os riscos de segurança mais críticos para aplicações web. Durante a inspeção dos módulos de gestão (Pets e Veterinários), foram detectadas três falhas estruturais que exigem atenção para garantir a conformidade do software com as melhores práticas de engenharia e segurança. A seguir, detalham-se os riscos identificados, as evidências levantadas e as respectivas correções.

### 1. A01:2025 - Broken Access Control (Quebra de Controle de Acesso)

*   **Descrição do risco:** Ocorre quando o sistema não impõe restrições adequadas sobre o que usuários autenticados (ou não autenticados) podem fazer. É a vulnerabilidade de permitir que qualquer pessoa acesse rotas ou execute ações (como excluir registros) sem verificar se ela tem permissão para isso.

*   **Evidência no código:** No arquivo `app.routes.ts`, as rotas para o painel principal (`''`) e para os veterinários (`'/veterinarios'`) estão totalmente abertas. Qualquer usuário que digitar a URL no navegador acessa a tela. Além disso, no HTML (`pet-crud.html` e `veterinario-crud.html`), os botões de lixeira vermelha que chamam os métodos `deletePet()` e `deleteVet()` estão disponíveis e clicáveis para qualquer pessoa que abra a página.

*   **Solução:** 
    *   Implementar **Route Guards** (especificamente a interface `CanActivate`). Criar um serviço de autenticação (`AuthService`) é bastante útil para acoplar esse Guard nas rotas dentro de `app.routes.ts`, bloqueando o acesso de usuários sem um token JWT válido.
    *   Na interface, deve-se usar diretivas estruturais (ex: `*ngIf="usuario.perfil === 'ADMIN'"`) para esconder os botões de edição e exclusão de usuários que têm apenas perfil de leitura.

### 2. A06:2025 - Insecure Design (Design Inseguro)

*   **Descrição do risco:** Refere-se a falhas na arquitetura e no desenho do sistema. Um design inseguro acontece quando regras críticas de negócio ou geração de dados sensíveis são delegadas para o lugar errado (como o front-end), abrindo margem para manipulação e comportamentos imprevisíveis.

*   **Evidência no código:** Nos arquivos TypeScript dos componentes (`pet-crud.ts` e `veterinario-crud.ts`), criou-se uma função chamada `gerarId()`. Quando um novo registro é salvo, o front-end calcula o ID somando 1 ao maior ID existente na tabela (`Math.max(...this.pets.map(p => p.id)) + 1`).

*   **Solução:** A responsabilidade de gerar identificadores únicos, e garantir a integridade relacional, deve ser estritamente do banco de dados. Para corrigir essa falha arquitetural, deve-se remover a função `gerarId()` do front-end. Então o fluxo correto se torna o Angular enviando o objeto sem ID para a API, a API salva no banco, gera um ID seguro (preferencialmente um UUID, para evitar ataques de enumeração) e devolve o objeto completo e seguro para o front-end atualizar a tabela.

### 3. A09:2025 - Security Logging and Alerting Failures (Falhas de Registro de Segurança e Monitoramento)

*   **Descrição do risco:** Acontece quando o sistema não registra eventos críticos (logs), como exclusões, alterações sensíveis ou erros. Sem logs, se um usuário mal-intencionado apagar a base de dados ou explorar uma brecha, a equipe de desenvolvimento não terá rastros ou alertas para investigar o incidente.

*   **Evidência no código:** Nos métodos críticos de negócio, como `deleteVet(vet: Veterinario)` ou no `savePet()`, não há nenhuma infraestrutura de log ou tratamento de exceções (como blocos `try-catch`). Se uma exclusão for executada, a matriz é simplesmente filtrada e atualizada visualmente. Não há nenhum registro de **quem** apagou, **quando** apagou, ou **qual** era o registro apagado.

*   **Solução:** 
    *   Criar um serviço centralizado no Angular (ex: `LoggerService`) para padronizar os registros de eventos da aplicação.
    *   Envolver as chamadas de alteração e exclusão em blocos de tratamento de erro.

> [!NOTE]  
> Em um ambiente de produção, esse serviço de log do front-end não usaria apenas o `console.log`, mas enviaria pacotes de dados formatados para ferramentas externas de monitoramento e telemetria (como Sentry, Datadog ou Elastic Stack) e para o servidor, garantindo que eventos críticos acionem alertas para a equipe de segurança.
