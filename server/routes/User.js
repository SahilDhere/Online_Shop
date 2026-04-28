const express = require('express');
const { signup, login, editProfile, getAllUsers, getUserById } = require('../controller/User');
const router = express.Router()
const upload = require('../middleware/upload');

router.get("/user/:id",getUserById)
router.get("/users",getAllUsers)
router.post('/signup', signup)
router.post('/login', login)
router.put('/edit/:id', upload.single('image'), editProfile)

module.exports = router;