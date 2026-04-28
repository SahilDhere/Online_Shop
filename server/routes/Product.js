const express = require('express');
const { getProductById } = require('../controller/Product');
const router = express.Router();

router.get('/:id', getProductById)

module.exports = router;