// @ts-check
import { defineConfig } from 'astro/config';

import sitemap from '@astrojs/sitemap';
import pagefind from 'astro-pagefind';

// https://astro.build/config
export default defineConfig({
  site: 'https://sra-studio.github.io',
  base: '/',
  integrations: [
    // 建置時自動產生 sitemap-index.xml，讓搜尋引擎找到所有頁面
    sitemap(),
    // 站內搜尋不收錄防雷區塊（class="spoiler"）和反黑文字，搜尋結果才不會劇透
    pagefind({
      indexConfig: { excludeSelectors: ['.spoiler', '.spoiler-color-black'] },
    }),
  ],
});