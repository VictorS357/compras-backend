const express = require('express');
const router = express.Router();
const controller = require('../controllers/purchaseRequestController');
const { authenticate } = require('../middleware/auth');

router.get('/', authenticate, controller.create);
router.post('/', authenticate, controller.list);
router.patch('/:id', authenticate, controller.update);
router.delete('/:id', authenticate, controller.remove);

module.exports = router