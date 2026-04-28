const express = require('express');
const { addToCart, getUserCart, removeCart } = require('../controller/Cart');
const router = express.Router();

router.post("/", addToCart);
router.get("/:userId", getUserCart);
router.delete("/:cartItemId", removeCart)

module.exports = router;