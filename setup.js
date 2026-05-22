#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log('\n');
console.log('╔═══════════════════════════════════════════╗');
console.log('║  🚀 SETUP AUTOMÁTICO - SPRINT ENGELSOSA  ║');
console.log('╚═══════════════════════════════════════════╝\n');

// Paso 1: Verificar estructura
console.log('📂 Verificando estructura...\n');

const requiredDirs = ['src', 'db'];
const requiredFiles = ['app.js', 'package.json'];

let allOk = true;

requiredDirs.forEach(dir => {
  if (fs.existsSync(dir)) {
    console.log(`✅ Carpeta ${dir}/ existe`);
  } else {
    console.log(`⚠️  Crear carpeta: mkdir ${dir}`);
  }
});

requiredFiles.forEach(file => {
  if (fs.existsSync(file)) {
    console.log(`✅ Archivo ${file} existe`);
  } else {
    console.log(`⚠️  Archivo ${file} no encontrado`);
  }
});

// Paso 2: Verificar si database.js está en app.js
console.log('\n🔍 Verificando app.js...\n');

const appPath = path.join(process.cwd(), 'app.js');
if (fs.existsSync(appPath)) {
  const appContent = fs.readFileSync(appPath, 'utf8');
  
  if (appContent.includes("require('./db/database')")) {
    console.log('✅ app.js ya tiene require database');
  } else {
    console.log('⚠️  Agrega esta línea al INICIO de app.js:');
    console.log('   const db = require(\'./db/database\');\n');
    allOk = false;
  }
}

// Paso 3: Verificar package.json
console.log('🔍 Verificando package.json...\n');

const pkgPath = path.join(process.cwd(), 'package.json');
if (fs.existsSync(pkgPath)) {
  const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));
  
  if (pkg.scripts && pkg.scripts.migrate && pkg.scripts.seed) {
    console.log('✅ package.json tiene scripts migrate y seed');
  } else {
    console.log('⚠️  package.json necesita actualizar scripts');
    console.log('   Agrega en "scripts":');
    console.log('   "migrate": "node db/migrate.js",');
    console.log('   "seed": "node db/seed.js"\n');
    allOk = false;
  }
}

// Paso 4: Instalar dependencias
console.log('📦 Instalando dependencias...\n');

try {
  execSync('npm install', { stdio: 'inherit' });
  console.log('\n✅ Dependencias instaladas\n');
} catch (error) {
  console.error('❌ Error instalando:', error.message);
  allOk = false;
}

// Paso 5: Crear base de datos
console.log('🗄️  Creando base de datos...\n');

try {
  require('./db/database');
  console.log('✅ Base de datos creada\n');
} catch (error) {
  console.error('❌ Error creando BD:', error.message);
  allOk = false;
}

// Paso 6: Insertar categorías
console.log('🌱 Insertando categorías...\n');

try {
  execSync('node db/seed.js', { stdio: 'inherit' });
  console.log('\n✅ Categorías insertadas\n');
} catch (error) {
  console.error('❌ Error:', error.message);
  allOk = false;
}

// Paso 7: Migrar datos
console.log('🔄 Migrando datos...\n');

try {
  execSync('node db/migrate.js', { stdio: 'inherit' });
  console.log('\n✅ Datos migrados\n');
} catch (error) {
  console.error('❌ Error:', error.message);
  allOk = false;
}

// Resultado final
console.log('╔═══════════════════════════════════════════╗');
if (allOk) {
  console.log('║  ✅ SETUP COMPLETADO                     ║');
  console.log('║                                           ║');
  console.log('║  Ahora ejecuta:                          ║');
  console.log('║  npm start                               ║');
  console.log('╚═══════════════════════════════════════════╝\n');
} else {
  console.log('║  ⚠️  REVISAR PASOS ANTERIORES            ║');
  console.log('╚═══════════════════════════════════════════╝\n');
}

process.exit(allOk ? 0 : 1);
