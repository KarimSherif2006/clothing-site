const express = require('express');
const router = express.Router();
const cartController = require('../controllers/cart.controller');
const { protect } = require('../middleware/auth.middleware');

router.get('/', protect, cartController.getCart);
router.delete('/:productId', protect, cartController.removeFromCart);

router.post('/', protect, cartController.addToCart);

module.exports = router;
