const db = require("../../config/db");

function parseId(value) {
  const id = Number.parseInt(String(value), 10);
  return Number.isFinite(id) ? id : null;
}

async function list(_req, res) {
  try {
    const [rows] = await db.query(
      `SELECT 
        t.id_tiempo,
        t.id_troquel,
        t.id_operario,
        t.id_tipo_actividad,
        t.ficha,
        t.fecha,
        t.horas,
        t.estado,
        tr.num_troquel,
        tr.planta,
        tr.cliente,
        o.nombre AS operario_nombre,
        ta.nombre AS tipo_actividad_nombre
       FROM tiempos t
       LEFT JOIN troqueles tr ON t.id_troquel = tr.id_troquel
       LEFT JOIN operarios o ON t.id_operario = o.id_operario
       LEFT JOIN tipo_actividad ta ON t.id_tipo_actividad = ta.id_tipo_actividad
       ORDER BY t.id_tiempo DESC`,
      []
    );
    res.json(rows);
  } catch (error) {
    console.error("List tiempos failed:", error);
    res.status(500).json({ ok: false, message: "DB ERROR" });
  }
}

async function create(req, res) {
  const body = req.body ?? {};
  const idTroquel = parseId(body.id_troquel);
  const idOperario = parseId(body.id_operario);
  const idTipoActividad = parseId(body.id_tipo_actividad);
  const ficha = body.ficha != null ? String(body.ficha).trim() : null;
  const fecha = body.fecha || null;
  const horas =
    body.horas != null ? Number(body.horas) : null;

  if (!idTroquel || !idOperario || !idTipoActividad) {
    return res.status(400).json({
      ok: false,
      message: "id_troquel, id_operario e id_tipo_actividad son obligatorios",
    });
  }

  try {
    const [result] = await db.query(
      `INSERT INTO tiempos (id_troquel, id_operario, id_tipo_actividad, ficha, fecha, horas) VALUES (?, ?, ?, ?, ?, ?)`,
      [idTroquel, idOperario, idTipoActividad, ficha, fecha, horas]
    );
    const [rows] = await db.query(
      `SELECT 
        t.id_tiempo,
        t.id_troquel,
        t.id_operario,
        t.id_tipo_actividad,
        t.ficha,
        t.fecha,
        t.horas,
        t.estado,
        tr.num_troquel,
        o.nombre AS operario_nombre,
        ta.nombre AS tipo_actividad_nombre
       FROM tiempos t
       LEFT JOIN troqueles tr ON t.id_troquel = tr.id_troquel
       LEFT JOIN operarios o ON t.id_operario = o.id_operario
       LEFT JOIN tipo_actividad ta ON t.id_tipo_actividad = ta.id_tipo_actividad
       WHERE t.id_tiempo = ?`,
      [result.insertId]
    );
    res.status(201).json(rows[0]);
  } catch (error) {
    console.error("Create tiempo failed:", error);
    res.status(500).json({ ok: false, message: "DB ERROR" });
  }
}

module.exports = {
  list,
  create,
};
