📝 Resumo da Arquitetura e Funcionalidades (Backend Petcare)
Tecnologias Base:

Linguagem/Framework: Java com Spring Boot.
Padrão Arquitetural: MVC/Camadas (Model, Repository, Service, Controller, DTOs).
Comunicação: API RESTful com o padrão JSON.
CORS: Já está configurado globalmente nos controllers (@CrossOrigin(origins = "*")), o que facilita a integração com o frontend em Angular rodando em outra porta (ex: localhost:4200).
🧱 Principais Entidades e Endpoints da API
O sistema é um gerenciador de clínica veterinária. Quase todas as entidades possuem operações básicas de CRUD (POST para criar, GET para listar/buscar, PUT para atualizar, DELETE para remover). A URL base sugerida para o environment.ts do Angular será o endereço do seu servidor final + /api.

Aqui estão as funcionalidades mapeadas por rotas:

1. Tutores (/api/tutores)

Responsável pelos donos dos animais.
Endpoints Especiais de Busca:
GET /api/tutores/nome/{nome}: Busca tutor pelo nome.
GET /api/contato/{contato}: Busca tutor pelo contato/telefone.
GET /api/tutores/com-pets / GET /api/tutores/sem-pets: Lista tutores que possuem ou não animais cadastrados.
GET /api/tutores/tipo-pet/{tipo}: Retorna os tutores baseado no tipo de pet (ex: Cachorro).
GET /api/tutores/{id}/com-pets: Retorna um tutor e a lista detalhada de seus pets.
2. Pets (/api/pets)

Gerencia os animais associados aos tutores.
Operações: Possui CRUD completo. Rotas clássicas de /api/pets e /api/pets/{id}.
3. Internamentos (/api/internamentos)

Gerencia a internação dos pets na clínica.
Operações: CRUD completo.
Endpoints Especiais:
GET /api/internamentos/pet/{id}: Retorna a lista de internamentos vinculados a um pet específico, retornando um objeto InternamentoDTO contendo (id, motivo, dataEntrada, dataSaida, nomePet e nomeTutor).
4. Atendimentos/Consultas (/api/atendimentos)

Registra atendimentos realizados aos pets.
Endpoints Especiais:
GET /api/atendimentos: Permite filtrar através de Query Params: dataInicio (yyyy-MM-dd), dataFim, petNome e vetNome.
5. Veterinários (/api/veterinarios)

Gerencia a equipe veterinária da clínica (CRUD completo).
6. Clínicas (/api/clinicas)

Gerencia os dados da clínica/filiais (CRUD completo).
7. Vacinas (/vacinas) Nota: Este endpoint está fora do /api/ no mapeamento atual.

Histórico e aplicações de vacinas para os pets. (Rotas /vacinas e /vacinas/{id}).
8. Outros Módulos Médicos

Cirurgias (/api/cirurgias): Gerencia procedimentos cirúrgicos.
Medicamentos (/api/medicamentos): Gerenciamento de prescrições e catálogo de remédios.
9. Sistema de Backup (/api/backup)

Conta com endpoints utilitários para backup do banco de dados:
POST /api/backup/full: Realiza backup completo.
DELETE /api/backup/clear: Limpa os dados de backup.
GET /api/backup/status: Verifica o status e a contagem do backup atual.