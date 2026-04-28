// controllers/orderController.js
const Order = require('../../models/Orders/Order')

exports.createOrder = async (req, res) => {
    console.log("✅ API HIT! User ID:", req.user.id);
  try {
    const { items, shippingAddress, paymentMethod, totalAmount, paymentDetails } = req.body;

    // The 'req.user' comes from your authMiddleware
    const userId = req.user.id || req.user._id; 

    const orderItems = items.map(item => ({
      productId: item.productId._id,
      name: item.productId.name,
      image: item.productId.image,
      price: item.productId.price,
      quantity: item.quantity
    }));

    const newOrder = new Order({
      user: userId,
      items: orderItems,
      shippingAddress,
      paymentMethod,
      totalAmount,
      // If online, we store a reference; if COD, we mark as pending
      paymentDetails: paymentMethod === 'online' ? {
        cardLastFour: paymentDetails?.card?.slice(-4) || "****",
        status: 'Paid'
      } : { status: 'COD - Pending' }
    });

    await newOrder.save();

    res.status(201).json({
      success: true,
      message: "Order placed successfully! 🎉"
    });

  } catch (error) {
    console.error("Order Error:", error);
    res.status(500).json({ success: false, message: "Server Error: Could not place order" });
  }
};

// Get all orders for the logged-in user
exports.getUserOrders = async (req, res) => {
  try {
    const userId = req.user.id;

    // Find orders, sort by newest first, and populate user name/email if needed
    const orders = await Order.find({ user: userId })
      .sort({ createdAt: -1 })
      .populate('user', 'name email'); // Only pulls name and email from User model

    res.status(200).json({
      success: true,
      count: orders.length,
      orders
    });
  } catch (error) {
    console.error("Fetch Orders Error:", error);
    res.status(500).json({ success: false, message: "Failed to fetch orders" });
  }
};

// Get a single order detail
exports.getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate('user', 'name email');

    if (!order) {
      return res.status(404).json({ success: false, message: "Order not found" });
    }

    // Security check: Ensure the order belongs to the requesting user
    if (order.user._id.toString() !== req.user.id) {
      return res.status(401).json({ success: false, message: "Not authorized" });
    }

    res.status(200).json({ success: true, order });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error" });
  }
};


//
// GET ALL orders — Admin only
exports.getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find({})
      .sort({ createdAt: -1 })
      .populate('user', 'name email');

    res.status(200).json({
      success: true,
      count: orders.length,
      orders
    });
  } catch (error) {
    console.error("Fetch All Orders Error:", error);
    res.status(500).json({ success: false, message: "Failed to fetch all orders" });
  }
};