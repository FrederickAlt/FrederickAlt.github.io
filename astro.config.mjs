import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import remarkDirective from 'remark-directive';
import { remarkSpoiler } from './src/utils/remarkSpoiler';
import { remarkLeadingImage } from './src/utils/remarkLeadingImage';

// https://astro.build/config
export default defineConfig({
  integrations: [mdx(), tailwind(), sitemap()],
  devToolbar: { enabled: false }, // Keep the sticky contact links clear in the local preview.
  markdown: {
    shikiConfig: { theme: 'github-light' },
    remarkPlugins: [remarkMath, remarkDirective, remarkSpoiler, remarkLeadingImage],
    rehypePlugins: [rehypeKatex],
  },
  site: 'https://FrederickAlt.github.io',
});
