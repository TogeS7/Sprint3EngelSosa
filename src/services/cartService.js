const productsService = require('./productsService');

// ======================
// 🛠️ UTILIDADES
// ======================

// Inicializar carrito en sesión
const initCart = (req) => {
    if (!req.session.cart) {
        req.session.cart = [];
    }
};

// ======================
// 📦 VALIDACIONES
// ======================

const validateProductExists = (productId) => {
    const result = productsService.getProductById(productId);

    if (result.error) return false;

    return true;
};

const getRealPrice = (productId) => {
    const result = productsService.getProductById(productId);

    if (result.error) return null;

    return result.data.precio; // 👈 usamos el adaptado
};

// ======================
// 📦 CARRITO CON DATOS REALES
// ======================

const getCart = (req) => {
    initCart(req);

    const cartItems = req.session.cart.map(item => {
        const result = productsService.getProductById(item.productId);

        if (result.error) return null;

        return {
            ...result.data,
            quantity: item.quantity,
            subtotal: result.data.precio * item.quantity
        };
    }).filter(item => item !== null);

    const total = cartItems.reduce((sum, item) => sum + item.subtotal, 0);

    return {
        items: cartItems,
        total,
        count: cartItems.reduce((sum, item) => sum + item.quantity, 0)
    };
};

// ======================
// ➕ AGREGAR PRODUCTO
// ======================

const addProduct = (req, productId) => {
    initCart(req);

    // 🔥 VALIDAR ID
    const normalized = productsService.normalizeId(productId);
    if (normalized.error) return normalized;

    // 🔥 VALIDAR EXISTENCIA
    const productCheck = productsService.getProductById(normalized.value);
    if (productCheck.error) return productCheck;

    const existingItem = req.session.cart.find(
        item => item.productId === normalized.value
    );

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        req.session.cart.push({
            productId: normalized.value,
            quantity: 1
        });
    }

    return { error: false };
};

// ======================
// ➕ AUMENTAR
// ======================

const increaseQuantity = (req, productId) => {
    initCart(req);

    const normalized = productsService.normalizeId(productId);
    if (normalized.error) return normalized;

    const item = req.session.cart.find(
        i => i.productId === normalized.value
    );

    if (item) item.quantity += 1;

    return { error: false };
};

// ======================
// ➖ DISMINUIR
// ======================

const decreaseQuantity = (req, productId) => {
    initCart(req);

    const normalized = productsService.normalizeId(productId);
    if (normalized.error) return normalized;

    const item = req.session.cart.find(
        i => i.productId === normalized.value
    );

    if (item) {
        item.quantity -= 1;

        if (item.quantity <= 0) {
            req.session.cart = req.session.cart.filter(
                i => i.productId !== normalized.value
            );
        }
    }

    return { error: false };
};

// ======================
// ❌ ELIMINAR
// ======================

const removeProduct = (req, productId) => {
    initCart(req);

    const normalized = productsService.normalizeId(productId);
    if (normalized.error) return normalized;

    req.session.cart = req.session.cart.filter(
        item => item.productId !== normalized.value
    );

    return { error: false };
};

// ======================
// 🧹 VACIAR
// ======================

const clearCart = (req) => {
    req.session.cart = [];
};

// ======================
// 💰 TOTAL
// ======================

const calculateTotal = (req) => {
    const cart = getCart(req);
    return cart.total;
};

// ======================
// EXPORTS
// ======================

module.exports = {
    getCart,
    addProduct,
    increaseQuantity,
    decreaseQuantity,
    removeProduct,
    clearCart,
    calculateTotal,
    validateProductExists,
    getRealPrice
};