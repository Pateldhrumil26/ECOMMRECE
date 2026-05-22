const Cart = require("../models/cart");

// Add product to cart
exports.addToCart = async (req, res) => {
  try {
    const user_id = req.user.id; // 👈 FROM JWT
    const { product_id, quantity } = req.body;

    let existing = await Cart.findOne({ user_id, product_id });

    if (existing) {
      existing.quantity += quantity;
      await existing.save();
    } else {
      await Cart.create({ user_id, product_id, quantity });
    }

    res.json({ message: "Product added to cart" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get cart items
exports.getCart = async (req, res) => {
  try {
    const user_id = req.user.id;

    const cartItems = await Cart.find({ user_id }).populate({
      path: "product_id",
      select: "name price image"
    });

    const items = cartItems
      .filter(item => item.product_id)
      .map(item => ({
        cart_id: item._id,
        product_id: item.product_id._id,
        name: item.product_id.name,
        price: item.product_id.price,
        image: item.product_id.image,   // ✅ IMAGE
        quantity: item.quantity
      }));

    const totalAmount = items.reduce(
      (sum, i) => sum + i.price * i.quantity,
      0
    );

    res.json({
      items,
      totalAmount,
      totalProducts: items.length
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


// Update cart item quantity
exports.updateCartItem = async (req, res) => {
  try {
    const cartId = req.params.cartId;
    const { quantity } = req.body;

    await Cart.findByIdAndUpdate(cartId, { quantity });

    res.json({ message: "Cart updated" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Remove item from cart
exports.removeCartItem = async (req, res) => {
  try {
    const cartId = req.params.cartId;

    await Cart.findByIdAndDelete(cartId);

    res.json({ message: "Item removed from cart" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
