const db = require('./db/database');
const express = require('express');
const path = require('path');
const expressLayouts = require('express-ejs-layouts'); 
const session = require('express-session'); // Herramienta para la memoria del carrito

const app = express();

// 1. Configuración del motor de vistas (EJS)
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'src/views'));

// 2. ACTIVAMOS EL LAYOUT (Molde maestro)
app.use(expressLayouts);
app.set('layout', 'layouts/main');
app.set("layout extractScripts", true);
app.set("layout extractStyles", true);

// 3. MIDDLEWARES PARA LEER FORMULARIOS POST (Clave para agregar productos)
app.use(express.urlencoded({ extended: false }));
app.use(express.json());

// 4. CONFIGURAMOS LA SESIÓN (La "memoria" que arregla el error de undefined)
app.use(session({
    secret: 'secreto_tienda_es', 
    resave: false,
    saveUninitialized: true
}));

// 5. Archivos estáticos (Donde tenés tus imágenes y CSS)
app.use(express.static('assets')); 

// 6. Requerimos y usamos las rutas
const mainRoutes = require('./src/routes/mainRoutes');
const cartRoutes = require('./src/routes/cartRoutes');

app.use('/', mainRoutes);
app.use('/', cartRoutes); // Rutas del carrito de tu amigo

// 7. Middleware de Error 404 (Gengar)
app.use((req, res, next) => {
    res.status(404).render('pages/error', { 
        mensaje: 'Parece que Gengar nos desvió del camino. La URL ingresada no existe en nuestra tienda.',
        layout: false 
    });
});

// 8. Lanzamiento del servidor
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Servidor MVC corriendo en http://localhost:${PORT} 🚀`);
});