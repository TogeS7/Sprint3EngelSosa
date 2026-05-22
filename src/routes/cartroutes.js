const express = require('express');
const router = express.Router();
const cartController = require('../controllers/cartController');

router.get('/cart', cartController.viewCart);
router.post('/cart/add/:productId', cartController.addToCart);
router.post('/cart/increase/:productId', cartController.increase);
router.post('/cart/decrease/:productId', cartController.decrease);
router.post('/cart/clear', cartController.clearCart);

module.exports = router;