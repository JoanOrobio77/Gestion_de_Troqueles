const db = require("../../config/db");
const {
  buildInsertQuery,
  buildUpdateQuery,
  pickDefined,
} = require("../utils/sql");

const TABLE = "troqueles";
const ID_COLUMN = "id_troquel";
const ALLOWED_FIELDS = [
  "num_troquel",
  "fecha_ingreso",
  "fecha_estimada",
  "planta",
  "cliente",
  "id_maquina",
  "ingeniero",
  "observaciones",
  "id_estado",
];

function parseId(value) {
  const id = Number.parseInt(String(value), 10);
  return Number.isFinite(id) ? id : null;
}

async function list(_req, res) {
  try {
    const [rows] = await db.query(
      `SELECT t.*, e.nombre AS estado_nombre 
       FROM \`${TABLE}\` t 
       LEFT JOIN estado_troquel e ON t.id_estado = e.id_estado 
       ORDER BY t.\`${ID_COLUMN}\` DESC`,
      []
    );
    res.json(rows);
  } catch (error) {
    console.error("List troqueles failed:", error);
    res.status(500).json({ ok: false, message: "DB ERROR" });
  }
}

async function listEnProceso(_req, res) {
  try {
    const [rows] = await db.query(
      `SELECT t.*, e.nombre AS estado_nombre 
       FROM \`${TABLE}\` t 
       LEFT JOIN estado_troquel e ON t.id_estado = e.id_estado 
       WHERE t.id_estado = 1 
       ORDER BY t.\`${ID_COLUMN}\` DESC`,
      []
    );
    res.json(rows);
  } catch (error) {
    console.error("List troqueles en proceso failed:", error);
    res.status(500).json({ ok: false, message: "DB ERROR" });
  }
}

async function listDesarrollo(_req, res) {
  try {
    const [rows] = await db.query(
      `SELECT t.*, e.nombre AS estado_nombre 
       FROM \`${TABLE}\` t 
       LEFT JOIN estado_troquel e ON t.id_estado = e.id_estado 
       WHERE t.id_estado = 2 
       ORDER BY t.\`${ID_COLUMN}\` DESC`,
      []
    );
    res.json(rows);
  } catch (error) {
    console.error("List troqueles desarrollo failed:", error);
    res.status(500).json({ ok: false, message: "DB ERROR" });
  }
}

async function listFinalizados(_req, res) {
  try {
    const [rows] = await db.query(
      `SELECT t.*, e.nombre AS estado_nombre 
       FROM \`${TABLE}\` t 
       LEFT JOIN estado_troquel e ON t.id_estado = e.id_estado 
       WHERE t.id_estado = 3 
       ORDER BY t.\`${ID_COLUMN}\` DESC`,
      []
    );
    res.json(rows);
  } catch (error) {
    console.error("List troqueles finalizados failed:", error);
    res.status(500).json({ ok: false, message: "DB ERROR" });
  }
}

async function getById(req, res) {
  const id = parseId(req.params.id);
  if (!id) return res.status(400).json({ ok: false, message: "Invalid id" });

  try {
    const [rows] = await db.query(
      `SELECT t.*, e.nombre AS estado_nombre 
       FROM \`${TABLE}\` t 
       LEFT JOIN estado_troquel e ON t.id_estado = e.id_estado 
       WHERE t.\`${ID_COLUMN}\` = ?`,
      [id]
    );
    if (!rows.length)
      return res.status(404).json({ ok: false, message: "Not found" });
    res.json(rows[0]);
  } catch (error) {
    console.error("Get troquel failed:", error);
    res.status(500).json({ ok: false, message: "DB ERROR" });
  }
}

async function create(req, res) {
  const data = pickDefined(req.body ?? {}, ALLOWED_FIELDS);
  if (data.id_estado === undefined) data.id_estado = 1;
  const fields = Object.keys(data);
  if (!fields.length) {
    return res.status(400).json({ ok: false, message: "No fields provided" });
  }

  try {
    const { sql, values } = buildInsertQuery(TABLE, data);
    const [result] = await db.query(sql, values);
    const [rows] = await db.query(
      `SELECT t.*, e.nombre AS estado_nombre 
       FROM \`${TABLE}\` t 
       LEFT JOIN estado_troquel e ON t.id_estado = e.id_estado 
       WHERE t.\`${ID_COLUMN}\` = ?`,
      [result.insertId]
    );
    res.status(201).json(rows[0]);
  } catch (error) {
    console.error("Create troquel failed:", error);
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
      `SELECT t.*, e.nombre AS estado_nombre 
       FROM \`${TABLE}\` t 
       LEFT JOIN estado_troquel e ON t.id_estado = e.id_estado 
       WHERE t.\`${ID_COLUMN}\` = ?`,
      [id]
    );
    if (!rows.length)
      return res.status(404).json({ ok: false, message: "Not found" });
    res.json(rows[0]);
  } catch (error) {
    console.error("Update troquel failed:", error);
    res.status(500).json({ ok: false, message: "DB ERROR" });
  }
}

async function remove(req, res) {
  const id = parseId(req.params.id);
  if (!id) return res.status(400).json({ ok: false, message: "Invalid id" });

  try {
    const [result] = await db.query(
      `DELETE FROM \`${TABLE}\` WHERE \`${ID_COLUMN}\` = ?`,
      [id]
    );
    if (result.affectedRows === 0) {
      return res.status(404).json({ ok: false, message: "Not found" });
    }
    res.status(204).end();
  } catch (error) {
    console.error("Delete troquel failed:", error);
    res.status(500).json({ ok: false, message: "DB ERROR" });
  }
}

async function iniciar(req, res) {
  const id = parseId(req.params.id);
  if (!id) return res.status(400).json({ ok: false, message: "Invalid id" });

  try {
    const [result] = await db.query(
      `UPDATE \`${TABLE}\` SET id_estado = 2 WHERE \`${ID_COLUMN}\` = ?`,
      [id]
    );
    if (result.affectedRows === 0) {
      return res.status(404).json({ ok: false, message: "Not found" });
    }
    const [rows] = await db.query(
      `SELECT t.*, e.nombre AS estado_nombre 
       FROM \`${TABLE}\` t 
       LEFT JOIN estado_troquel e ON t.id_estado = e.id_estado 
       WHERE t.\`${ID_COLUMN}\` = ?`,
      [id]
    );
    res.json(rows[0]);
  } catch (error) {
    console.error("Iniciar troquel failed:", error);
    res.status(500).json({ ok: false, message: "DB ERROR" });
  }
}

async function finalizar(req, res) {
  const id = parseId(req.params.id);
  if (!id) return res.status(400).json({ ok: false, message: "Invalid id" });

  try {
    const [result] = await db.query(
      `UPDATE \`${TABLE}\` SET id_estado = 3, fecha_finalizado = CURDATE() WHERE \`${ID_COLUMN}\` = ?`,
      [id]
    );
    if (result.affectedRows === 0) {
      return res.status(404).json({ ok: false, message: "Not found" });
    }
    const [rows] = await db.query(
      `SELECT t.*, e.nombre AS estado_nombre 
       FROM \`${TABLE}\` t 
       LEFT JOIN estado_troquel e ON t.id_estado = e.id_estado 
       WHERE t.\`${ID_COLUMN}\` = ?`,
      [id]
    );
    res.json(rows[0]);
  } catch (error) {
    console.error("Finalizar troquel failed:", error);
    res.status(500).json({ ok: false, message: "DB ERROR" });
  }
}

async function obsoleto(req, res) {
  const id = parseId(req.params.id);
  if (!id) return res.status(400).json({ ok: false, message: "Invalid id" });

  try {
    const [result] = await db.query(
      `UPDATE \`${TABLE}\` SET id_estado = 5 WHERE \`${ID_COLUMN}\` = ?`,
      [id]
    );
    if (result.affectedRows === 0) {
      return res.status(404).json({ ok: false, message: "Not found" });
    }
    const [rows] = await db.query(
      `SELECT t.*, e.nombre AS estado_nombre 
       FROM \`${TABLE}\` t 
       LEFT JOIN estado_troquel e ON t.id_estado = e.id_estado 
       WHERE t.\`${ID_COLUMN}\` = ?`,
      [id]
    );
    res.json(rows[0]);
  } catch (error) {
    console.error("Marcar obsoleto failed:", error);
    res.status(500).json({ ok: false, message: "DB ERROR" });
  }
}

async function reactivar(req, res) {
  const id = parseId(req.params.id);
  if (!id) return res.status(400).json({ ok: false, message: "Invalid id" });

  try {
    const [result] = await db.query(
      `UPDATE \`${TABLE}\` SET id_estado = 1 WHERE \`${ID_COLUMN}\` = ?`,
      [id]
    );
    if (result.affectedRows === 0) {
      return res.status(404).json({ ok: false, message: "Not found" });
    }
    const [rows] = await db.query(
      `SELECT t.*, e.nombre AS estado_nombre 
       FROM \`${TABLE}\` t 
       LEFT JOIN estado_troquel e ON t.id_estado = e.id_estado 
       WHERE t.\`${ID_COLUMN}\` = ?`,
      [id]
    );
    res.json(rows[0]);
  } catch (error) {
    console.error("Reactivar troquel failed:", error);
    res.status(500).json({ ok: false, message: "DB ERROR" });
  }
}

module.exports = {
  list,
  listEnProceso,
  listDesarrollo,
  listFinalizados,
  getById,
  create,
  update,
  remove,
  iniciar,
  finalizar,
  obsoleto,
  reactivar,
};
