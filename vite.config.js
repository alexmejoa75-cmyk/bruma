import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode, isSsrBuild }) => {
  const env = { ...loadEnv(mode, process.cwd(), ''), ...process.env };
  const site = (env.VITE_SITE_URL || '').replace(/\/$/, '');
  const indexable = env.VITE_INDEXABLE === 'true' && !!site;

  const seoFiles = {
    name: 'seo-files',
    apply: 'build',
    generateBundle() {
      if (isSsrBuild) return;
      const robots = indexable
        ? `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n`
        : `# Sitio de demostración: no indexar.\n# En el dominio definitivo: VITE_SITE_URL + VITE_INDEXABLE=true y volver a desplegar.\nUser-agent: *\nAllow: /\n`;
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robots });
      if (site) {
        const today = new Date().toISOString().slice(0, 10);
        this.emitFile({
          type: 'asset',
          fileName: 'sitemap.xml',
          source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${site}/</loc><lastmod>${today}</lastmod><changefreq>weekly</changefreq><priority>1.0</priority></url>\n</urlset>\n`
        });
      }
    }
  };

  return {
    base: env.VITE_PREVIEW ? './' : '/',
    plugins: [react(), seoFiles],
    build: {
      cssCodeSplit: true,
      assetsInlineLimit: env.VITE_PREVIEW ? (file) => (file.endsWith('.webp') && !file.endsWith('-sm.webp') ? true : undefined) : 4096,
    },
    define: {
      __INDEXABLE__: JSON.stringify(indexable),
      __SITE__: JSON.stringify(site),
      __PLACE_ID__: JSON.stringify(env.VITE_GOOGLE_PLACE_ID || '')
    }
  };
});
