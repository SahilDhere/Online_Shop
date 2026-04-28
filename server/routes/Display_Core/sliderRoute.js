const express = require('express');
// const authMiddleware = require('..//authAdmin');
const upload = require('../../middleware/upload');
const { addSlider, updateSlider, deleteSlider, getSliders } = require('../../controller/Display_Core/sliderController');
const authMiddleware = require('../../middleware/authAdmin');
const router = express.Router();

// Public route for website frontend
router.get('/showsliders', getSliders);

// Admin protected routes
router.post('/addslider', authMiddleware, upload.single('image'), addSlider);
router.put('/editslider/:id', authMiddleware, upload.single('image'), updateSlider);
router.delete('/deleteslider/:id', authMiddleware, deleteSlider);

module.exports = router;