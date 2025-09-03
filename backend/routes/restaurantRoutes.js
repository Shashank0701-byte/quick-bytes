const express = require('express');
const router = express.Router();
const {
  getAllRestaurants,
  getRestaurantById,
  getMenuByRestaurantId
} = require('../controllers/restaurantController');

// GET /api/restaurants - Get all restaurants
router.get('/', getAllRestaurants);

// GET /api/restaurants/:id - Get restaurant by ID with full details
router.get('/:id', getRestaurantById);

// GET /api/restaurants/:id/menu - Get menu by restaurant ID
router.get('/:id/menu', getMenuByRestaurantId);

module.exports = router;