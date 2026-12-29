import { defineConfig, loadEnv, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

/**
 * Link previews need the image's full address, so this fills in %SITE_URL% in
 * index.html. Set SITE_URL yourself, or let Vercel / Netlify provide it.
 */
function siteUrl(mode: string): Plugin {
  const env = loadEnv(mode, process.cwd(), '')
  const vercel = env.VERCEL_PROJECT_PRODUCTION_URL
  const netlify = env.NETLIFY ? env.URL : ''
  const url = (env.SITE_URL || (vercel ? `https://${vercel}` : netlify) || '').replace(/\/+$/, '')

  return {
    name: 'site-url',
    configResolved(config) {
      if (config.command === 'build' && !url) {
        config.logger.warn('SITE_URL is not set, so shared links may not show the preview image.')
      }
    },
    transformIndexHtml: {
      order: 'pre',
      handler: (html) => html.replaceAll('%SITE_URL%', url),
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
  plugins: [react(), siteUrl(mode)],
}))
