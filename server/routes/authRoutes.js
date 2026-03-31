const express = require('express');
const router = express.Router();
const { signup, login, AdminLogin } = require('../controllers/authController');

router.post('/signup', signup);
router.post('/login', login);
router.post('/admin/login', AdminLogin);

module.exports = router;