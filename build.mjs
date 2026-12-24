import { build } from 'esbuild';
import { mkdir, writeFile } from 'node:fs/promises';

const options = {
  bundle: true,
  define: { 'process.env.NODE_ENV': '"production"' },
  format: 'esm',
  jsx: 'automatic',
};

await mkdir('dist', { recursive: true });
await build({ ...options, entryPoints: ['src/registered.jsx', 'src/declared.jsx'], outdir: 'dist' });
await build({
  ...options,
  banner: { js: "import { createRequire } from 'node:module'; const require = createRequire(import.meta.url);" },
  entryPoints: ['src/server.jsx'],
  outfile: 'dist/server.mjs',
  platform: 'node',
});

const { declared, registered } = await import('./dist/server.mjs');
await writeFile('dist/registered.html', registered);
await writeFile('dist/declared.html', declared);
