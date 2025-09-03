const restaurants = [
  {
    id: 1,
    name: "Pizza Palace",
    cuisine: "Italian",
    imageUrl: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&h=300&fit=crop",
    rating: 4.5,
    deliveryTime: "25-35 min",
    menu: [
      {
        id: 101,
        name: "Margherita Pizza",
        price: 12.99,
        description: "Fresh tomato sauce, mozzarella cheese, and basil",
        category: "Pizza"
      },
      {
        id: 102,
        name: "Pepperoni Pizza",
        price: 15.99,
        description: "Classic pepperoni with mozzarella cheese",
        category: "Pizza"
      },
      {
        id: 103,
        name: "Chicken Alfredo",
        price: 18.99,
        description: "Grilled chicken with creamy alfredo sauce over pasta",
        category: "Pasta"
      },
      {
        id: 104,
        name: "Caesar Salad",
        price: 9.99,
        description: "Romaine lettuce, parmesan cheese, croutons, and caesar dressing",
        category: "Salad"
      }
    ]
  },
  {
    id: 2,
    name: "Burger Junction",
    cuisine: "American",
    imageUrl: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop",
    rating: 4.2,
    deliveryTime: "20-30 min",
    menu: [
      {
        id: 201,
        name: "Classic Cheeseburger",
        price: 11.99,
        description: "Beef patty, cheese, lettuce, tomato, onions, and pickles",
        category: "Burger"
      },
      {
        id: 202,
        name: "Chicken Deluxe",
        price: 13.99,
        description: "Grilled chicken breast with avocado and bacon",
        category: "Burger"
      },
      {
        id: 203,
        name: "Sweet Potato Fries",
        price: 6.99,
        description: "Crispy sweet potato fries with garlic aioli",
        category: "Sides"
      },
      {
        id: 204,
        name: "Chocolate Milkshake",
        price: 5.99,
        description: "Rich chocolate milkshake with whipped cream",
        category: "Beverages"
      }
    ]
  },
  {
    id: 3,
    name: "Sushi Express",
    cuisine: "Japanese",
    imageUrl: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=400&h=300&fit=crop",
    rating: 4.7,
    deliveryTime: "30-40 min",
    menu: [
      {
        id: 301,
        name: "California Roll",
        price: 8.99,
        description: "Crab, avocado, and cucumber with sesame seeds",
        category: "Rolls"
      },
      {
        id: 302,
        name: "Salmon Nigiri (2 pieces)",
        price: 6.99,
        description: "Fresh salmon over seasoned rice",
        category: "Nigiri"
      },
      {
        id: 303,
        name: "Chicken Teriyaki Bowl",
        price: 14.99,
        description: "Grilled chicken with teriyaki sauce over rice",
        category: "Bowls"
      },
      {
        id: 304,
        name: "Miso Soup",
        price: 3.99,
        description: "Traditional soybean soup with tofu and seaweed",
        category: "Soup"
      }
    ]
  },
  {
    id: 4,
    name: "Taco Fiesta",
    cuisine: "Mexican",
    imageUrl: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=300&fit=crop",
    rating: 4.3,
    deliveryTime: "15-25 min",
    menu: [
      {
        id: 401,
        name: "Beef Tacos (3 pieces)",
        price: 9.99,
        description: "Seasoned ground beef with lettuce, cheese, and salsa",
        category: "Tacos"
      },
      {
        id: 402,
        name: "Chicken Quesadilla",
        price: 11.99,
        description: "Grilled chicken and cheese in a flour tortilla",
        category: "Quesadillas"
      },
      {
        id: 403,
        name: "Guacamole & Chips",
        price: 7.99,
        description: "Fresh guacamole served with tortilla chips",
        category: "Appetizers"
      },
      {
        id: 404,
        name: "Churros",
        price: 5.99,
        description: "Fried dough pastry with cinnamon sugar",
        category: "Desserts"
      }
    ]
  }
];

// In-memory storage for orders
let orders = [];
let orderIdCounter = 1;

// Order statuses
const ORDER_STATUSES = {
  PLACED: 'Order Placed',
  PREPARING: 'Preparing',
  OUT_FOR_DELIVERY: 'Out for Delivery',
  DELIVERED: 'Delivered'
};

module.exports = {
  restaurants,
  orders,
  orderIdCounter,
  ORDER_STATUSES
};