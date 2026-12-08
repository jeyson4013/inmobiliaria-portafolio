/**
 * MODO DEMO (VITE_USE_MOCK=true): sirve solo para mostrar el producto en local. NO es seguro ni publicable.
 * Estas credenciales son PÚBLICAS POR DISEÑO y ficticias: nunca usar credenciales reales en el frontend.
 * Están exentas de la política de 10 caracteres porque se siembran directamente (no pasan por el registro).
 * Con VITE_USE_MOCK=false este módulo NO llega al bundle (para mostrar algo solo en la demo, usar el
 * literal `import.meta.env.VITE_USE_MOCK !== 'false'` en el propio módulo: ver Header y LoginPage).
 */
export const DEMO_PASSWORD = 'demo1234';

export const DEMO_ACCOUNTS = [
  {
    role: 'admin',
    label: 'Administrador',
    fullName: 'Admin Demo',
    email: 'admin@demo.co',
    phone: '3000000001',
  },
  {
    role: 'user',
    label: 'Usuario',
    fullName: 'Usuario Demo',
    email: 'usuario@demo.co',
    phone: '3000000002',
  },
] as const;
