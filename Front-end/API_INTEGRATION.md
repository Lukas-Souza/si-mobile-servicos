# Integração do app com a API Recife Express

## Configuração

O app usa por padrão `https://recife-express.onrender.com`, sem prefixo
`/api` ou `/v1`, e inicia no modo API. Para apontar para outro servidor,
defina `EXPO_PUBLIC_API_URL`. `EXPO_PUBLIC_DATA_MODE=demo` ativa os dados
locais de demonstração.

Variáveis `EXPO_PUBLIC_*` são incluídas no bundle do aplicativo. Use-as
somente para configurações públicas; nunca inclua tokens de serviço ou
segredos.

O cliente Expo nativo pode acessar diretamente a URL HTTPS. No Expo Web,
requisições entre origens dependem de CORS habilitado no backend ou de um
proxy reverso na origem do frontend; `no-cors` não é uma solução. Não há
proxy de produção configurado neste projeto.

## Autenticação e perfis

- Cadastro: `POST /auth/signup`, com `name`, `email`, `password` e perfil
  `ATTENDANT` ou `COURIER`.
- Login: `POST /auth/login`; o cliente guarda `accessToken` e envia
  `Authorization: Bearer <token>` nas rotas protegidas.
- Restaurar sessão e perfil: `GET /users/me`; atualizar: `PATCH /users/me`.
- Logout: `POST /auth/logout`. Senhas têm pelo menos 8 caracteres; depois de
  alterar a senha, o app encerra a sessão e pede novo login.
- Não existe conta de cliente/usuário externo. A tela externa consulta
  rastreamento sem autenticação.

Tokens são armazenados no SecureStore em iOS/Android e somente em memória no
navegador. A API não tem refresh token; respostas 401 limpam a sessão local.

## Fluxos disponíveis

### Atendente

- Consulta e cria destinatários por `/customers`. Nome, telefone, rua,
  número, bairro e cidade são obrigatórios; complemento e referência são
  opcionais.
- Consulta e cria produtos por `/products`. O nome e o preço são informados
  no app; descrição é opcional.
- Cria pedidos em `POST /orders` com destinatário, produto(s), quantidade(s)
  e observações opcionais. O app usa o total calculado pela API.
- Atualiza situações usando `PATCH /orders/:orderId`; somente as transições
  permitidas pelo backend são oferecidas.
- Prepara/libera a entrega e a atribui por
  `POST /orders/:orderId/delivery`. A API não possui listagem de entregadores:
  o atendente precisa informar o UUID de uma conta de entregador ativa,
  fornecido pela equipe do backend.
- Lista pedidos e entregas próprias do atendente.

### Entregador

- Consulta apenas as entregas atribuídas à própria conta em `/deliveries`.
- A tela permite os avanços aceitos pela API: atribuída para em rota e em
  rota para entregue; falhas exigem uma observação.

### Rastreamento público

- Consulta `GET /public/tracking/:trackingCode` sem token.
- O código é `delivery.trackingCode`, não o ID do pedido nem o da entrega.
- Exibe somente o estado e o histórico públicos. Não consulta informações
  privadas de endereço ou destinatário.
- Respeita a janela de espera indicada por `Retry-After` em respostas 429.

## Erros e respostas

As listas e os registros são retornados em envelopes (`customers`,
`products`, `orders`, `deliveries`; operações individuais usam `customer`,
`product`, `order` ou `delivery`). O cliente trata respostas 204 sem tentar
decodificar JSON. Erros HTTP e de conexão são exibidos na tela para permitir
correção ou nova tentativa.

O modo de demonstração conserva os fluxos locais antigos, inclusive lotes.
Lotes não fazem parte do contrato da API e não são enviados ao servidor.
