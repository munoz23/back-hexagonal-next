# Sentinel API (Next.js) — Arquitectura Hexagonal

Backend API construido con **Next.js (App Router + Route Handlers)** siguiendo **Arquitectura Hexagonal + Clean + Repository** (puertos y adaptadores).

## Requisitos

- Node.js (recomendado: `>= 22.13.0` o `>= 24` por advertencias de engines)
- npm

## Instalación

```bash
cd web/sentinel-api
npm install
```

## Base de datos y migraciones (Prisma)

Este proyecto usa **SQLite** por defecto para que arranque sin dependencias externas.

1) Configura variables:

Archivo `.env`:

```env
DATABASE_URL="file:./dev.db"
```

2) Ejecuta migraciones:

```bash
npm run db:migrate
```

## Ejecutar en desarrollo

```bash
npm run dev
```

API (ejemplos):

- `GET /api/health`
- `GET /api/users`
- `POST /api/users`
- `GET /api/users/:id`
- `PATCH /api/users/:id`
- `DELETE /api/users/:id`
- `GET /api/skills`
- `GET /api/models`

## Importación de datos desde un Front

El endpoint `POST /api/import` recibe un JSON con `users`, `skills`, `models` para cargar información en la BD.(tambien se puede importar desde la carpeta postman)

Ejemplo:

```json
{
  "users": [
    { "email": "ana@acme.com", "passwordHash": "hash_super_seguro", "fullName": "Ana Pérez", "status": "ACTIVE" }
  ],
  "skills": [
    { "name": "Threat Hunting", "description": "Búsqueda proactiva de amenazas", "pricePerUnit": 10, "status": "ACTIVE" }
  ],
  "models": [
    { "name": "LLM-SEC", "description": "Modelo para análisis de seguridad", "pricePerUnit": 25, "status": "ACTIVE" }
  ]
}
```

## Estructura (Hexagonal)

Dentro de `src/`:

- `src/core/domain/`: Entidades y errores del dominio (núcleo).
- `src/core/application/`: Casos de uso (servicios de aplicación).
- `src/core/ports/`: Puertos (interfaces) — repositorios/contratos.
- `src/infra/`: Adaptadores de salida (Prisma, repositorios concretos).
- `src/interfaces/http/`: Adaptadores de entrada (helpers HTTP) y los Route Handlers en `src/app/api/*`.
- `src/server/container.ts`: composición (DI) para conectar puertos ↔ adaptadores.

## Notas

- El modelo inicial de BD implementa: `users`, `user_providers`, `api_keys`, `tokens`, `models`, `skills`, `user_models`, `user_skills`.
- Prisma Client se genera en `src/generated/prisma` (ignorado por git).

