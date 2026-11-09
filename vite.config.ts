import { fileURLToPath, URL } from 'node:url';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';
import { securityHeaders, toHeadersFile } from './security-headers.ts';

/** Escribe dist/_headers (cabeceras de seguridad) y dist/_redirects (rutas de la SPA). */
function hostingFiles(): Plugin {
  return {
    name: 'hosting-files',
    apply: 'build',
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: '_headers', source: toHeadersFile() });
      // Cualquier ruta (/inmuebles/x) sirve index.html: React Router resuelve la página.
      this.emitFile({ type: 'asset', fileName: '_redirects', source: '/*  /index.html  200\n' });
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), hostingFiles()],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  // `npm run preview` = prueba local del build con las mismas cabeceras de producción.
  preview: { headers: securityHeaders },
});
