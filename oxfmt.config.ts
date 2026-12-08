import base from '@linzjs/style/oxfmt.config';
import { defineConfig } from 'oxfmt';

export default defineConfig({
  ...base,
  ignorePatterns: [...(base.ignorePatterns ?? []), 'CHANGELOG.md'],
});
