const express = require('express');
const bodyParser = require('body-parser')

const app = express();

app.use(bodyParser.urlencoded({ extended: true }));

const productAdminRoutes = require('./routes/admin/products');
app.use('/admin', productAdminRoutes);

const productRoutes = require('./routes/products');
app.use(productRoutes);

const sequelize = require('./util/db');

sequelize
    .sync()
    .then(() => {
        console.log('Database synchronized successfully.');
        app.get('/', (req, res) => {
            res.json({ message: 'Welcome to the web shop!' });
        });
        app.listen(3002, () => {
            console.log('Server is running on http://localhost:3002');
        });
    })
    .catch(err => {
        console.error('Unable to synchronize the database:', err);
    });