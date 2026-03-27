# Gestión de Troqueles

Una aplicación web completa para la gestión de troqueles (molds/dies), incluyendo seguimiento de procesos, consumos de materiales, tiempos de producción, máquinas y biblioteca de troqueles. Para la empresa Smurfit Westrock
<img width="1619" height="806" alt="image" src="https://github.com/user-attachments/assets/8ee3ab1e-d04c-4b55-8619-a4f19934cc20" />

## Características

- **Autenticación y Autorización**: Sistema de login con JWT y roles/permisos.
- **Gestión de Troqueles**: Crear, editar, finalizar y archivar troqueles.
- **Biblioteca de Máquinas**: Catálogo de máquinas disponibles.
- **Control de Materiales**: Gestión de materiales y consumos.
- **Seguimiento de Tiempos**: Registro de tiempos de producción.
- **Reportes y Resúmenes**: Visualización de datos con gráficos.
- **Interfaz Moderna**: UI construida con React, Tailwind CSS y componentes de Radix UI.

## Tecnologías Utilizadas

### Backend
- **Node.js** con **Express.js**
- **MySQL** como base de datos
- **JWT** para autenticación
- **bcryptjs** para hashing de contraseñas
- **CORS** para manejo de solicitudes cross-origin

### Frontend
- **React** con **Vite** como bundler
- **TypeScript** para tipado
- **Tailwind CSS** para estilos
- **Radix UI** para componentes accesibles
- **React Router** para navegación
- **Axios** para llamadas a la API
- **Recharts** para gráficos

## Instalación

### Prerrequisitos
- Node.js (versión 16 o superior)
- MySQL (versión 8 o superior)
- npm o yarn

### Clonación del Repositorio
```bash
git clone https://github.com/tu-usuario/gestion-troqueles.git
cd gestion-troqueles
```

### Configuración de la Base de Datos
1. Crea una base de datos MySQL llamada `gestion_troqueles`.
2. Ejecuta los scripts SQL en `backend/config/`:
   - `schema.sql` para crear las tablas
   - `seed-data.sql` para datos iniciales
   - `create-consumo-table.sql` y `create-tipo-unidad-tables.sql` para tablas adicionales

### Configuración del Backend
1. Ve al directorio `backend`:
   ```bash
   cd backend
   ```
2. Instala las dependencias:
   ```bash
   npm install
   ```
3. Crea un archivo `.env` con las variables de entorno:
   ```
   DB_HOST=localhost
   DB_USER=tu_usuario_mysql
   DB_PASSWORD=tu_password_mysql
   DB_NAME=gestion_troqueles
   JWT_SECRET=tu_secreto_jwt_seguro
   JWT_EXPIRES_IN=7d
   PORT=3001
   ```
4. Crea un usuario de prueba:
   ```bash
   node scripts/seed-auth-user.js admin@test.com admin123 "Admin"
   ```

### Configuración del Frontend
1. Ve al directorio `frontend`:
   ```bash
   cd ../frontend
   ```
2. Instala las dependencias:
   ```bash
   npm install
   ```

## Uso

### Ejecutar el Backend
Desde el directorio `backend`:
```bash
npm run dev
```
El servidor se ejecutará en `http://localhost:3001`.

### Ejecutar el Frontend
Desde el directorio `frontend`:
```bash
npm run dev
```
La aplicación estará disponible en `http://localhost:5173`.

### Construir para Producción
Para el frontend:
```bash
npm run build
```

## Estructura del Proyecto

```
gestion-troqueles/
├── backend/
│   ├── config/
│   │   ├── db.js
│   │   └── scripts/
│   ├── src/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── routes/
│   │   ├── utils/
│   │   └── server.js
│   ├── package.json
│   └── AUTH_README.md
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── context/
│   │   ├── services/
│   │   └── ...
│   ├── package.json
│   ├── vite.config.ts
│   └── tailwind.config.js
└── README.md
```

## API Endpoints

### Autenticación
- `POST /api/auth/login` - Iniciar sesión
- `GET /api/auth/me` - Obtener información del usuario actual

### Troqueles
- `GET /api/troqueles` - Listar troqueles
- `POST /api/troqueles` - Crear troquel
- `PUT /api/troqueles/:id` - Actualizar troquel
- `DELETE /api/troqueles/:id` - Eliminar troquel

### Máquinas
- `GET /api/maquinas` - Listar máquinas
- `POST /api/maquinas` - Crear máquina

### Materiales
- `GET /api/materiales` - Listar materiales
- `POST /api/materiales` - Crear material

### Consumos
- `GET /api/consumos` - Listar consumos
- `POST /api/consumos` - Registrar consumo

### Tiempos
- `GET /api/tiempos` - Listar tiempos
- `POST /api/tiempos` - Registrar tiempo

## Contribución

1. Haz un fork del proyecto
2. Crea una rama para tu feature (`git checkout -b feature/nueva-funcionalidad`)
3. Commit tus cambios (`git commit -am 'Agrega nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/nueva-funcionalidad`)
5. Abre un Pull Request

## Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

## Contacto

Si tienes preguntas o sugerencias, por favor abre un issue en este repositorio.
Para mas información contactame al WhatsApp 3128540710
