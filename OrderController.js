const Order = require("./order"); // ✅ FIXED PATH

// Create Order
exports.createOrder = async (req, res) => {
  try {
    const { items, total } = req.body;

    const order = new Order({
      items,
      total
    });

    await order.save();
    res.json({ message: "Order placed", order });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get All Orders
exports.getOrders = async (req, res) => {
  try {
    const orders = await Order.find();
    res.json(orders);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};