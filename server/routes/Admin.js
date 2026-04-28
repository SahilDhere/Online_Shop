const express = require('express');
const { adminLogin, addProduct, EditProduct, deleteProduct, getProduct, getProductByIdForEdit, createAdmin, getAdminProfile, updateAdminProfile } = require('../controller/Admin');
const authMiddleware = require('../middleware/authAdmin');
const upload = require('../middleware/upload');
const router = express.Router();

router.get('/showproducts', getProduct)
router.get('/editproduct/:id', getProductByIdForEdit);
router.post('/login', adminLogin)
router.post('/register', createAdmin);
router.post('/addproduct', authMiddleware, upload.single('image'), addProduct)
router.put('/editproduct/:id', authMiddleware, upload.single('image'), EditProduct)
router.delete('/deleteproduct/:id', authMiddleware, upload.single('image'), deleteProduct)
router.get('/profile', authMiddleware, getAdminProfile);
router.put('/update-profile', authMiddleware, upload.single('image'), updateAdminProfile);

module.exports = router;