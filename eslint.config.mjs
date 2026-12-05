import js from '@eslint/js';
import globals from 'globals';

export default [
  { ignores: ['node_modules/', 'config.js'] },
  js.configs.recommended,
  {
    // app.js é um script clássico do navegador; `supabase` vem do CDN e `CONFIG` do config.js (fora do Git).
    files: ['app.js', 'config.example.js'],
    languageOptions: {
      ecmaVersion: 2024,
      sourceType: 'script',
      globals: { ...globals.browser, supabase: 'readonly', CONFIG: 'readonly' },
    },
  },
  {
    files: ['test/**/*.js'],
    languageOptions: { ecmaVersion: 2024, sourceType: 'module', globals: { ...globals.node } },
  },
  {
    files: ['eslint.config.mjs'],
    languageOptions: { ecmaVersion: 2024, sourceType: 'module', globals: { ...globals.node } },
  },
  {
    rules: {
      'no-unused-vars': ['error', { argsIgnorePattern: '^_', caughtErrors: 'none' }],
      'prefer-const': 'error',
      eqeqeq: ['error', 'always', { null: 'ignore' }],
    },
  },
];
