// routes/orderRoutes.js
const express = require('express');
const router = express.Router();
const { createOrder, getUserOrders, getOrderById, getAllOrders } = require('../../controller/Orders/orderController');
const authMiddleware = require('../../middleware/authAdmin');

router.post('/place', authMiddleware, createOrder);
router.get('/get-orders', authMiddleware, getUserOrders);
router.get('/get-orders/:id', authMiddleware, getOrderById);

// 
router.get('/admin/get-all-orders', authMiddleware, getAllOrders);

module.exports = router;