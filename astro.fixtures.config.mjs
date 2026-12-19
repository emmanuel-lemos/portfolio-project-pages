import config from './astro.config.mjs';

/*
 * Development and test build: the site plus the fictional fixture cases (src/content/fixtures/),
 * in its own folder so it can never be mistaken for the production `dist/`. Used with
 * `--mode fixtures` by `pnpm build:fixtures` and served by `pnpm preview:fixtures`. Never deploy it.
 */
export default { ...config, outDir: './dist-fixtures' };
