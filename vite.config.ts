import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

declare const process: { env: Record<string, string | undefined> };

/* "preview" mode builds the claude.ai preview; the normal build is for Vercel. */
export default defineConfig(({ mode }) => {
  const preview = mode === 'preview';
  // Vercel sets this at build time; link previews need an absolute picture address.
  const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  return {
    base: preview ? './' : '/',
    plugins: [
      react(),
      {
        name: 'site-head',
        transformIndexHtml: (html: string) =>
          preview
            ? html.replace(/^.*(property="og:|name="twitter:|rel="icon").*\n/gm, '')
            : html.replace(/^.*claude:search.*\n/m, '').replace('content="/og.png"', `content="${host ? `https://${host}` : ''}/og.png"`),
      },
    ],
  };
});
