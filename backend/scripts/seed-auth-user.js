/**
 * Script de utilidad para crear un usuario con contraseña hasheada (bcrypt).
 * Uso: node scripts/seed-auth-user.js [email] [password] [nombre]
 * Ejemplo: node scripts/seed-auth-user.js admin@test.com secret123 "Admin"
 *
 * Esquema esperado:
 *   usuarios: id_usuario, email, password, nombre, activo (1)
 *   usuario_rol: id_usuario, id_rol (asignar al menos un rol existente)
 */
require('dotenv').config();
const mysql = require('mysql2/promise');
const bcrypt = require('bcryptjs');

(async () => {
  try {
    const [usuario, password] = process.argv.slice(2);

    if (!usuario || !password) {
      console.log("Uso: node seed-auth-user.js usuario password");
      process.exit(1);
    }

    const hash = await bcrypt.hash(password, 10);

    const db = await mysql.createConnection({
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
    });

    await db.execute(
      `INSERT INTO usuarios (usuario, password)
       VALUES (?, ?)`,
      [usuario, hash]
    );

    console.log("✅ Usuario creado correctamente");
    process.exit(0);

  } catch (err) {
    console.error("Error:", err.message);
    process.exit(1);
  }
})();

