const { v4: uuidv4 } = require('uuid');
const { orders, restaurants, ORDER_STATUSES } = require('../data/mockData');

// Create order controller with socket.io instance
const createOrderController = (io) => {
  
  // Place a new order
  const placeOrder = (req, res) => {
    try {
      const { userId, restaurantId, items, totalAmount } = req.body;
      
      // Validate required fields
      if (!userId || !restaurantId || !items || !totalAmount) {
        return res.status(400).json({
          success: false,
          error: 'Missing required fields'
        });
      }
      
      // Validate restaurant exists
      const restaurant = restaurants.find(r => r.id === parseInt(restaurantId));
      if (!restaurant) {
        return res.status(404).json({
          success: false,
          error: 'Restaurant not found'
        });
      }
      
      // Create new order
      const newOrder = {
        orderId: uuidv4(),
        userId,
        restaurantId: parseInt(restaurantId),
        restaurantName: restaurant.name,
        items,
        totalAmount: parseFloat(totalAmount),
        status: ORDER_STATUSES.PLACED,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      
      // Add to orders array
      orders.push(newOrder);
      
      // Emit new order to admin
      io.to('admin').emit('newOrder', newOrder);
      
      res.status(201).json({
        success: true,
        data: newOrder
      });
      
    } catch (error) {
      console.error('Error placing order:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to place order'
      });
    }
  };
  
  // Get orders by user ID
  const getOrdersByUserId = (req, res) => {
    try {
      const { userId } = req.params;
      
      const userOrders = orders.filter(order => order.userId === userId);
      
      res.json({
        success: true,
        data: userOrders.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      });
      
    } catch (error) {
      res.status(500).json({
        success: false,
        error: 'Failed to fetch orders'
      });
    }
  };
  
  // Get specific order by ID
  const getOrderById = (req, res) => {
    try {
      const { orderId } = req.params;
      
      const order = orders.find(o => o.orderId === orderId);
      
      if (!order) {
        return res.status(404).json({
          success: false,
          error: 'Order not found'
        });
      }
      
      res.json({
        success: true,
        data: order
      });
      
    } catch (error) {
      res.status(500).json({
        success: false,
        error: 'Failed to fetch order'
      });
    }
  };
  
  // Get all orders (for admin)
  const getAllOrders = (req, res) => {
    try {
      res.json({
        success: true,
        data: orders.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: 'Failed to fetch orders'
      });
    }
  };
  
  // Update order status (admin only)
  const updateOrderStatus = (req, res) => {
    try {
      const { orderId } = req.params;
      const { status } = req.body;
      
      // Validate status
      if (!Object.values(ORDER_STATUSES).includes(status)) {
        return res.status(400).json({
          success: false,
          error: 'Invalid order status'
        });
      }
      
      // Find and update order
      const orderIndex = orders.findIndex(o => o.orderId === orderId);
      
      if (orderIndex === -1) {
        return res.status(404).json({
          success: false,
          error: 'Order not found'
        });
      }
      
      // Update order
      orders[orderIndex].status = status;
      orders[orderIndex].updatedAt = new Date().toISOString();
      
      const updatedOrder = orders[orderIndex];
      
      // Emit status update to the specific user
      io.to(`user_${updatedOrder.userId}`).emit('orderStatusUpdate', {
        orderId: updatedOrder.orderId,
        status: updatedOrder.status,
        updatedAt: updatedOrder.updatedAt
      });
      
      // Also emit to admin for real-time updates
      io.to('admin').emit('orderUpdated', updatedOrder);
      
      res.json({
        success: true,
        data: updatedOrder
      });
      
    } catch (error) {
      console.error('Error updating order status:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to update order status'
      });
    }
  };
  
  return {
    placeOrder,
    getOrdersByUserId,
    getOrderById,
    getAllOrders,
    updateOrderStatus
  };
};

module.exports = createOrderController;