const Database = require('better-sqlite3');
const path = require('path');

const dbPath = path.join(__dirname, '../ecommerce.db');

console.log('📂 Ruta BD:', dbPath);

const db = new Database(dbPath);

db.pragma('foreign_keys = ON');

const initializeDatabase = () => {
  const schema = `
    CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY,
      name TEXT,
      price REAL,
      description TEXT,
      img TEXT,
      category_id INTEGER,
      stock INTEGER DEFAULT 10,
      masPedido INTEGER DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS categories (
      id INTEGER PRIMARY KEY,
      name TEXT
    );
  `;

  db.exec(schema);
  console.log('✅ Base de datos lista');
};

initializeDatabase();

module.exports = db;