const db = require("../../config/db");

const TABLE = "consumo_material";
const ID_COLUMN = "id_consumo";

function parseId(value) {
  const id = Number.parseInt(String(value), 10);
  return Number.isFinite(id) ? id : null;
}

async function list(_req, res) {
  try {
    const [rows] = await db.query(
      `SELECT 
        cm.id_consumo,
        cm.id_troquel,
        cm.id_material,
        cm.cantidad,
        cm.conversion,
        cm.fecha,
        t.num_troquel,
        t.planta,
        t.cliente,
        m.codigo_sap,
        m.descripcion AS material_descripcion,
        u.nombre AS unidad_nombre,
        tm.nombre AS tipo_material_nombre
       FROM consumo_material cm
       LEFT JOIN troqueles t ON cm.id_troquel = t.id_troquel
       LEFT JOIN material m ON cm.id_material = m.id_material
       LEFT JOIN unidad u ON m.id_unidad = u.id_unidad
       LEFT JOIN tipo_material tm ON m.id_tipo = tm.id_tipo
       ORDER BY cm.id_consumo DESC`,
      []
    );
    res.json(rows);
  } catch (error) {
    console.error("List consumos failed:", error);
    res.status(500).json({ ok: false, message: "DB ERROR" });
  }
}

async function create(req, res) {
  const body = req.body ?? {};
  const idTroquel = parseId(body.id_troquel);
  const idMaterial = parseId(body.id_material);
  const cantidad =
    body.cantidad != null ? Number(body.cantidad) : null;
  const conversion =
    body.conversion != null ? Number(body.conversion) : null;

  if (!idTroquel || !idMaterial) {
    return res
      .status(400)
      .json({ ok: false, message: "id_troquel e id_material son obligatorios" });
  }

  try {
    const [result] = await db.query(
      `INSERT INTO consumo_material (id_troquel, id_material, cantidad, conversion) VALUES (?, ?, ?, ?)`,
      [idTroquel, idMaterial, cantidad, conversion]
    );
    const [rows] = await db.query(
      `SELECT 
        cm.id_consumo,
        cm.id_troquel,
        cm.id_material,
        cm.cantidad,
        cm.conversion,
        cm.fecha,
        t.num_troquel,
        m.codigo_sap,
        m.descripcion AS material_descripcion,
        u.nombre AS unidad_nombre,
        tm.nombre AS tipo_material_nombre
       FROM consumo_material cm
       LEFT JOIN troqueles t ON cm.id_troquel = t.id_troquel
       LEFT JOIN material m ON cm.id_material = m.id_material
       LEFT JOIN unidad u ON m.id_unidad = u.id_unidad
       LEFT JOIN tipo_material tm ON m.id_tipo = tm.id_tipo
       WHERE cm.id_consumo = ?`,
      [result.insertId]
    );
    res.status(201).json(rows[0]);
  } catch (error) {
    console.error("Create consumo failed:", error);
    res.status(500).json({ ok: false, message: "DB ERROR" });
  }
}

module.exports = {
  list,
  create,
};
