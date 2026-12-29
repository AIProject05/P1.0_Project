import fs from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

function listPublicFiles(publicDir: string, prefix = ''): string[] {
  if (!fs.existsSync(publicDir)) return [];
  const entries = fs.readdirSync(publicDir, { withFileTypes: true });
  const results: string[] = [];
  for (const entry of entries) {
    if (entry.name.startsWith('.')) continue;
    const rel = prefix ? `${prefix}/${entry.name}` : entry.name;
    const full = path.join(publicDir, entry.name);
    if (entry.isDirectory()) {
      results.push(...listPublicFiles(full, rel));
    } else {
      results.push(`/${rel}`);
    }
  }
  return results;
}

const rawBase = process.env.VITE_BASE_PATH || '/';
const base = rawBase.endsWith('/') ? rawBase : `${rawBase}/`;

export default defineConfig({
  base,
  plugins: [react(), tailwindcss()],
  define: {
    __PUBLIC_FILES__: JSON.stringify(listPublicFiles(path.resolve(process.cwd(), 'public'))),
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
});
