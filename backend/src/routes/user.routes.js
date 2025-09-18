const express = require('express');
const router = express.Router();
const userController = require('../controllers/user.controller');

router.post('/register', userController.register);
router.post('/login', userController.login);
router.get('/:id', userController.getUser); // public
router.get('/', userController.listUsers);

module.exports = router;
