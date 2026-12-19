import { defineConfig, fontProviders } from 'astro/config';

/*
 * Project Pages: static output for Vercel (see vercel.json). The dev and preview servers use port
 * 4323, which the browser tests expect by default.
 */
const subsets = ['latin', 'latin-ext'];

export default defineConfig({
  site: 'https://projects.emmanuellemos.dev',
  trailingSlash: 'never',
  server: { port: 4323 },
  devToolbar: { enabled: false },
  /*
   * Temporary, until there is a project index: `/` lands on the one published case. On Vercel the
   * 307 in vercel.json answers first (a real HTTP redirect); this static meta-refresh page only
   * serves `astro dev`/`preview` and any host without that rule. Change both together.
   */
  redirects: { '/': '/projects/dashboard-bling' },
  i18n: {
    locales: ['pt', 'en'],
    defaultLocale: 'pt',
    routing: { prefixDefaultLocale: false },
  },
  fonts: [
    /*
     * Big Shoulders at its Display optical size (opsz 72), self-hosted from Google Fonts (OFL):
     * the Google provider only serves the wider default optical size. One variable-weight file per
     * subset covers 800–900.
     */
    {
      provider: fontProviders.local(),
      name: 'Big Shoulders Display',
      cssVariable: '--font-display',
      fallbacks: ['Impact', 'Arial Narrow', 'sans-serif'],
      options: {
        variants: [
          {
            src: ['./src/assets/fonts/big-shoulders-display-latin.woff2'],
            weight: '800 900',
            style: 'normal',
            unicodeRange: ['U+0000-00FF', 'U+0131', 'U+0152-0153', 'U+02BB-02BC', 'U+02C6', 'U+02DA', 'U+02DC', 'U+0304', 'U+0308', 'U+0329', 'U+2000-206F', 'U+20AC', 'U+2122', 'U+2191', 'U+2193', 'U+2212', 'U+2215', 'U+FEFF', 'U+FFFD'],
          },
          {
            src: ['./src/assets/fonts/big-shoulders-display-latin-ext.woff2'],
            weight: '800 900',
            style: 'normal',
            unicodeRange: ['U+0100-02BA', 'U+02BD-02C5', 'U+02C7-02CC', 'U+02CE-02D7', 'U+02DD-02FF', 'U+1D00-1DBF', 'U+1E00-1E9F', 'U+1EF2-1EFF', 'U+2020', 'U+20A0-20AB', 'U+20AD-20C4', 'U+2113', 'U+2C60-2C7F', 'U+A720-A7FF'],
          },
        ],
      },
    },
    {
      provider: fontProviders.google(),
      name: 'Archivo',
      cssVariable: '--font-sans',
      weights: [400, 500, 600, 700],
      styles: ['normal'],
      subsets,
      fallbacks: ['ui-sans-serif', 'system-ui', 'sans-serif'],
    },
    {
      provider: fontProviders.google(),
      name: 'Space Mono',
      cssVariable: '--font-mono',
      weights: [400, 700],
      styles: ['normal'],
      subsets,
      fallbacks: ['ui-monospace', 'Consolas', 'monospace'],
    },
  ],
});
