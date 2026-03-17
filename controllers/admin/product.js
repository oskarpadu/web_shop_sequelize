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
    async getProductById(req, res) {
        const productId = req.params.id;
        const product = await Product.findByPk(productId);
        if (product) {
            res.status(200).json(product);
        } else {
            res.status(404).json({ message: 'Product not found' });
        }
    }
    async updateProduct(req, res) {
        const productId = req.params.id;
        const [updated] = await Product.update(req.body, {
            where: { id: productId }
        });
        if (updated) {
            const updatedProduct = await Product.findByPk(productId);
            res.status(200).json({
                message: 'Product updated successfully',
                product: updatedProduct
            });
        } else {
            res.status(404).json({ message: 'Product not found' });
        }
    }
    async deleteProduct(req, res) {
        const productId = req.params.id;
        const deleted = await Product.destroy({
            where: { id: productId }
        });
        if (deleted) {
            res.status(200).json({ message: 'Product deleted successfully' });
        } else {
            res.status(404).json({ message: 'Product not found' });
        }
    }
}

module.exports = new adminController();