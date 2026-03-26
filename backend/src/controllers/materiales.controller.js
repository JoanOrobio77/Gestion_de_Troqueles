const db = require("../../config/db");
const {
  buildInsertQuery,
  buildUpdateQuery,
  pickDefined,
} = require("../utils/sql");

const TABLE = "material";
const ID_COLUMN = "id_material";
const ALLOWED_FIELDS = ["codigo_sap", "id_unidad", "descripcion", "id_tipo"];

function parseId(value) {
  const id = Number.parseInt(String(value), 10);
  return Number.isFinite(id) ? id : null;
}

async function list(req, res) {
  try {
    const idTipo = req.query.tipo != null ? parseId(req.query.tipo) : null;
    let sql = `
      SELECT m.id_material, m.codigo_sap, m.id_unidad, m.descripcion, m.id_tipo,
             t.nombre AS tipo_nombre, u.nombre AS unidad_nombre
      FROM \`${TABLE}\` m
      LEFT JOIN tipo_material t ON m.id_tipo = t.id_tipo
      LEFT JOIN unidad u ON m.id_unidad = u.id_unidad
      WHERE 1=1
    `;
    const values = [];
    if (idTipo != null) {
      sql += " AND m.id_tipo = ?";
      values.push(idTipo);
    }
    sql += ` ORDER BY m.\`${ID_COLUMN}\` DESC`;
    const [rows] = await db.query(sql, values);
    res.json(rows);
  } catch (error) {
    console.error("List materiales failed:", error);
    res.status(500).json({ ok: false, message: "DB ERROR" });
  }
}

async function listTipos(_req, res) {
  try {
    const [rows] = await db.query(
      "SELECT id_tipo, nombre FROM tipo_material ORDER BY nombre",
    );
    res.json(rows);
  } catch (error) {
    console.error("List tipos material failed:", error);
    res.status(500).json({ ok: false, message: "DB ERROR" });
  }
}

async function listUnidades(_req, res) {
  try {
    const [rows] = await db.query(
      "SELECT id_unidad, nombre FROM unidad ORDER BY nombre",
    );
    res.json(rows);
  } catch (error) {
    console.error("List unidades failed:", error);
    res.status(500).json({ ok: false, message: "DB ERROR" });
  }
}

async function getById(req, res) {
  const id = parseId(req.params.id);
  if (!id) return res.status(400).json({ ok: false, message: "Invalid id" });

  try {
    const [rows] = await db.query(
      `SELECT m.*, t.nombre AS tipo_nombre, u.nombre AS unidad_nombre
       FROM \`${TABLE}\` m
       LEFT JOIN tipo_material t ON m.id_tipo = t.id_tipo
       LEFT JOIN unidad u ON m.id_unidad = u.id_unidad
       WHERE m.\`${ID_COLUMN}\` = ?`,
      [id],
    );
    if (!rows.length) return res.status(404).json({ ok: false, message: "Not found" });
    res.json(rows[0]);
  } catch (error) {
    console.error("Get material failed:", error);
    res.status(500).json({ ok: false, message: "DB ERROR" });
  }
}

async function create(req, res) {
  const data = pickDefined(req.body ?? {}, ALLOWED_FIELDS);
  const fields = Object.keys(data);
  if (!fields.length) {
    return res.status(400).json({ ok: false, message: "No fields provided" });
  }

  try {
    const { sql, values } = buildInsertQuery(TABLE, data);
    const [result] = await db.query(sql, values);
    const [rows] = await db.query(
      `SELECT * FROM \`${TABLE}\` WHERE \`${ID_COLUMN}\` = ?`,
      [result.insertId],
    );
    res.status(201).json(rows[0]);
  } catch (error) {
    console.error("Create material failed:", error);
    res.status(500).json({ ok: false, message: "DB ERROR" });
  }
}

async function update(req, res) {
  const id = parseId(req.params.id);
  if (!id) return res.status(400).json({ ok: false, message: "Invalid id" });

  const data = pickDefined(req.body ?? {}, ALLOWED_FIELDS);
  const fields = Object.keys(data);
  if (!fields.length) {
    return res.status(400).json({ ok: false, message: "No fields provided" });
  }

  try {
    const { sql, values } = buildUpdateQuery(TABLE, ID_COLUMN, id, data);
    await db.query(sql, values);
    const [rows] = await db.query(
      `SELECT * FROM \`${TABLE}\` WHERE \`${ID_COLUMN}\` = ?`,
      [id],
    );
    if (!rows.length) return res.status(404).json({ ok: false, message: "Not found" });
    res.json(rows[0]);
  } catch (error) {
    console.error("Update material failed:", error);
    res.status(500).json({ ok: false, message: "DB ERROR" });
  }
}

async function remove(req, res) {
  const id = parseId(req.params.id);
  if (!id) return res.status(400).json({ ok: false, message: "Invalid id" });

  try {
    const [result] = await db.query(
      `DELETE FROM \`${TABLE}\` WHERE \`${ID_COLUMN}\` = ?`,
      [id],
    );
    if (result.affectedRows === 0) {
      return res.status(404).json({ ok: false, message: "Not found" });
    }
    res.status(204).end();
  } catch (error) {
    console.error("Delete material failed:", error);
    res.status(500).json({ ok: false, message: "DB ERROR" });
  }
}

module.exports = {
  list,
  listTipos,
  listUnidades,
  getById,
  create,
  update,
  remove,
};

