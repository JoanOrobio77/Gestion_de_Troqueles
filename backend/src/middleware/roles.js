/**
 * Requiere que verifyToken se haya ejecutado antes (req.user existe).
 * requireRoles(['admin', 'operario']) permite si el usuario tiene al menos uno de esos roles.
 */
function requireRoles(allowedRoles) {
  if (!Array.isArray(allowedRoles) || allowedRoles.length === 0) {
    return (_req, _res, next) => next();
  }

  return (req, res, next) => {
    if (!req.user) {
      return res
        .status(401)
        .json({ ok: false, message: "No autenticado" });
    }
    const userRoles = req.user.roles || [];
    const hasRole = allowedRoles.some((r) => userRoles.includes(r));
    if (!hasRole) {
      return res
        .status(403)
        .json({ ok: false, message: "Sin permiso para esta acción" });
    }
    next();
  };
}

module.exports = { requireRoles };
