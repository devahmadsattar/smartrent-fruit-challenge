const Database = require('better-sqlite3');
const path = require('path');
const fruitList = require('../fruitList.json');

const DB_PATH = process.env.DB_PATH || path.join(__dirname, '..', 'fruits.db');

function createDatabase(dbPath = DB_PATH) {
  const db = new Database(dbPath);

  db.exec(`
    CREATE TABLE IF NOT EXISTS fruits (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      color TEXT NOT NULL,
      in_season BOOLEAN NOT NULL
    )
  `);

  const count = db.prepare('SELECT COUNT(*) as count FROM fruits').get();
  if (count.count === 0) {
    const insert = db.prepare('INSERT INTO fruits (name, color, in_season) VALUES (?, ?, ?)');
    const seedMany = db.transaction((fruits) => {
      for (const fruit of fruits) {
        insert.run(fruit.name, fruit.color, fruit.in_season ? 1 : 0);
      }
    });
    seedMany(fruitList);
  }

  return db;
}

module.exports = createDatabase;
