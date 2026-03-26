const jwt = require("jsonwebtoken");
const db = require("../../config/db");

const JWT_SECRET = process.env.JWT_SECRET || "change_me";

/**
 * Verifica el token JWT y adjunta el usuario (sub, email, roles, permisos) en req.user.
 * Espera header: Authorization: Bearer <token>
 */
async function verifyToken(req, res, next) {
  const authHeader = req.headers.authorization;
  const token =
    authHeader && authHeader.startsWith("Bearer ")
      ? authHeader.slice(7)
      : null;

  if (!token) {
    return res
      .status(401)
      .json({ ok: false, message: "Token no proporcionado" });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    const [users] = await db.query(
      "SELECT id_usuario, usuario, activo FROM usuarios WHERE id_usuario = ? LIMIT 1",
      [decoded.sub]
    );
    if (!users.length || users[0].activo === 0 || users[0].activo === false) {
      return res.status(401).json({ ok: false, message: "Usuario no válido" });
    }

    req.user = {
      id_usuario: decoded.sub,
      usuario: decoded.usuario,
      nombre: users[0].nombre ?? users[0].usuario ?? "",
      roles: decoded.roles || [],
      permisos: decoded.permisos || [],
    };
    next();
  } catch (err) {
    if (err.name === "TokenExpiredError") {
      return res.status(401).json({ ok: false, message: "Token expirado" });
    }
    if (err.name === "JsonWebTokenError") {
      return res.status(401).json({ ok: false, message: "Token inválido" });
    }
    console.error("verifyToken error:", err);
    return res.status(500).json({ ok: false, message: "Error al verificar token" });
  }
}

module.exports = { verifyToken };
