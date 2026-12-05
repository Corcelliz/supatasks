# Política de segurança

O Supatasks é um projeto de estudo e portfólio, mantido por uma pessoa só. Mesmo assim, segredos e dados pessoais merecem
cuidado.

## Como relatar uma vulnerabilidade

Use o **relato privado de vulnerabilidades do GitHub**: aba **Security** do repositório → **Report a vulnerability**.
Por favor, **não abra uma issue pública** com detalhes de uma falha de segurança.

## O que nunca deve ir para o repositório

- `config.js`, com a URL e a chave reais do seu projeto Supabase (está no `.gitignore`). O `config.example.js` leva só marcadores.
- A chave **secret** / `service_role` do Supabase, em qualquer arquivo: ela ignora a RLS e dá acesso total ao banco. No front-end só entra a chave **publishable**.
- Senhas ou e-mails reais de administradores.
- Um `setup.sql` com o e-mail real do admin no lugar de `SEU_EMAIL`.

Se algo assim vazar: troque ou revogue a credencial na hora e avise pelo relato privado acima.

## Versões suportadas

Só a versão mais recente da branch `main`.
