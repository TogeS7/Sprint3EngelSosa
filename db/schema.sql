const db = require('./database');
const fs = require('fs');
const path = require('path');

const findProductsJson = () => {
  const p = path.join(__dirname, '../src/models/products.json');
  return fs.existsSync(p) ? p : null;
};

const migrate = () => {
  console.log('\n🔄 MIGRANDO...\n');

  const jsonPath = findProductsJson();

  if (!jsonPath) {
    console.log('❌ No existe products.json');
    return;
  }

  const products = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));

  console.log('📦 Productos encontrados:', products.length);

  const insert = db.prepare(`
    INSERT OR IGNORE INTO products
    (id, name, price, description, image, category_id, stock, masPedido)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `);

  let count = 0;

  for (const p of products) {
    insert.run(
      p.id,
      p.nombre,
      p.precio,
      p.descripcion || '',
      p.img || '/img1.png',
      1,
      p.stock !== undefined ? p.stock : 10,
      p.masPedido ? 1 : 0
    );
    count++;
  }

  console.log(`✅ Migrados: ${count}`);
};

if (require.main === module) {
  migrate();
}

module.exports = { migrate };