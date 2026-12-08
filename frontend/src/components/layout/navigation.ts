/** Navegación principal: orientada a la intención del visitante (comprar o arrendar). */
export const MAIN_NAV = [
  { label: 'Comprar', to: '/inmuebles?operacion=venta' },
  { label: 'Arrendar', to: '/inmuebles?operacion=arriendo' },
  { label: 'Todos los inmuebles', to: '/inmuebles' },
  { label: 'Contacto', to: '/contacto' },
] as const;
