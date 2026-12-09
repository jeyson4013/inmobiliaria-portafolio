# Guayacán Inmobiliaria

Plataforma web para mostrar apartamentos en venta y arriendo en Medellín: catálogo con filtros, ficha
de cada inmueble con mapa, contacto por WhatsApp y formulario, y cuentas con roles (cliente y
administrador).

- **Frontend:** React + TypeScript + Tailwind.
- **Backend (en desarrollo):** Java 25 + Spring Boot 4 + PostgreSQL. Hoja de ruta en
  [`docs/plan-backend.md`](docs/plan-backend.md).

Documentación completa en [`docs/`](docs/).

## Frontend (`frontend/`)

Requisitos: Node.js 22 LTS (mínimo 20.19). Los comandos se ejecutan dentro de `frontend/`.

| Comando           | Uso                                                                    |
| ----------------- | ---------------------------------------------------------------------- |
| `npm install`     | Instalar dependencias (primera vez y cada vez que cambie package.json) |
| `npm run dev`     | Servidor de desarrollo en http://localhost:5173                        |
| `npm run build`   | Build de producción en `dist/` (incluye chequeo de tipos)              |
| `npm run preview` | Probar el build con las cabeceras de seguridad de producción           |
| `npm run lint`    | Linter (Oxlint)                                                        |
| `npm run format`  | Formatear con Prettier                                                 |

### Variables de entorno

Copia `frontend/.env.example` como `frontend/.env.local`. Todas las variables `VITE_` son públicas: nunca pongas secretos.

## Backend (`backend/`)

Java 25 + Spring Boot 4.2 + PostgreSQL 17 + Flyway. API REST en `/api/v1`, documentada con OpenAPI.

### Levantar la API con Docker (solo necesitas Docker Desktop)

```powershell
Copy-Item infra\.env.example infra\.env    # luego escribe una contraseña en DB_PASSWORD
docker compose -f infra/docker-compose.yml up --build
```

- Catálogo: http://localhost:8080/api/v1/properties
- Documentación interactiva: http://localhost:8080/swagger-ui
- Estado: http://localhost:8080/actuator/health

El perfil `dev` carga 12 inmuebles de ejemplo.

### Pruebas

Unitarias + integración contra PostgreSQL real (Testcontainers; requiere Docker):

```powershell
cd backend
mvn verify        # con JDK 25 y Maven 3.9 instalados
```

Sin JDK local, solo con Docker:

```powershell
docker run --rm -v "${PWD}\backend:/app" -v maven-repo:/root/.m2 -v /var/run/docker.sock:/var/run/docker.sock `
  -e TESTCONTAINERS_HOST_OVERRIDE=host.docker.internal -w /app maven:3.9-eclipse-temurin-25 mvn -B verify
```

### Endpoints (Fase 1)

| Método y ruta | Descripción |
|---|---|
| `GET /api/v1/properties` | Catálogo con filtros (`operation`, `property_type`, `commune`, `min_price`, `max_price`, `min_bedrooms`, `min_bathrooms`, `q`), orden (`sort_by`) y paginación (`page`, `page_size`) |
| `GET /api/v1/properties/{id}` · `/by-slug/{slug}` | Ficha del inmueble |
| `GET /api/v1/properties/featured?limit=` | Destacados disponibles |
| `POST /api/v1/leads` | Registrar un interesado (422 con `field_errors` si hay datos no válidos) |

## Antes de publicar

Sigue [`docs/05-checklist-despliegue.md`](docs/05-checklist-despliegue.md).
