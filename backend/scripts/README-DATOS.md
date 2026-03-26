# Cargar datos desde la base de datos

Para que la aplicación muestre datos al abrir las pantallas, la base de datos debe tener las tablas creadas y, opcionalmente, datos de ejemplo.

## 1. Crear la base de datos (si no existe)

```bash
mysql -u root -p -e "CREATE DATABASE IF NOT EXISTS troqueles CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"
```

## 2. Crear las tablas

Desde la carpeta `backend`:

```bash
mysql -u root -p troqueles < scripts/schema.sql
```

(O desde MySQL: `USE troqueles; SOURCE C:/ruta/completa/backend/scripts/schema.sql;`)

## 3. Insertar datos de ejemplo (opcional)

```bash
mysql -u root -p troqueles < scripts/seed-data.sql
```

Ejecutar **una sola vez**; si lo ejecutas varias veces se duplicarán los registros.

## 4. Comprobar conexión

- Backend: en `.env` deben estar `DB_HOST`, `DB_USER`, `DB_PASSWORD`, `DB_NAME` (por ejemplo `troqueles`).
- Frontend: en `.env` debe estar `VITE_API_URL` apuntando al backend (ej. `http://localhost:4000` o la IP del servidor).
- Iniciar backend: `npm run dev` en `backend`.
- Iniciar frontend: `npm run dev` en `frontend`.
- Iniciar sesión en la app para que las peticiones lleven el token; las rutas de datos requieren autenticación.

Después de esto, al entrar en cada módulo (Troqueles en proceso, Biblioteca, Materiales, Tiempos, Consumos, etc.) se cargarán los datos desde MySQL.
