const cartService = require('../services/cartService');

const cartController = {

    viewCart: (req, res) => {
        const cart = cartService.getCart(req);

        // 🔥 EXACTAMENTE lo mismo que antes
        res.render('pages/cart', { 
            cart: cart.items,
            cartItems: cart.items,
            total: cart.total,
            cartCount: req.session.cart ? req.session.cart.length : 0,
            vista: 'cart'
        });
    },

    addToCart: (req, res) => {
        const cantidadAAgregar = req.body.cantidad 
            ? parseInt(req.body.cantidad) 
            : 1;

        for (let i = 0; i < cantidadAAgregar; i++) {
            const result = cartService.addProduct(req, req.params.productId);

            if (result.error) {
                return res.status(result.status).send(result.message);
            }
        }

        res.redirect('/cart');
    },

    increase: (req, res) => {
        const result = cartService.increaseQuantity(req, req.params.productId);

        if (result.error) {
            return res.status(result.status).send(result.message);
        }

        res.redirect('/cart');
    },

    decrease: (req, res) => {
        const result = cartService.decreaseQuantity(req, req.params.productId);

        if (result.error) {
            return res.status(result.status).send(result.message);
        }

        res.redirect('/cart');
    },

    clearCart: (req, res) => {
        cartService.clearCart(req);
        res.redirect('/cart');
    }
};

module.exports = cartController;