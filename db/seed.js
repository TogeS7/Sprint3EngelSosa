const db = require('./database');

const seed = () => {
  console.log('\n🌱 Insertando categorías...\n');

  try {
    const categories = [
      'electronica',
      'alimentos',
      'bebidas',
      'indumentaria',
      'juegos',
      'automotor',
      'hogar',
      'otros'
    ];

    const insertCategory = db.prepare(
      'INSERT OR IGNORE INTO categories (name) VALUES (?)'
    );

    let count = 0;
    categories.forEach(cat => {
      insertCategory.run(cat);
      count++;
    });

    console.log(`✅ ${count} categorías insertadas\n`);
    
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
};

if (require.main === module) {
  seed();
  process.exit(0);
}

module.exports = { seed };