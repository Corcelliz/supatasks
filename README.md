# Supatasks

[![CI](https://github.com/Corcelliz/supatasks/actions/workflows/ci.yml/badge.svg)](https://github.com/Corcelliz/supatasks/actions/workflows/ci.yml) ![Supabase](https://img.shields.io/badge/Supabase-Auth%20%2B%20Postgres%20%2B%20RLS-3ecf8e) ![JavaScript puro](https://img.shields.io/badge/JavaScript-puro-f7df1e) [![Licença MIT](https://img.shields.io/badge/licen%C3%A7a-MIT-blue)](LICENSE)

Lista de tarefas em HTML, CSS e JavaScript puro, com Supabase (Auth + Postgres + RLS). **Só um administrador acessa.**
Projeto de estudo de back-end como serviço: o foco é entender login, permissões no banco e o que é seguro expor no navegador.

> **English summary.** A small to-do app in plain HTML/CSS/JavaScript backed by Supabase (Auth, Postgres and Row Level
> Security). There is no custom server: the browser talks directly to Supabase, and the database itself decides who can
> read or write through RLS policies, so only a single admin user can see or change tasks. Highlights: public sign-ups
> disabled, an `admins` table with a trigger that links the admin account, only the publishable key in the front end,
> `textContent` instead of `innerHTML` to avoid XSS, a pinned CDN script with Subresource Integrity, and automated
> checks (ESLint, Prettier and tests that guard the secret-key rules and the RLS setup) in CI.
> **Quick start:** run `setup.sql` in Supabase, copy `config.example.js` to `config.js`, then serve the folder.

## Demonstração

<!-- Depois de tirar os prints, descomente e ajuste os nomes:
![Tela de login](docs/img/login.png)
![Lista de tarefas](docs/img/lista.png)
-->

_Prints a adicionar em `docs/img/`._

## Como funciona

```mermaid
flowchart LR
    B[Navegador<br/>index.html + app.js] -->|signInWithPassword| A[Supabase Auth]
    B -->|select, insert, update, delete| T[(Postgres<br/>tabela tarefas)]
    T --> R{RLS: o usuário<br/>está em admins?}
    R -->|sim| OK[libera]
    R -->|não ou visitante| NO[permission denied]
```

Não existe servidor próprio. Quem protege os dados é o **banco**: sem login, a tabela responde `permission denied`; com
login, só quem está na tabela `admins` lê ou escreve tarefas.

## Como rodar

1. No Supabase, rode `setup.sql` no SQL Editor (troque `SEU_EMAIL` pelo e-mail do admin).
2. Em **Authentication > Users > Add user**, crie o admin com esse e-mail e marque _Auto Confirm User_.
3. Em **Authentication > Sign In / Providers**, desligue _Allow new users to sign up_.
4. Copie `config.example.js` para `config.js` e preencha a URL e a chave **publishable**.
5. Sirva a pasta: `python -m http.server 5173` e abra `http://localhost:5173`.

## Segurança

- A chave **publishable** é pública por natureza. Quem protege os dados é a RLS: sem login, o banco responde `permission denied`.
- Só usuários na tabela `admins` leem ou escrevem tarefas. A conta com o e-mail definido no `setup.sql` entra em `admins` sozinha, depois de confirmada (trigger `vincular_admin`).
- **Nunca** use a chave `secret`/`service_role` no navegador: ela ignora a RLS.
- `config.js` fica fora do Git (`.gitignore`); o `config.example.js` leva só marcadores.
- O texto das tarefas entra na página com `textContent` (nunca `innerHTML`), o que impede que vire HTML (XSS).
- O script do Supabase vem de um CDN com **versão fixa e hash de integridade (SRI)**.

## Testes e qualidade

```bash
npm install
npm run check     # ESLint + Prettier + testes
```

Os testes (`node --test`) conferem as regras que não podem quebrar: o `config.example.js` sem chave real, o
`config.js` no `.gitignore`, a RLS ligada e o acesso do visitante revogado no `setup.sql`, e o SRI no CDN.
O CI do GitHub roda os mesmos passos a cada push e pull request.

## Estrutura

```
index.html           telas de login e de tarefas
app.js               conexão, login, CRUD e sessão
style.css            visual (claro e escuro)
setup.sql            tabelas, RLS, políticas e trigger do admin
config.example.js    modelo do config.js (o real fica fora do Git)
test/                testes de segurança (node:test)
docs/img/            prints do README
.github/             CI (Actions), Dependabot e templates
```

## Limites

- Projeto de estudo: um único administrador e uma única lista.
- No plano gratuito do Supabase, o projeto **pausa por inatividade**; é preciso restaurá-lo no painel.

## Contribuindo e segurança

Veja [CONTRIBUTING.md](CONTRIBUTING.md) e [SECURITY.md](SECURITY.md). As mudanças ficam em [CHANGELOG.md](CHANGELOG.md).

## Licença

[MIT](LICENSE)
