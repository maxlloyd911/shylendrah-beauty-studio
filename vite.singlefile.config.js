import fs from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { viteSingleFile } from 'vite-plugin-singlefile';

/**
 * Keeps `src/data/studioData.js` pointing cleanly to `/images/nail-1.jpg` etc.
 * for effortless file swaps in dev/prod, while automatically inlining those JPEGs
 * as base64 data URIs when generating the standalone offline HTML preview artifact.
 */
function inlinePublicImagesPlugin() {
  const publicImagesDir = path.resolve(process.cwd(), 'public', 'images');
  return {
    name: 'inline-public-images',
    enforce: 'pre',
    transform(code, id) {
      if (!id.endsWith('studioData.js')) return null;
      const replaced = code.replace(/["']\/images\/([a-zA-Z0-9._-]+\.(?:jpg|jpeg|png|webp))["']/g, (match, filename) => {
        const filePath = path.join(publicImagesDir, filename);
        if (!fs.existsSync(filePath)) return match;
        const ext = path.extname(filename).slice(1).toLowerCase();
        const mime = ext === 'png' ? 'image/png' : ext === 'webp' ? 'image/webp' : 'image/jpeg';
        const b64 = fs.readFileSync(filePath).toString('base64');
        return JSON.stringify(`data:${mime};base64,${b64}`);
      });
      return { code: replaced, map: null };
    },
  };
}

export default defineConfig({
  plugins: [inlinePublicImagesPlugin(), react(), tailwindcss(), viteSingleFile()],
  build: {
    outDir: 'dist-singlefile',
    assetsInlineLimit: 100000000,
    cssCodeSplit: false,
  },
});
