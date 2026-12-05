# Changelog

Formato baseado em [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/) e versionamento semântico.

## [1.0.0] - 2026-12-05

### Adicionado
- Lista de tarefas com Supabase (Auth, Postgres e RLS) e acesso só para um administrador, com visual para celular e computador.
- `setup.sql` com RLS, políticas, tabela `admins` e trigger que vincula a conta do admin.
- Testes de segurança (`config.example.js`, `.gitignore`, RLS e SRI), ESLint e Prettier, rodando no CI do GitHub Actions.
- Licença MIT, `SECURITY.md`, `CONTRIBUTING.md`, templates, Dependabot e README completo com resumo em inglês.

### Alterado
- Fim de linha padronizado em LF; `.gitignore` completo.

### Segurança
- Script do Supabase no CDN agora tem versão fixa e hash de integridade (SRI).
