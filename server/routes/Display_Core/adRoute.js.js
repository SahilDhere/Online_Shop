const express = require('express');
const router = express.Router();
const { addAd, getAds, deleteAd, trackClick, updateAd, } = require('../../controller/Display_Core/adController');
const authAdmin = require('../../middleware/authAdmin');
const upload = require('../../middleware/upload'); // Your multer config

// Admin Routes
router.post('/add', authAdmin, upload.single('image'), addAd);
router.get('/all', getAds);
router.delete('/delete/:id', authAdmin, deleteAd);
router.put('/edit/:id', authAdmin, upload.single('image'), updateAd);

// Public Routes (Analytics tracking)
router.patch('/click/:id', trackClick); 
router.get('/show', getAds); // For your public website

module.exports = router;