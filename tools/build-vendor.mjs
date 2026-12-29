// Copies the two outside libraries the website needs into docs/vendor, so nothing loads from another site.
import { build } from 'esbuild';
import fs from 'node:fs/promises';
const V = async n => JSON.parse(await fs.readFile(`node_modules/${n}/package.json`)).version;
for (const [name, code] of [['peerjs', "export { Peer } from 'peerjs';"], ['qrcode', "import Q from 'qrcode'; export default Q;"]])
  await build({ stdin: { contents: code, resolveDir: '.' }, outfile: `docs/vendor/${name}.js`, bundle: true, minify: true, format: 'esm', platform: 'browser', target: 'safari15', legalComments: 'none',
    banner: { js: `/* ${name} ${await V(name)}, MIT License: https://github.com/${name === 'peerjs' ? 'peers/peerjs' : 'soldair/node-qrcode'} */` } });
