# Autenticación JWT

## Esquema de tablas esperado

- **usuarios**: `id_usuario`, `email`, `password` (hash bcrypt), `nombre`, `activo` (0/1)
- **roles**: `id_rol`, `nombre`
- **permisos**: `id_permiso`, `nombre`
- **usuario_rol**: `id_usuario`, `id_rol`
- **rol_permiso**: `id_rol`, `id_permiso`

Si tu BD usa `id` en lugar de `id_usuario` en la tabla usuarios, ajusta las consultas en `src/controllers/auth.controller.js` y `src/middleware/auth.js`.

## Variables de entorno

En `.env`:

- `JWT_SECRET`: secreto para firmar los tokens (obligatorio en producción).
- `JWT_EXPIRES_IN`: opcional, ej. `7d`, `24h` (por defecto `7d`).

## Crear usuario de prueba

Desde la raíz del backend:

```bash
node scripts/seed-auth-user.js admin@test.com admin123 "Admin"
```

Luego asigna al menos un rol en `usuario_rol` para que el login devuelva roles/permisos.

## API

- `POST /api/auth/login` — body: `{ "email", "password" }` → `{ ok, token, user }`
- `GET /api/auth/me` — header `Authorization: Bearer <token>` → `{ ok, user }`

Las rutas `/api/actividades`, `/api/maquinas`, `/api/materiales`, `/api/troqueles` requieren token.

## Uso del middleware de roles

En una ruta que requiera roles concretos:

```js
const { verifyToken } = require("./middleware/auth");
const { requireRoles } = require("./middleware/roles");

router.get("/admin", verifyToken, requireRoles(["admin"]), (req, res) => { ... });
```
