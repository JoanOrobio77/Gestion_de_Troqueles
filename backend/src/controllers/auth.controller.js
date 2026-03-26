const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const db = require("../../config/db");

const JWT_SECRET = process.env.JWT_SECRET || "change_me";
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || "7d";
const DEBUG = process.env.DEBUG && process.env.DEBUG.includes("auth");

function log(...args) {
  if (DEBUG) {
    console.log("[auth]", ...args);
  }
}

/**
 * Normaliza usuario: trim.
 */
function normalizeUsuario(usuario) {
  if (usuario == null || typeof usuario !== "string") return "";
  return usuario.trim();
}

/**
 * Asegura que el hash de la BD sea string (mysql2 puede devolver Buffer).
 */
function ensureString(value) {
  if (value == null) return "";
  if (Buffer.isBuffer(value)) return value.toString("utf8");
  return String(value);
}

/**
 * Login: usuario/password → JWT + user.
 */
async function login(req, res) {
  const rawBody = req.body ?? {};
  const usuario = normalizeUsuario(rawBody.usuario);
  const password = rawBody.password != null ? String(rawBody.password) : "";

  log("req.body (raw):", JSON.stringify({ ...rawBody, password: rawBody.password ? "[REDACTED]" : undefined }));
  log("usuario normalizado:", JSON.stringify(usuario));
  log("password length:", password.length);

  if (!usuario || !password) {
    return res.status(400).json({
      ok: false,
      message: "Usuario y contraseña son requeridos",
    });
  }

  if (!JWT_SECRET || JWT_SECRET === "change_me") {
    console.warn("[auth] JWT_SECRET no definido o por defecto. Define JWT_SECRET en .env en producción.");
  }

  try {
    const [rows] = await db.query(
      "SELECT id_usuario, usuario, password, activo FROM usuarios WHERE usuario = ? LIMIT 1",
      [usuario]
    );

    log("SQL resultado: filas =", rows.length);
    if (rows.length) {
      log("Usuario encontrado id_usuario =", rows[0].id_usuario, "activo =", rows[0].activo);
      log("Hash en BD (primeros 20 chars):", ensureString(rows[0].password).slice(0, 20) + "...");
    }

    if (!rows || rows.length === 0) {
      return res.status(401).json({
        ok: false,
        message: "Usuario no encontrado",
      });
    }

    const user = rows[0];

    if (user.activo === 0 || user.activo === false || user.activo === "0") {
      return res.status(403).json({
        ok: false,
        message: "Usuario desactivado",
      });
    }

    const hashFromDb = ensureString(user.password);
    if (!hashFromDb) {
      log("ERROR: password en BD vacío para usuario", user.id_usuario);
      return res.status(500).json({
        ok: false,
        message: "Error en el servidor: configuración de usuario inválida",
      });
    }

    let match = false;
    try {
      match = await bcrypt.compare(password, hashFromDb);
    } catch (bcryptErr) {
      log("bcrypt.compare error:", bcryptErr.message);
      return res.status(500).json({
        ok: false,
        message: "Error en el servidor al verificar contraseña",
      });
    }

    log("bcrypt.compare resultado:", match);

    if (!match) {
      return res.status(401).json({
        ok: false,
        message: "Contraseña incorrecta",
      });
    }

    // Roles y permisos (opcional; si las tablas no existen, se ignora)
    let roles = [];
    let permisos = [];
    try {
      const [rolesRows] = await db.query(
        `SELECT r.id_rol, COALESCE(r.nombre_rol, r.nombre) AS rol 
         FROM usuario_rol ur
         INNER JOIN roles r ON r.id_rol = ur.id_rol
         WHERE ur.id_usuario = ?`,
        [user.id_usuario]
      );
      roles = (rolesRows || []).map((r) => r.rol || r.nombre).filter(Boolean);
      const [permRows] = await db.query(
        `SELECT DISTINCT COALESCE(p.nombre_permiso, p.nombre) AS permiso 
         FROM rol_permiso rp
         INNER JOIN permisos p ON p.id_permiso = rp.id_permiso
         INNER JOIN usuario_rol ur ON ur.id_rol = rp.id_rol
         WHERE ur.id_usuario = ?`,
        [user.id_usuario]
      );
      permisos = (permRows || []).map((p) => p.permiso || p.nombre).filter(Boolean);
    } catch (err) {
      log("Roles/permisos (no crítico):", err.message);
    }

    const payload = {
      sub: user.id_usuario,
      usuario: user.usuario,
      roles,
      permisos,
    };
    const token = jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
    if (!token || typeof token !== "string") {
      return res.status(500).json({ ok: false, message: "Error al generar token" });
    }

    log("Login exitoso, id_usuario:", user.id_usuario);

    // Respuesta plana: data.token y data.user en el frontend (axios pone el body en response.data)
    res.json({
      ok: true,
      token: token,
      user: {
        id_usuario: user.id_usuario,
        usuario: user.usuario,
        nombre: user.nombre ?? user.usuario ?? "",
        roles,
        permisos,
      },
    });
  } catch (error) {
    console.error("[auth] Login error:", error);
    res.status(500).json({
      ok: false,
      message: "Error en el servidor",
    });
  }
}

/** Requiere middleware auth (req.user ya definido). */
async function me(req, res) {
  try {
    res.json({ ok: true, user: req.user });
  } catch (error) {
    console.error("[auth] Me failed:", error);
    res.status(500).json({ ok: false, message: "Error en el servidor" });
  }
}

module.exports = {
  login,
  me,
};
