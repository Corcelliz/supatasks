import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';

const ler = (arquivo) => readFileSync(new URL(`../${arquivo}`, import.meta.url), 'utf8');

test('config.example.js só tem marcadores, nunca chave ou URL reais', () => {
  const exemplo = ler('config.example.js');
  assert.match(exemplo, /SEU-PROJETO\.supabase\.co/);
  assert.match(exemplo, /sb_publishable_\.\.\./);
  assert.doesNotMatch(exemplo, /sb_secret_/);
  assert.doesNotMatch(exemplo, /service_role[^"]/); // só pode aparecer no aviso "NUNCA a ... service_role"
  assert.doesNotMatch(exemplo, /eyJ[A-Za-z0-9_-]{20,}/); // JWT (chave antiga anon/service)
  assert.doesNotMatch(exemplo, /sb_publishable_[A-Za-z0-9_-]{10,}/); // chave publishable real
});

test('config.js (com a chave real) está no .gitignore', () => {
  const linhas = ler('.gitignore')
    .split(/\r?\n/)
    .map((l) => l.trim());
  assert.ok(linhas.includes('config.js'));
});

test('setup.sql liga a RLS e fecha o acesso ao visitante nas duas tabelas', () => {
  const sql = ler('setup.sql');
  for (const tabela of ['tarefas', 'admins']) {
    assert.match(sql, new RegExp(`alter table public\\.${tabela} enable row level security`));
    assert.match(sql, new RegExp(`revoke all on public\\.${tabela} from anon`));
  }
  assert.match(sql, /create policy "somente admin" on public\.tarefas/);
});

test('o script do Supabase no CDN tem versão fixa e hash de integridade (SRI)', () => {
  const html = ler('index.html');
  const tag = html.match(/<script[^>]*supabase-js[^>]*>/)?.[0] ?? '';
  assert.match(tag, /supabase-js@\d+\.\d+\.\d+\//);
  assert.match(tag, /integrity="sha384-[A-Za-z0-9+/=]+"/);
  assert.match(tag, /crossorigin="anonymous"/);
});
