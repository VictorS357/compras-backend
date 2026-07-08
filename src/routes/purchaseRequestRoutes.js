const express = require('express');
const router = express.Router();
const controller = require('../controllers/purchaseRequestController');

router.get('/', controller.create);
router.post('/', controller.list);
router.patch('/:id', controller.update);
router.delete('/:id', controller.remove);

module.exports = router