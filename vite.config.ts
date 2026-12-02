import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

function collectDistFiles(dir: string, baseDir: string): string[] {
  const results: string[] = [];
  for (const entry of fs.readdirSync(dir, {withFileTypes: true})) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectDistFiles(fullPath, baseDir));
    } else {
      const rel = '/' + path.relative(baseDir, fullPath).split(path.sep).join('/');
      if (rel !== '/sw.js' && !rel.startsWith('/assets/aistudio/')) {
        results.push(rel);
      }
    }
  }
  return results;
}

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }

          // Inject exact built asset URLs & cache version into dist/sw.js for full offline support.
          const swPath = path.resolve(distDir, 'sw.js');
          if (fs.existsSync(distDir) && fs.existsSync(swPath)) {
            const precacheUrls = Array.from(
              new Set(['/', ...collectDistFiles(distDir, distDir)])
            ).sort();
            const versionHash = crypto
              .createHash('sha256')
              .update(JSON.stringify(precacheUrls))
              .digest('hex')
              .slice(0, 12);

            let swSource = fs.readFileSync(swPath, 'utf8');
            swSource = swSource.replace(
              /\/\* __SW_VERSION_START__ \*\/[\s\S]*?\/\* __SW_VERSION_END__ \*\//,
              `'${versionHash}'`
            );
            swSource = swSource.replace(
              /\/\* __SW_PRECACHE_START__ \*\/[\s\S]*?\/\* __SW_PRECACHE_END__ \*\//,
              JSON.stringify(precacheUrls, null, 2)
            );
            fs.writeFileSync(swPath, swSource, 'utf8');
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
