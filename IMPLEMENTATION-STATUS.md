# Implementation status

## Confirmado na documentação oficial
- Apps open-source/locais possuem fluxo de uso do plano.
- Primeiro registro usa dynamic agent client registration.
- OAuth usa PKCE e callback loopback em 127.0.0.1.
- Usuário precisa conceder explicitamente os scopes de uso do plano.
- A aplicação valida identidade e scopes concedidos.
- Tokens ficam sob controle local do usuário.
- client_id é específico da conta/workspace; host ID é estável por runtime local.

## Ainda não implementado/testado na Omega Lovable
- OAuth sign-in e callback.
- Criptografia segura de credenciais no Windows.
- Refresh/revogação e múltiplos perfis.
- API do runtime local e pareamento com a extensão.
- Streaming Responses API.
- Teste ponta a ponta com conta ChatGPT elegível.
- Integração com a extensão Omega Lovable.

## Limite de produto
Integração destinada ao uso do próprio usuário no Omega Lovable e a ações iniciadas por ele. Não pode ser proxy compartilhado, API genérica ou mecanismo para atender solicitações de terceiros usando a assinatura conectada.

## Fontes
- https://developers.openai.com/siwc/token-sharing-open-source
- https://developers.openai.com/siwc/token-sharing-open-source/sign-in
- https://developers.openai.com/siwc/token-sharing-open-source/profiles-and-sessions
- https://openai.com/policies/sign-in-with-chatgpt-terms/
