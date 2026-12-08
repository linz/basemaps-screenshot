import base from '@linzjs/style/oxlint.config';
import { defineConfig } from 'oxlint';

export default defineConfig({
  extends: [base],
  env: {
    node: true,
    es2023: true,
  },
  // Unreleased @linzjs/style v7 config (can be simplified once @linzjs/style@^7 is released)
  plugins: ['eslint', 'typescript', 'jsx-a11y', 'import'],
  rules: {
    'import/no-cycle': 'error',
    'import/no-duplicates': 'error',
    curly: ['error', 'multi-line'],
    'typescript/no-floating-promises': [
      'error',
      {
        allowForKnownSafeCalls: [{ from: 'package', package: 'node:test', name: ['describe', 'it', 'test', 'suite'] }],
      },
    ],
  },
});
