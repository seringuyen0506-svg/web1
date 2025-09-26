const express = require('express');
const bcrypt = require('bcryptjs');
const multer = require('multer');
const path = require('path');
const router = express.Router();
const { db } = require('../server');

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'public/uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});
const upload = multer({ storage });

// Middleware to check if admin is logged in
function requireAuth(req, res, next) {
  if (req.session.isAdmin) {
    return next();
  }
  res.redirect('/admin');
}

// Admin login page
router.get('/', (req, res) => {
  if (req.session.isAdmin) {
    return res.redirect('/admin/dashboard');
  }
  res.render('admin/login', { title: 'Admin Login', error: null, layout: 'layout' });
});

// Admin login POST
router.post('/login', async (req, res) => {
  const { username, password } = req.body;
  if (username === 'admin' && password === 'seri123@') {
    req.session.isAdmin = true;
    return res.redirect('/admin/dashboard');
  }
  res.render('admin/login', { title: 'Admin Login', error: 'Invalid credentials', layout: 'layout' });
});

// Admin logout
router.get('/logout', (req, res) => {
  req.session.destroy();
  res.redirect('/');
});

// Admin dashboard
router.get('/dashboard', requireAuth, async (req, res) => {
  await db.read();
  const products = db.data.products || [];
  res.render('admin/dashboard', { title: 'Admin Dashboard', products, isAdmin: true, layout: 'layout' });
});

// Add product
router.post('/products', requireAuth, upload.fields([{ name: 'images', maxCount: 10 }, { name: 'video', maxCount: 1 }]), async (req, res) => {
  await db.read();
  const products = db.data.products || [];
  const newProduct = {
    id: Date.now(),
    name: req.body.name,
    description: req.body.description,
    price: parseFloat(req.body.price),
    quantity: parseInt(req.body.quantity),
    images: req.files.images ? req.files.images.map(file => '/uploads/' + file.filename) : [],
    video: req.files.video ? '/uploads/' + req.files.video[0].filename : null
  };
  products.push(newProduct);
  db.data.products = products;
  await db.write();
  res.redirect('/admin/dashboard');
});

// Delete product
router.delete('/products/:id', requireAuth, async (req, res) => {
  await db.read();
  db.data.products = db.data.products.filter(p => p.id != req.params.id);
  await db.write();
  res.sendStatus(200);
});

module.exports = router;
