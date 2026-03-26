const db = require("../../config/db");

const BIBLIACO_FIELDS = [
  "id_troquel",
  "nota",
  "ubicacion",
  "gico",
  "referencia",
  "cliente",
  "maquina",
  "clave",
  "estilo",
  "largo",
  "ancho",
  "alto",
  "cabida",
  "descripcion",
];

function parseId(value) {
  const id = Number.parseInt(String(value), 10);
  return Number.isFinite(id) ? id : null;
}

function pickDefined(source, allowedFields) {
  const data = {};
  for (const field of allowedFields) {
    if (
      Object.prototype.hasOwnProperty.call(source, field) &&
      source[field] !== undefined
    ) {
      data[field] = source[field];
    }
  }
  return data;
}

async function list(_req, res) {
  try {
    const [rows] = await db.query(
      `SELECT 
        b.*,
        t.num_troquel,
        t.fecha_ingreso,
        t.fecha_finalizado,
        t.planta,
        t.cliente,
        t.ingeniero,
        e.nombre AS estado_nombre
       FROM bibliaco b
       LEFT JOIN troqueles t ON b.id_troquel = t.id_troquel
       LEFT JOIN estado_troquel e ON t.id_estado = e.id_estado
       ORDER BY b.id_bibliaco DESC`,
      []
    );
    res.json(rows);
  } catch (error) {
    console.error("List bibliaco failed:", error);
    res.status(500).json({ ok: false, message: "DB ERROR" });
  }
}

async function create(req, res) {
  const body = req.body ?? {};
  const idTroquel = parseId(body.id_troquel);
  if (!idTroquel) {
    return res
      .status(400)
      .json({ ok: false, message: "id_troquel es obligatorio" });
  }

  const data = pickDefined(body, BIBLIACO_FIELDS);
  if (!data.id_troquel) data.id_troquel = idTroquel;

  const columns = Object.keys(data);
  const placeholders = columns.map(() => "?").join(", ");
  const sqlInsert = `INSERT INTO bibliaco (${columns
    .map((c) => "`" + c + "`")
    .join(", ")}) VALUES (${placeholders})`;
  const values = columns.map((c) => data[c]);

  try {
    const [result] = await db.query(sqlInsert, values);
    await db.query(
      `UPDATE troqueles SET id_estado = 4 WHERE id_troquel = ?`,
      [idTroquel]
    );
    const [rows] = await db.query(
      `SELECT 
        b.*,
        t.num_troquel,
        t.planta,
        t.cliente,
        e.nombre AS estado_nombre
       FROM bibliaco b
       LEFT JOIN troqueles t ON b.id_troquel = t.id_troquel
       LEFT JOIN estado_troquel e ON t.id_estado = e.id_estado
       WHERE b.id_bibliaco = ?`,
      [result.insertId]
    );
    res.status(201).json(rows[0]);
  } catch (error) {
    console.error("Create bibliaco failed:", error);
    res.status(500).json({ ok: false, message: "DB ERROR" });
  }
}

module.exports = {
  list,
  create,
};
