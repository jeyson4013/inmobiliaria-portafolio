# 04 · Sistema de Diseño · Dirección B "Medellín cálida"

## Concepto

- Cálida y cercana, para familias. Inspirada en las montañas del Valle de Aburrá, el ladrillo a la vista y los guayacanes amarillos.
- Un solo elemento memorable: la silueta de montañas (`MountainRidge`) que abre el footer. Todo lo demás es sobrio.

## Colores (tokens Tailwind en `src/index.css`)

| Token      | Hex     | Uso                                                          |
| ---------- | ------- | ------------------------------------------------------------ |
| `bosque`   | #1F3B2D | Texto principal, botón primario, footer                      |
| `montana`  | #4E7A5A | Iconos, estados activos (`montana-100` fondos suaves)        |
| `guayacan` | #E8B23A | **Solo CTAs de contacto/lead** (WhatsApp, enviar formulario) |
| `ladrillo` | #A24A2C | Precios, errores, acentos puntuales                          |
| `niebla`   | #EFF2EA | Fondo general                                                |
| `tierra`   | #5E5248 | Texto secundario                                             |
| `linea`    | #D5DBCF | Bordes y divisores                                           |

## Tipografía (self-hosted con @fontsource: sin llamadas a Google Fonts)

- Títulos: **Bricolage Grotesque** (bold/extrabold, tracking -0.02em).
- Texto: **Atkinson Hyperlegible Next** (máxima legibilidad).
- Escala: h1 5xl→7xl (home) / 4xl→5xl (internas), h2 2xl–3xl, texto base 16–20px.

## Reglas

- Botones redondeados tipo píldora; tarjetas `rounded-2xl`; inputs `rounded-lg`.
- Variante `contact` (guayacán) reservada para acciones que generan leads.
- Sin etiquetas en MAYÚSCULAS, sin flechas "→" en botones, sin animaciones decorativas.
- Accesibilidad: foco visible amarillo, "Saltar al contenido", `prefers-reduced-motion`, contraste AA.
- Móvil: botón flotante de WhatsApp (el del header se oculta < 768px).

## Componentes base

- `ui/`: `Button`, `ButtonLink`, `buttonClasses` (buttonStyles.ts), `Container`, `Badge`, `Spinner`, `StateMessage`, `TextField`, `SelectField`, `ChoiceChips`.
- `layout/`: `MainLayout`, `Header`, `Footer`, `Logo` (provisional), `MountainRidge`, `PageHeader`, `PageMeta` (title/description por página).
- `features/leads/components/`: `WhatsAppButton`, `WhatsAppFloatingButton`.
- `ui/PasswordField`: contraseña con botón mostrar/ocultar (`aria-pressed`) y `hint` libre.
- `features/auth/components/` (Fase 8):
  - `LoginForm`, `RegisterForm` y `PasswordRequirements` (requisitos en vivo con ✓).
  - `DemoAccounts`: tarjeta punteada `montana`, solo en demo.
  - `UserMenu`: escritorio; entre 1024 y 1279 px solo el ícono.
  - `MobileAccountLinks`: sección "Cuenta" del menú móvil.
  - `ForbiddenMessage` (403) y `AuthPageLayout` (formulario + columna de ayuda).
- `features/admin/components/AuditLogList`: tabla desde `md`, tarjetas en el celular. Las acciones de riesgo (intento fallido, bloqueo) usan `Badge tone="alerta"`.
- `features/demo/DemoBanner`: franja `bosque-900` con "DEMO" en `guayacan` y "Reiniciar demo"; va dentro del header fijo.
- **Botones de auth:** variante `primary` (`bosque`). `guayacan` sigue reservado para los CTA de leads.

## Rutas

`/` · `/inmuebles` (`?operacion=venta|arriendo`, `?comuna=`) · `/inmuebles/:slug` · `/contacto` · `/politica-de-datos` · `*` (404)

Fase 8 (todas con `noindex`):
- Públicas: `/ingresar` y `/registro`, ambas con `?volver=` (solo rutas internas).
- Con sesión: `/mi-cuenta`.
- Solo admin: `/admin` y `/admin/bitacora`. Un `user` ve el 403.

## Responsive (regla obligatoria)

- Mobile-first. Breakpoints: `sm` 640 · `md` 768 · `lg` 1024 · `xl` 1280.
- Botones con `whitespace-nowrap`; en < 640 px los CTA principales ocupan todo el ancho.
- Grids: 1 columna → `sm` 2 columnas → 3 solo si hay espacio (por ejemplo, destacados sin barra lateral).
- Cada fase se verifica en 320/375/768/1024/1280/1920 px (sin scroll horizontal, sin texto partido en botones).
- Precios con el color `ladrillo` y la fuente display; arriendo con "/mes".
