const express = require('express');
const { addToFavourite, getUserFavourite, removeFavourite } = require('../controller/Favourite');
const router = express.Router();

router.post("/", addToFavourite);
router.get("/:userId", getUserFavourite);
router.delete("/:cartItemId", removeFavourite)

module.exports = router;