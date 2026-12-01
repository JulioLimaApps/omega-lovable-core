# Omega Lovable Core

Núcleo aberto e independente para conectar a extensão Omega Lovable a um runtime local autorizado pelo usuário.

> Estado atual: documentação e contratos iniciais publicados. O fluxo SIWC ainda não foi integrado nem testado. Não há login ChatGPT funcional nesta versão.

## Caminho oficial identificado

A OpenAI documenta um fluxo específico de ChatGPT plan usage para aplicativos open-source e executados localmente. Ele permite que usuários elegíveis autorizem solicitações compatíveis da Responses API usando o próprio plano ChatGPT, sem fornecer uma chave de API. A autorização para identidade e a autorização para uso do plano são permissões distintas.

Documentação:
- https://developers.openai.com/siwc/quickstart
- https://developers.openai.com/siwc/token-sharing-open-source
- https://developers.openai.com/siwc/token-sharing-open-source/sign-in
- https://developers.openai.com/siwc/token-sharing-open-source/profiles-and-sessions
- https://github.com/openai/sign-in-with-chatgpt-devkit
- https://openai.com/policies/sign-in-with-chatgpt-terms/

## Arquitetura prevista

A extensão Chrome não deve guardar tokens SIWC nem implementar o callback OAuth diretamente. O fluxo oficial de open-source usa um runtime local Node.js, callback loopback em 127.0.0.1, armazenamento protegido local e chamadas à Responses API.

1. Omega Lovable (extensão): interface, prompts, seleção do repositório e aprovação de alterações.
2. Omega Local Runtime (processo local): login oficial, callback loopback, gestão de tokens, descoberta de modelos e chamadas Responses API.
3. GitHub: acesso separado aos repositórios, diff, aprovação e commits.

Tokens SIWC nunca serão enviados à extensão, a um servidor remoto da Ômega, ao GitHub ou a logs.

## Regras obrigatórias

- Não usar cookies de sessão do ChatGPT, senhas, endpoints privados ou engenharia reversa.
- Não inventar client IDs, scopes ou endpoints. Seguir a documentação oficial.
- Solicitar separadamente os scopes de identidade e de uso do plano.
- Só habilitar geração quando a sessão confirmar o scope chatgpt.tokens.use.direct.
- Persistir ext_agent_host_id estável por instalação.
- Manter tokens sob controle local do usuário, em armazenamento protegido pelo sistema operacional.
- Não compartilhar, transferir, agrupar ou revender o uso de um usuário para outro.
- Não oferecer acesso genérico à Responses API; usar o plano apenas para funções do Omega Lovable.
- O usuário deve poder desconectar a conta e gerenciar o uso nas configurações do ChatGPT.
- O uso do plano depende da elegibilidade da conta, dos limites e das permissões concedidas.

## Licença e distribuição

Este repositório contém código próprio da Ômega. O DevKit oficial da OpenAI possui licença própria (não comercial) e não deve ser copiado, relicenciado ou incorporado sem verificar seus termos e a compatibilidade com o uso pretendido.

## Estado do projeto

- [x] Repositório independente e público criado.
- [x] Estrutura inicial, validações e regras de segurança.
- [x] Arquitetura extensão + runtime local documentada.
- [ ] Runtime local com integração SIWC oficial.
- [ ] Armazenamento criptografado por sistema operacional.
- [ ] Ponte local segura entre extensão e runtime.
- [ ] Teste real de login e consentimento com a conta do usuário.
- [ ] Teste real de uma resposta da Responses API com uso do plano autorizado.
- [ ] Integração com a extensão Omega Lovable.

Não anunciar suporte a SIWC como funcional até concluir os testes reais acima.