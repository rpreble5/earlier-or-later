// Makes timeline-game.zip: everything needed to play, with nothing to install but Node itself.
import { build } from 'esbuild';
await build({ entryPoints: ['server.js'], outfile: 'play.mjs', bundle: true, platform: 'node', format: 'esm', target: 'node18', logLevel: 'warning',
  external: ['bufferutil', 'utf-8-validate'], banner: { js: "// Built from server.js by `npm run package`. Edit that, not this.\nimport { createRequire as __cr } from 'node:module'; const require = __cr(import.meta.url);" } });
