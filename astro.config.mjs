// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

// Change `site` to your real address once the domain is connected
// (e.g. https://marcuswoo.ca). It is used for canonical links and social previews.
export default defineConfig({
  site: 'https://marcuswoo.pages.dev',
  integrations: [mdx()],
  markdown: {
    remarkPlugins: [remarkMath],
    rehypePlugins: [rehypeKatex],
  },
});
