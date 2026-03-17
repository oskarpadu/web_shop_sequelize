const Product = require('../../models/product');

class adminController {

    async addProduct(req, res) {
        const product = await Product.create({
            title: req.body.title,
            price: req.body.price,
            imageUrl: req.body.imageUrl,
            description: req.body.description
        });
        res.status(201).json({
            message: 'Product created successfully',
            productId: product.id
        });
    }
    
        async getAllProducts(req, res) {
        const products = await Product.findAll();
        res.status(200).json(products);
    }
}

module.exports = new adminController();