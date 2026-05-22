const Order = require("../models/Order");


exports.createOrder = async (req, res) => {
  try {
    const { items, amount, paymentId, orderId } = req.body;

    const order = await Order.create({
      user: req.user.id,
      items,
      amount,
      paymentId,
      orderId,
      status: "Paid",
    });

    res.json(order);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};



exports.getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("user", "username email")
      .populate("items.product", "name price image") // ✅ ADD THIS
      .sort({ createdAt: -1 });

    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};



exports.updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    res.json(order);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


