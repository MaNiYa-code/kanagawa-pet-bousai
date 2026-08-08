// @ts-check
import { defineConfig } from 'astro/config';

import react from '@astrojs/react';

// https://astro.build/config
export default defineConfig({
  // Vercel default naming, matching sibling MaNiYa projects (maniya-sticker.vercel.app etc.).
  // Update this if the project ends up on a custom domain (design doc Open Questions).
  site: 'https://kanagawa-pet-bousai.vercel.app',
  integrations: [react()]
});