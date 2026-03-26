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

function buildInsertQuery(table, data) {
  const columns = Object.keys(data);
  const placeholders = columns.map(() => "?").join(", ");
  const sql = `INSERT INTO \`${table}\` (${columns
    .map((c) => `\`${c}\``)
    .join(", ")}) VALUES (${placeholders})`;
  const values = columns.map((c) => data[c]);

  return { sql, values };
}

function buildUpdateQuery(table, idColumn, idValue, data) {
  const columns = Object.keys(data);
  const setClause = columns.map((c) => `\`${c}\` = ?`).join(", ");
  const sql = `UPDATE \`${table}\` SET ${setClause} WHERE \`${idColumn}\` = ?`;
  const values = columns.map((c) => data[c]).concat(idValue);

  return { sql, values };
}

module.exports = {
  pickDefined,
  buildInsertQuery,
  buildUpdateQuery,
};

