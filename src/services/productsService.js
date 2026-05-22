const db = require('../../db/database');

// ======================
// 🛠️ UTILIDADES
// ======================

const normalizeId = (id) => {
    const parsedId = Number(id);

    if (!Number.isInteger(parsedId)) {
        return {
            error: true,
            status: 400,
            message: 'El ID proporcionado no es válido (debe ser numérico).'
        };
    }

    return {
        error: false,
        value: parsedId
    };
};

// ======================
// 📦 PRODUCTOS
// ======================

const getAllProducts = (sort) => {
    try {
        let query = 'SELECT * FROM products';

        if (sort === 'asc') query += ' ORDER BY price ASC';
        if (sort === 'desc') query += ' ORDER BY price DESC';

        return db.prepare(query).all();

    } catch (error) {
        console.error('getAllProducts:', error.message);
        return [];
    }
};

const getProductById = (id) => {
    const normalized = normalizeId(id);

    if (normalized.error) return normalized;

    try {
        const product = db.prepare(
            'SELECT * FROM products WHERE id = ?'
        ).get(normalized.value);

        if (!product) {
            return {
                error: true,
                status: 404,
                message: 'Producto no encontrado'
            };
        }

        return {
            error: false,
            data: product
        };

    } catch (error) {
        console.error('getProductById:', error.message);
        return {
            error: true,
            status: 500,
            message: 'Error interno del servidor'
        };
    }
};

const getProductsByCategory = (categoryName) => {
    try {
        if (!categoryName) return getAllProducts();

        // Cruzamos products con categories para buscar por el nombre de la categoría (ej: "electronica")
        return db.prepare(`
            SELECT p.* FROM products p
            JOIN categories c ON p.category_id = c.id
            WHERE LOWER(c.name) = LOWER(?)
        `).all(categoryName);

    } catch (error) {
        console.error('Error en getProductsByCategory:', error.message);
        return [];
    }
};

const getProductsByPriceRange = (minPrice, maxPrice) => {
    try {
        const min = minPrice ? Number(minPrice) : 0;
        const max = maxPrice ? Number(maxPrice) : 999999;

        return db.prepare(
            'SELECT * FROM products WHERE price BETWEEN ? AND ? ORDER BY price'
        ).all(min, max);

    } catch (error) {
        console.error(error.message);
        return [];
    }
};

const searchProducts = (keyword) => {
    try {
        if (!keyword) return getAllProducts();

        return db.prepare(
            `SELECT * FROM products 
             WHERE name LIKE ? OR description LIKE ?`
        ).all(`%${keyword}%`, `%${keyword}%`);

    } catch (error) {
        console.error(error.message);
        return [];
    }
};

const getRelatedProducts = (productId, limit = 5) => {
    try {
        const product = db.prepare(
            'SELECT * FROM products WHERE id = ?'
        ).get(productId);

        if (!product) return [];

        return db.prepare(
            `SELECT * FROM products 
             WHERE category_id = ? AND id != ? 
             LIMIT ?`
        ).all(product.category_id, productId, limit);

    } catch (error) {
        console.error(error.message);
        return [];
    }
};

const getSuggestedProducts = (limit = 5) => {
    try {
        return db.prepare(
            'SELECT * FROM products ORDER BY RANDOM() LIMIT ?'
        ).all(limit);

    } catch (error) {
        console.error(error.message);
        return [];
    }
};

module.exports = {
    getAllProducts,
    getProductById,
    getProductsByCategory,
    getProductsByPriceRange,
    searchProducts,
    normalizeId,
    getRelatedProducts,
    getSuggestedProducts
};