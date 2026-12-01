import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

function resolveSiteOrigin(): string {
  const raw =
    process.env.SITE_URL ||
    process.env.URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : '') ||
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : '') ||
    process.env.CF_PAGES_URL ||
    '';
  return raw.replace(/\/+$/, '');
}

function absoluteOgTags(): Plugin {
  return {
    name: 'absolute-og-tags',
    transformIndexHtml(html) {
      const origin = resolveSiteOrigin();
      if (!origin) return html;
      return html
        .replaceAll('content="/og-image.jpg"', `content="${origin}/og-image.jpg"`)
        .replace(
          '<meta property="og:type" content="website" />',
          `<meta property="og:type" content="website" />\n    <meta property="og:url" content="${origin}/" />`,
        );
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), absoluteOgTags()],
  server: {
    port: 5240,
    strictPort: true,
  },
});
