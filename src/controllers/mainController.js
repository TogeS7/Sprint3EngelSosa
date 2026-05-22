const productsService = require('../services/productsService');

const mainController = {

    // ======================
    // HOME
    // ======================
    home: (req, res) => {

        const sort = req.query.sort;

        const allProducts = productsService.getAllProducts(sort) || [];

        console.log("ALL PRODUCTS:", allProducts.length);

        // 🔥 sugeridos
        let sugeridos = allProducts.length > 0
            ? [...allProducts]
                .sort(() => 0.5 - Math.random())
                .slice(0, 5)
            : [];

        const idsSugeridos = sugeridos.map(p => p.id);

        // 🔥 más pedidos (simulado)
        let masPedidos = allProducts.length > 0
            ? allProducts
                .filter(p => !idsSugeridos.includes(p.id))
                .sort(() => 0.5 - Math.random())
                .slice(0, 10)
            : [];

        const cartCount = req.session?.cart?.length || 0;

        console.log({
            sugeridos: sugeridos.length,
            masPedidos: masPedidos.length
        });

        res.render('pages/index', {
            sugeridos,
            masPedidos,
            cartCount,
            sort
        });
    },

    // ======================
    // AUTH
    // ======================
    login: (req, res) => {
        res.render('pages/login', {
            layout: false,
            cartCount: req.session?.cart?.length || 0
        });
    },

    register: (req, res) => {
        res.render('pages/register', {
            layout: false,
            cartCount: req.session?.cart?.length || 0
        });
    },

    checkout: (req, res) => {
        res.render('pages/checkout', {
            cartCount: req.session?.cart?.length || 0
        });
    },

    // ======================
    // PRODUCT DETAIL
    // ======================
    productDetail: (req, res) => {

        const result = productsService.getProductById(req.params.id);

        if (result.error) {
            return res.status(result.status).render('pages/error', {
                mensaje: result.message,
                layout: false
            });
        }

        const producto = result.data;

        const allProducts = productsService.getAllProducts() || [];

        const relacionados = allProducts
            .filter(p =>
                p.category_id === producto.category_id &&
                p.id !== producto.id
            )
            .slice(0, 4);

        res.render('pages/infoprodu', {
            productoPrincipal: producto,
            relacionados,
            cartCount: req.session?.cart?.length || 0
        });
    },

    // ======================
    // CATEGORY
    // ======================
    category: (req, res) => {

        const productsList = productsService.getProductsByCategory(req.params.category) || [];

        res.render('pages/category', {
            products: productsList,
            category: req.params.category,
            cartCount: req.session?.cart?.length || 0
        });
    },

    // ======================
    // SEARCH
    // ======================
    search: (req, res) => {

        const busqueda = req.query.query || '';
        const resultados = productsService.searchProducts(busqueda);

        res.render('pages/search', {
            resultados,
            busqueda,
            cartCount: req.session?.cart?.length || 0
        });
    },

    // ======================
    // API
    // ======================
    getProducts: (req, res) => {
        res.json(productsService.getAllProducts(req.query.sort));
    },

    getApiProductById: (req, res) => {
        const result = productsService.getProductById(req.params.id);

        if (result.error) {
            return res.status(result.status).json({
                error: result.message
            });
        }

        res.json(result.data);
    },

    filterByCategory: (req, res) => {
        res.json(productsService.getProductsByCategory(req.query.category));
    },

    filterByPrice: (req, res) => {
        res.json(productsService.getProductsByPriceRange(
            req.query.minPrice,
            req.query.maxPrice
        ));
    },

    apiSearch: (req, res) => {
        res.json(productsService.searchProducts(req.query.keyword));
    },

    error500: (req, res) => {
        res.status(500).render('pages/500', {
            cartCount: req.session?.cart?.length || 0
        });
    }
};

module.exports = mainController;