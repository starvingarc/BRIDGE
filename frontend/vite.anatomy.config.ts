import { createReadStream, existsSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react(), {
    name: 'local-anatomy-evidence',
    configureServer(server) {
      const root = new URL('./private_assets/localization/', import.meta.url);
      const files: Record<string, [string, string]> = {
        '/anatomy-evidence/tissue.png': ['tissue-overlay.png', 'image/png'],
        '/anatomy-evidence/sagittal.jpg': ['atlas-cs15-sagittal-11.jpg', 'image/jpeg'],
        '/anatomy-evidence/frontal.jpg': ['atlas-cs15-frontal-24.jpg', 'image/jpeg'],
      };
      server.middlewares.use((req, res, next) => {
        const file = files[(req.url ?? '').split('?')[0]];
        if (!file) return next();
        let path = fileURLToPath(new URL(file[0], root));
        // Keep a unique legacy overlay usable without embedding a specimen identifier.
        if (file[0] === 'tissue-overlay.png' && !existsSync(path) && existsSync(root)) {
          const overlays = readdirSync(root, { withFileTypes: true }).filter(
            entry => entry.isFile() && /^section[0-9]+-tissue-overlay\.png$/.test(entry.name),
          );
          if (overlays.length === 1) path = fileURLToPath(new URL(overlays[0].name, root));
        }
        res.setHeader('Cache-Control', 'no-store');
        if (!existsSync(path)) { res.statusCode = 404; res.end('Evidence unavailable in this environment'); return; }
        res.setHeader('Content-Type', file[1]);
        const stream = createReadStream(path);
        stream.on('error', () => { res.destroy(); });
        stream.pipe(res);
      });
    },
  }],
  publicDir: false,
  server: { host: '127.0.0.1', port: 5178, strictPort: true },
  build: { outDir: 'anatomy-dist', rolldownOptions: { input: 'anatomy.html' } },
});
