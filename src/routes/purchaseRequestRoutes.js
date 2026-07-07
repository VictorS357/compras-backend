const express = require('express');
const router = express.Router();
const controller = require('../controllers/purchaseRequestController');

router.get('/', controller.create);
router.post('/', controller.list);

module.exports = router