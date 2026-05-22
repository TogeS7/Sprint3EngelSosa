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

  // 1. Traemos las categorías de la base de datos para saber qué ID tiene cada una
  const categoriasDB = db.prepare('SELECT id, name FROM categories').all();
  const mapaCategorias = {};
  categoriasDB.forEach(cat => {
    mapaCategorias[cat.name.toLowerCase()] = cat.id;
  });

  const insert = db.prepare(`
    INSERT OR IGNORE INTO products
    (id, name, price, description, img, category_id, stock, masPedido)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `);

  let count = 0;

  for (const p of products) {
    // 2. Buscamos el ID real. Si tu JSON no tenía categoría o está mal escrita, le ponemos el ID de 'otros' (8)
    const nombreCatJSON = p.categoria ? p.categoria.toLowerCase() : 'otros';
    const idCategoriaReal = mapaCategorias[nombreCatJSON] || 8;

    insert.run(
      p.id,
      p.nombre,
      p.precio,
      p.descripcion || '',
      p.img || '/img1.png',
      idCategoriaReal, // ¡Acá mandamos el ID numérico real!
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