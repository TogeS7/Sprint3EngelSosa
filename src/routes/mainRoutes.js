const express = require('express');
const router = express.Router();
const mainController = require('../controllers/mainController');

// ======================
// HOME
// ======================
router.get('/', mainController.home);

// ======================
// AUTENTICACIÓN
// ======================
router.get('/login', mainController.login);
router.get('/register', mainController.register);

// ======================
// CARRITO Y CHECKOUT
// ======================
// Recordá que las rutas de agregar/quitar están en cartRoutes.js
router.get('/checkout', mainController.checkout); 

// ======================
// PRODUCTOS Y CATEGORÍAS
// ======================
// Buscador (US #19)
router.get('/search', mainController.search);

// Categorías (US #10)
router.get('/categories/:category', mainController.category);

// Detalle de producto (US #9 y #17)
router.get('/infoprodu/:id', mainController.productDetail);

// Redirección de seguridad
router.get('/infoprodu', (req, res) => {
    res.redirect('/infoprodu/1'); 
});

module.exports = router;