const Sequeluize = require('sequelize');
const sequelize = require('../util/db');

const Product = sequelize.define('product', {
    id: {
        type: Sequeluize.INTEGER,
        autoIncrement: true,
        allowNull: false,
        primaryKey: true
    },
    title: Sequeluize.STRING,
    price: {
        type: Sequeluize.DOUBLE,
        allowNull: false
    },
    imageUrl: {
        type: Sequeluize.STRING,
        allowNull: false
    },
    description: {
        type: Sequeluize.STRING,
        allowNull: false
    }
});

module.exports = Product;