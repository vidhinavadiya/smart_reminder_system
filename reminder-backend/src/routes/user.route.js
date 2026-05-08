const express = require('express');
const UserController = require('../controllers/user.controller');
const AuthMiddleware = require('../middlewares/auth.middleware');
const router = express.Router();

//register
router.post(
    '/register',
    UserController.register
);
//login
router.post(
    '/login',
    UserController.login
);
//save token
router.post(
    '/save-token', 
    AuthMiddleware, 
    UserController.saveToken
);

module.exports = router;