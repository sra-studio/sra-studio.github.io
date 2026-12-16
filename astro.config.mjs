// @ts-check
import { defineConfig } from 'astro/config';

import preact from '@astrojs/preact';
import pagefind from 'astro-pagefind';

// https://astro.build/config
export default defineConfig({
  site: 'https://sra-studio.github.io',
  base: '/',
  integrations: [
    preact(),
    // 站內搜尋不收錄防雷區塊（class="spoiler"）和反黑文字，搜尋結果才不會劇透
    pagefind({
      indexConfig: { excludeSelectors: ['.spoiler', '.spoiler-color-black'] },
    }),
  ],
});