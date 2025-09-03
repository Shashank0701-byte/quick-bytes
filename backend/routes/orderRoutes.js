const express = require('express');
const createOrderController = require('../controllers/orderController');

// Export function that accepts io instance
module.exports = (io) => {
  const router = express.Router();
  const orderController = createOrderController(io);
  
  // POST /api/orders - Place a new order
  router.post('/', orderController.placeOrder);
  
  // GET /api/orders/user/:userId - Get orders by user ID
  router.get('/user/:userId', orderController.getOrdersByUserId);
  
  // GET /api/orders/:orderId - Get specific order by ID
  router.get('/:orderId', orderController.getOrderById);
  
  // GET /api/orders - Get all orders (admin)
  router.get('/', orderController.getAllOrders);
  
  // PUT /api/orders/:orderId - Update order status (admin)
  router.put('/:orderId', orderController.updateOrderStatus);
  
  return router;
};