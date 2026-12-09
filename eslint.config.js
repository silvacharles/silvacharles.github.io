import js from '@eslint/js';
import astroParser from 'astro-eslint-parser';
import pluginAstro from 'eslint-plugin-astro';

export default [
  { ignores: ['dist/', '.astro/', 'node_modules/', '*.config.*'] },
  {
    files: ['**/*.astro'],
    languageOptions: {
      parser: astroParser,
      parserOptions: {
        ecmaVersion: 'latest',
        sourceType: 'module',
      },
    },
    settings: {
      astro: {
        project: './tsconfig.json',
      },
    },
    plugins: {
      astro: pluginAstro,
    },
    rules: {
      ...pluginAstro.configs.recommended.rules,
      'astro/no-unused-define-vars': 'warn',
      'astro/missing-client-only-directive-value': 'warn',
      'astro/no-set-text-directive': 'warn',
    },
  },
  {
    files: ['**/*.js', '**/*.ts', '**/*.mjs'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: {
        browser: true,
        node: true,
        es2024: true,
      },
    },
    rules: {
      ...js.configs.recommended.rules,
      'no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],
      'no-console': ['warn', { allow: ['warn', 'error'] }],
    },
  },
];