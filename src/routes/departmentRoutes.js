const express = require('express');
const router = express.Router();
const controller = require('../controllers/departmentController');
const { authenticate } = require('../middleware/auth');

router.get('/', authenticate, controller.list);

module.exports = router;