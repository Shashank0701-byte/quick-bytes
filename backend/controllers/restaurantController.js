const { restaurants } = require('../data/mockData');

// Get all restaurants
const getAllRestaurants = (req, res) => {
  try {
    // Return restaurants without detailed menu for listing
    const restaurantList = restaurants.map(({ menu, ...restaurant }) => ({
      ...restaurant,
      menuItemCount: menu.length
    }));
    
    res.json({
      success: true,
      data: restaurantList
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch restaurants'
    });
  }
};

// Get restaurant by ID with full menu
const getRestaurantById = (req, res) => {
  try {
    const { id } = req.params;
    const restaurant = restaurants.find(r => r.id === parseInt(id));
    
    if (!restaurant) {
      return res.status(404).json({
        success: false,
        error: 'Restaurant not found'
      });
    }
    
    res.json({
      success: true,
      data: restaurant
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch restaurant'
    });
  }
};

// Get menu items by restaurant ID
const getMenuByRestaurantId = (req, res) => {
  try {
    const { id } = req.params;
    const restaurant = restaurants.find(r => r.id === parseInt(id));
    
    if (!restaurant) {
      return res.status(404).json({
        success: false,
        error: 'Restaurant not found'
      });
    }
    
    res.json({
      success: true,
      data: {
        restaurantInfo: {
          id: restaurant.id,
          name: restaurant.name,
          cuisine: restaurant.cuisine,
          rating: restaurant.rating,
          deliveryTime: restaurant.deliveryTime
        },
        menu: restaurant.menu
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch menu'
    });
  }
};

module.exports = {
  getAllRestaurants,
  getRestaurantById,
  getMenuByRestaurantId
};