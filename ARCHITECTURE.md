# Omega Lovable: extensão + runtime local

## Por que existe um runtime local?

O fluxo open-source documentado pela OpenAI usa um listener de callback HTTP em loopback (127.0.0.1) e mantém credenciais no runtime local. Uma extensão Chrome MV3 não deve ser usada como cofre de tokens e seu service worker não é um servidor HTTP loopback persistente. Por isso, a extensão precisa de um pequeno processo local separado.

## Componentes

### Extensão Chrome
- Mostra status de conexão e botão “Conectar com ChatGPT”.
- Envia ao runtime somente comandos de alto nível e prompts submetidos pelo usuário.
- Recebe texto gerado e status; nunca recebe access token, refresh token ou ID token.
- Pede confirmação antes de operações GitHub que alterem arquivos ou criem commits.

### Runtime local
- Implementa SIWC pelo SDK oficial/local documentado pela OpenAI.
- Abre o navegador padrão para autenticação.
- Mantém callback em loopback, state, nonce e PKCE.
- Valida identidade, client ID e scopes efetivamente concedidos.
- Persiste credenciais criptografadas pelo mecanismo do sistema operacional.
- Executa Responses API localmente com store:false e streaming.
- Expõe API localhost mínima, com origem permitida, token de pareamento local e proteção contra CSRF/replay.

### GitHub
- Mantém autenticação separada da sessão ChatGPT.
- Token GitHub usado somente para repositórios autorizados.
- Alterações exigem aprovação do usuário.

## Contrato local proposto (ainda não implementado)
- GET /health — disponibilidade, sem segredos.
- GET /v1/session — estado sanitizado e sharing boolean.
- POST /v1/chat — prompt/contexto autorizado.
- POST /v1/session/sign-in — inicia login no navegador.
- POST /v1/session/sign-out — revoga e remove credenciais locais.
- GET /v1/models — modelos disponíveis para o perfil autorizado.

Todos os endpoints devem escutar exclusivamente em 127.0.0.1, nunca em 0.0.0.0.

## Sequência de conexão
1. Usuário clica em “Conectar com ChatGPT” na extensão.
2. Runtime local gera/reutiliza ext_agent_host_id.
3. Runtime inicia SIWC com state, nonce e PKCE novos.
4. Usuário autentica, escolhe workspace e autoriza os scopes.
5. Runtime valida callback, tokens, identidade e scopes.
6. Runtime grava credenciais em armazenamento local criptografado.
7. Extensão recebe apenas connected e sharing.
8. Prompt do usuário é executado pelo runtime autenticado.

## Segurança
- Nunca persistir tokens em localStorage, chrome.storage, IndexedDB da extensão, cookies ou backend remoto.
- Não aceitar chamadas de origens diferentes da extensão emparelhada.
- Não usar credenciais de uma conta para atender outro usuário.
- Não executar automações em segundo plano sem consentimento expresso.
- Não oferecer API genérica; limitar a utilização às funções do Omega Lovable.
- Nunca enviar tokens ao GitHub, issues, logs ou telemetria.

## Próxima implementação
Criar runtime Node local com suporte Windows e armazenamento seguro por sistema operacional. Antes de incorporar o DevKit, verificar a licença de cada pacote e compatibilidade com o uso pretendido.
