# Omega Lovable Core

Núcleo independente para integrar aplicações Ômega a fluxos de autenticação oficialmente suportados pelo ChatGPT.

> **Estado:** scaffold técnico. Ainda não é uma integração Sign in with ChatGPT aprovada ou funcional para compartilhar o uso do plano ChatGPT.

## Objetivos

- Manter o produto Omega Lovable e seus projetos privados.
- Isolar a autenticação ChatGPT em um pacote independente.
- Não reutilizar cookies, tokens de sessão do navegador, endpoints privados ou credenciais internas do ChatGPT.
- Não armazenar segredos no código-fonte, em `localStorage`, nem em logs.
- Deixar a aplicação funcionar sem integração ChatGPT, com provedor alternativo configurado pelo usuário.
- Separar autenticação (identidade) de autorização para uso do plano (permissão distinta).

## Situação da integração

A implementação de Sign in with ChatGPT exige cadastro/credenciais de cliente e os endpoints, scopes, redirect URIs e fluxo OAuth oficialmente atribuídos ao aplicativo. Não invente client IDs, URLs, scopes, nem use endpoints internos de produtos OpenAI.

Este repositório começa com contratos, validação de configuração e documentação. O adaptador OAuth concreto deve ser adicionado somente após a OpenAI disponibilizar/autorizar as credenciais e a documentação aplicável ao tipo de distribuição.

## Segurança

- OAuth deve usar Authorization Code + PKCE quando indicado pela especificação oficial aplicável.
- Validar `state`, `nonce` e assinatura/issuer/audience do ID token conforme a documentação oficial.
- Se houver segredo de cliente, mantê-lo exclusivamente em backend seguro.
- Nunca confundir uma sessão de login com consentimento de uso do plano.
- Não tentar contornar limites, controles de acesso ou cobrança do Lovable ou da OpenAI.

## Estrutura

```
src/
  config.ts       valida configuração não secreta
  errors.ts       erros tipados do core
  provider.ts     contrato do adaptador de autenticação
  index.ts        exports públicos
` 
```

## Desenvolvimento

Requer Node.js 20+.

```bash
npm install
npm run typecheck
npm test
```

## Referências oficiais

- https://help.openai.com/pt-br/articles/20001542-using-your-chatgpt-plan-in-other-apps-and-sites
- https://learn.chatgpt.com/docs/sign-in-with-chatgpt
- https://developers.openai.com/siwc/chatgpt-plugin

Consulte sempre a documentação oficial atual para confirmar elegibilidade, escopos, limites e requisitos de publicação.
