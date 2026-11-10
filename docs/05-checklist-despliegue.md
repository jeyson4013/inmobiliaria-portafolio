# 05 · Checklist antes de publicar

## 1. Datos reales (bloqueante)

- [ ] `src/config/site.ts`: nombre de la inmobiliaria, correo, horario.
- [ ] `.env` de producción: `VITE_WHATSAPP_NUMBER` (57 + celular), `VITE_SITE_URL` (dominio, sin `/` final).
- [ ] Logo real en `src/components/layout/Logo.tsx`, `public/favicon.svg` y `public/og-image.png` (1200×630).
- [ ] Fotos reales de los inmuebles (hoy son de relleno, de picsum.photos). Al cambiar de dominio de fotos, actualizar `img-src` en `security-headers.ts`.
- [ ] `index.html`: textos `og:*` con el nombre real.

## 2. Legal (Colombia)

- [ ] Política de tratamiento de datos (`/politica-de-datos`) con razón social, NIT y canal de reclamos. **Revisión por abogado.**
- [ ] Registro de bases de datos ante la SIC (RNBD), si aplica a la empresa.

## 3. Google Maps

- [ ] En Google Cloud → Credenciales → la key → Sitios web: agregar `https://TU-DOMINIO/*` (y `https://www.TU-DOMINIO/*`).
- [ ] Pasar de prueba gratuita a cuenta completa solo cuando se publique.
- [ ] Cuotas → Maps JavaScript API → «Map loads per day» = 300 (editable en cuenta completa).
- [ ] Confirmar que la alerta de presupuesto (4.000 COP/mes) sigue activa.

## 4. Build y seguridad

- [ ] `npm audit` → 0 vulnerabilidades.
- [ ] `npm run build` sin errores (incluye el chequeo de tipos). **Con el mock activo el build falla a propósito.** La demo local se construye con `npm run build:demo`, y ese build nunca se publica.
- [ ] `npm test`: todas las pruebas en verde.
- [ ] Antes de publicar, confirmar que el bundle no tiene restos de la demo: `grep -r "inmo-demo\|admin@demo.co" dist` debe dar 0 resultados.
- [ ] `npm run preview` → navegar todo el sitio con las cabeceras de producción; consola sin errores de CSP.
- [ ] El hosting debe servir `dist/_headers` (cabeceras) y `dist/_redirects` (rutas de la SPA). Netlify y Cloudflare Pages los leen automáticamente; en otro hosting, replicar `security-headers.ts`.
- [ ] HTTPS activo (HSTS ya está configurado).
- [ ] Cuando exista la API en Python: `VITE_USE_MOCK=false`, `VITE_API_BASE_URL` y su dominio en `connect-src`.

## 5. SEO (después de publicar)

- [ ] Google Search Console: verificar el dominio.
- [ ] Sitemap dinámico desde el backend (`/sitemap.xml` con todas las fichas) y descomentar la línea en `public/robots.txt`.
- [ ] Probar una ficha en «Prueba de resultados enriquecidos» de Google (JSON-LD `RealEstateListing`).
- [ ] Vista previa por WhatsApp: hoy usa la imagen y el texto generales. Para una vista previa por inmueble se necesita renderizado en servidor o pre-render (tarea del backend o del hosting).

## 6. Prueba final en celular real

- [ ] Abrir el sitio en un Android y un iPhone: catálogo, filtros, ficha, mapa, WhatsApp, formulario.
