/// <reference types="vitest/config" />
import { fileURLToPath, URL } from 'node:url';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv, type Plugin } from 'vite';
import { securityHeaders, toHeadersFile } from './security-headers.ts';

/** Modo del build de la DEMO: `npm run build:demo` (vite build --mode demo). */
const DEMO_MODE = 'demo';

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

/** La demo nunca debe aparecer en Google: noindex en todo el sitio. */
function demoNoIndex(): Plugin {
  return {
    name: 'demo-noindex',
    transformIndexHtml: () => [
      { tag: 'meta', attrs: { name: 'robots', content: 'noindex, nofollow' }, injectTo: 'head' },
    ],
  };
}

// https://vite.dev/config/
export default defineConfig(({ command, mode }) => {
  const useMock = loadEnv(mode, process.cwd(), 'VITE_').VITE_USE_MOCK !== 'false';

  // Bloqueo de seguridad (docs/02): el mock (login de demo, localStorage) NO se publica por error.
  if (command === 'build' && useMock && mode !== DEMO_MODE) {
    throw new Error(
      '\n[seguridad] Build de producción bloqueado: VITE_USE_MOCK no es "false".\n' +
        'El modo demo usa credenciales públicas y localStorage: no es seguro publicarlo.\n' +
        '→ Para una demo local: npm run build:demo\n' +
        '→ Para producción: VITE_USE_MOCK=false con la API FastAPI.\n',
    );
  }

  return {
    plugins: [react(), tailwindcss(), hostingFiles(), ...(useMock ? [demoNoIndex()] : [])],
    resolve: {
      alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
    },
    // `npm run preview` = prueba local del build con las mismas cabeceras de producción.
    preview: { headers: securityHeaders },
    test: {
      environment: 'jsdom',
      setupFiles: ['./src/test/setup.ts'],
      include: ['src/**/*.test.{ts,tsx}'],
      restoreMocks: true,
    },
  };
});
