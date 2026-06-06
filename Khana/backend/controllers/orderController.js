import Order from '../models/Order.js';
import Outlet from '../models/Outlet.js';

// Helper function to simulate order status updates in background
const simulateOrderStatusProgression = (orderId, io) => {
  if (!io) return;

  // 1. Progress to 'Preparing' after 8 seconds
  setTimeout(async () => {
    try {
      const order = await Order.findById(orderId);
      if (order && order.status === 'Pending') {
        order.status = 'Preparing';
        await order.save();
        io.emit(`order-update-${orderId}`, { orderId, status: 'Preparing' });
        console.log(`[Order Sim] Order ${orderId} is now: Preparing`);
      }
    } catch (err) {
      console.error('Error in status simulation:', err);
    }
  }, 8000);

  // 2. Progress to 'Ready' after 20 seconds
  setTimeout(async () => {
    try {
      const order = await Order.findById(orderId);
      if (order && order.status === 'Preparing') {
        order.status = 'Ready';
        await order.save();
        io.emit(`order-update-${orderId}`, { orderId, status: 'Ready' });
        console.log(`[Order Sim] Order ${orderId} is now: Ready`);
      }
    } catch (err) {
      console.error('Error in status simulation:', err);
    }
  }, 20000);
};

// @desc    Create a new campus pre-order
// @route   POST /api/orders
// @access  Private
export const createOrder = async (req, res) => {
  const { outletId, items, totalAmount } = req.body;

  if (!outletId || !items || !items.length || !totalAmount) {
    return res.status(400).json({ success: false, message: 'Invalid order request details' });
  }

  try {
    const outlet = await Outlet.findOne({ id: outletId });
    if (!outlet) {
      return res.status(404).json({ success: false, message: 'Cafeteria outlet not found' });
    }

    const order = await Order.create({
      user: req.user._id,
      outlet: outlet._id,
      outletId,
      items,
      totalAmount,
      paymentStatus: 'Paid', // Pre-paid simulation
      status: 'Pending',
    });

    // Populate outlet details on response
    const populatedOrder = await Order.findById(order._id)
      .populate('user', 'name email')
      .populate('outlet', 'name image');

    // Begin background order status simulation
    simulateOrderStatusProgression(order._id, req.io);

    res.status(201).json({
      success: true,
      data: populatedOrder,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get logged in user's orders
// @route   GET /api/orders/my-orders
// @access  Private
export const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id })
      .populate('outlet', 'name image')
      .sort({ createdAt: -1 });

    res.json({ success: true, data: orders });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
