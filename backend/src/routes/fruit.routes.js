const express = require('express');
const router = express.Router();

module.exports = function (db) {
  router.get('/', (req, res) => {
    const { color, in_season, name } = req.query;

    let sql = 'SELECT id, name, color, in_season FROM fruits WHERE 1=1';
    const params = [];

    if (color) {
      sql += ' AND LOWER(color) = LOWER(?)';
      params.push(color);
    }

    if (in_season !== undefined) {
      sql += ' AND in_season = ?';
      params.push(in_season === 'true' ? 1 : 0);
    }

    if (name) {
      sql += ' AND LOWER(name) LIKE LOWER(?)';
      params.push(`%${name}%`);
    }

    sql += ' ORDER BY name ASC';

    const fruits = db.prepare(sql).all(...params);

    const result = fruits.map((f) => ({
      ...f,
      in_season: Boolean(f.in_season),
    }));

    res.json(result);
  });

  return router;
};
