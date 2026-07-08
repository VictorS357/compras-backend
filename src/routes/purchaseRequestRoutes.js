const express = require('express');
const router = express.Router();
const controller = require('../controllers/purchaseRequestController');
const { authenticate, authorize } = require('../middleware/auth');

router.post('/', authenticate, controller.create);
router.get('/', authenticate, controller.list);
router.patch('/:id', authorize('gestor'), authenticate, controller.update);
router.delete('/:id', authorize('gestor'), authenticate, controller.remove);
router.patch('/:id/approve', authenticate, authorize('gestor'), controller.approve);

module.exports = router;