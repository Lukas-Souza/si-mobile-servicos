# Integração do app com a API

## Configuração

Copie `.env.example` para `.env.local`. Para continuar usando os dados locais,
mantenha `EXPO_PUBLIC_DATA_MODE=demo`. Para consumir o backend, defina
`EXPO_PUBLIC_DATA_MODE=api` e configure `EXPO_PUBLIC_API_URL` com a URL base
acessível pelo dispositivo ou emulador. Em um aparelho físico, `localhost`
aponta para o próprio aparelho, não para o computador que executa a API.

Variáveis `EXPO_PUBLIC_*` são incluídas no bundle do aplicativo. Use-as somente
para configurações públicas, como a URL da API; nunca coloque chaves privadas
ou segredos nelas.

Na tela de login, secretário e entregador autenticam pela API. A opção
“Usuário Externo” abre a rota pública `/home-externo` sem solicitar credenciais.
O botão de cadastro usa `POST /auth/register`, sem token, com nome, e-mail,
telefone e perfil. Para secretário/entregador, também envia senha; para usuário
externo, envia o nome da transportadora e não cria uma sessão.

## Contrato esperado pelo cliente

O escopo do backend define as entidades e operações, mas não fixa os caminhos
nem os formatos das respostas HTTP. O cliente usa os caminhos REST abaixo como
convenção inicial; ajuste `resources-service.ts` e `auth-service.ts` quando o
contrato OpenAPI do backend estiver disponível. O cadastro público e o perfil
`EXTERNAL` não fazem parte do escopo atual do backend e precisam ser
implementados nele para que o envio funcione.

- `POST /auth/login`, corpo `{ "email": "...", "password": "..." }`, resposta
  `{ "token": "...", "user": { "id", "name", "email", "role", "active" } }`.
- `POST /auth/register`, cadastro público. O perfil é `ATTENDANT`, `COURIER`
  ou `EXTERNAL`; este último também recebe `carrierName`.
- `GET /auth/me`, resposta com o usuário autenticado.
- `GET|POST /users`, `GET|PATCH /users/:id`.
- `GET|POST /customers`, `GET|PATCH /customers/:id`.
- `GET|POST /products`, `GET|PATCH /products/:id`.
- `GET|POST /orders`, `GET|PATCH /orders/:id` e
  `PATCH /orders/:id/status` e `GET /orders/:id/status-history`.
- `GET|POST /deliveries`, `GET|PATCH /deliveries/:id` e
  `PATCH /deliveries/:id/status`.

Desativar usuários, clientes e produtos deve ser feito via
`PATCH /:resource/:id` com `{ "active": false }`. As listas são esperadas como
arrays JSON diretos. Erros podem retornar uma
mensagem em `message` ou `error`. O cliente adiciona o token como
`Authorization: Bearer <token>` e interpreta respostas HTTP não-2xx como erros.

Status de entrega da API são convertidos para os rótulos existentes na tela:
`ASSIGNED`, `OUT_FOR_DELIVERY`, `DELIVERED` e `FAILED`. A falha exige uma
observação. O SecureStore guarda o token em iOS/Android; no navegador ele fica
somente em memória e é perdido ao recarregar a página.

## Limite da tela de secretaria

A tela atual trabalha com “lotes”, entidade que não existe no escopo do backend.
No modo API, esses dados de demonstração ficam vazios e a criação de lotes é
desabilitada para não indicar que uma gravação local foi persistida no servidor.
Quando a tela for alinhada ao fluxo de pedidos e entregas, ela poderá usar os
serviços tipados já disponíveis.

A busca pública na tela externa consulta os lotes compartilhados em memória no
modo de demonstração. Para disponibilizá-la no modo API, o backend precisa
definir uma entidade ou código de rastreio e um endpoint público de consulta.
