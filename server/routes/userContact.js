const express = require('express');
const { addMessage, getUsersMessages, addReply, deleteMessage, editResponse } = require('../controller/userContact');
const router = express.Router();

router.post('/post-message', addMessage);
router.get('/user-message', getUsersMessages);
router.put('/reply/:id', addReply);
router.delete('/delete/:id', deleteMessage);
router.put('/edit-response/:id', editResponse);

module.exports = router;