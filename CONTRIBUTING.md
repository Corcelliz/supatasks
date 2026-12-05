# Como contribuir

Obrigado pelo interesse! Este é um projeto de estudo, então sugestões e correções são bem-vindas.

## Rodando localmente

```bash
npm install
cp config.example.js config.js   # no Windows: copy config.example.js config.js
npm run check                    # lint + formatação + testes de segurança
```

## Antes de abrir um Pull Request

1. Crie uma branch a partir da `main`.
2. Rode `npm run check`: o CI roda os mesmos passos.
3. Escreva commits curtos no formato `tipo: descrição` (`feat`, `fix`, `docs`, `chore`, `test`, `style`, `ci`).
4. Inclua teste para o que mudou, quando houver comportamento novo.

## Regras importantes

- **Nunca** envie `config.js`, chaves `secret`/`service_role` ou e-mails reais.
- Mudou o banco? Atualize o `setup.sql` e mantenha a RLS ligada e o acesso do visitante (`anon`) revogado: os testes conferem isso.
- Use `npm run format` antes de commitar.
