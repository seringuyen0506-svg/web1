const express = require('express');
const router = express.Router();
const { db } = require('../server');

// Home page - list products
router.get('/', async (req, res) => {
  await db.read();
  const products = db.data.products || [];
  res.render('index', { title: 'Trang Chủ', products, isAdmin: req.session.isAdmin });
});

// Product detail page
router.get('/product/:id', async (req, res) => {
  await db.read();
  const product = db.data.products.find(p => p.id == req.params.id);
  if (!product) {
    return res.status(404).send('Product not found');
  }
  res.render('product', { title: product.name, product, isAdmin: req.session.isAdmin });
});

module.exports = router;
