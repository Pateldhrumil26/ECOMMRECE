const express = require('express');
const { addToCart, getCart, updateCartItem, removeCartItem } = require('../controllers/cart');
const authmiddleware = require('../middleware/authMiddleware');
const router = express.Router();

router.post('/add',authmiddleware, addToCart);
router.get("/cart", authmiddleware, getCart);
router.put('/update/:cartId', authmiddleware, updateCartItem);
router.delete('/remove/:cartId', authmiddleware, removeCartItem);


module.exports = router;
