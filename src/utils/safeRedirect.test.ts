import { describe, expect, it } from 'vitest';
import { getSafeRedirect, loginPathFor } from './safeRedirect';

describe('getSafeRedirect (redirección abierta)', () => {
  it.each(['/admin', '/mi-cuenta', '/inmuebles?operacion=venta', '/inmuebles/apto-laureles#mapa'])(
    'acepta la ruta interna %s',
    (path) => expect(getSafeRedirect(path)).toBe(path),
  );

  it.each([
    ['dominio externo', 'https://evil.com'],
    ['protocolo relativo', '//evil.com'],
    ['barra invertida (el navegador la trata como //)', '/\\evil.com'],
    ['esquema dentro de la ruta', '/redirigir?a=https://evil.com'],
    ['javascript:', 'javascript:alert(1)'],
    ['ruta relativa', 'admin'],
    ['caracter de control', '/admin\n//evil.com'],
    ['tabulación', '/\t/evil.com'],
    ['vacío', ''],
    ['null', null],
    ['demasiado largo', `/${'a'.repeat(600)}`],
  ])('rechaza %s → "/"', (_case, value) => {
    expect(getSafeRedirect(value)).toBe('/');
  });

  it.each(['/%2F%2Fevil.com', '/%5Cevil.com'])(
    'trata %s como ruta interna literal (no se decodifica: navigate la mantiene en este sitio)',
    (path) => expect(getSafeRedirect(path)).toBe(path),
  );

  it('loginPathFor codifica la ruta y descarta valores inseguros', () => {
    expect(loginPathFor('/admin/bitacora')).toBe('/ingresar?volver=%2Fadmin%2Fbitacora');
    expect(loginPathFor('//evil.com')).toBe('/ingresar');
  });
});
