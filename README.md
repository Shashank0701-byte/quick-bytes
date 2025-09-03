# QuickBites - Food Delivery MVP 🍕

A functional MVP of a food delivery service featuring real-time order tracking with WebSocket integration.

## 🚀 Project Goal

Build a complete end-to-end food delivery application that demonstrates:
- Restaurant browsing and menu viewing
- Shopping cart functionality
- Order placement and tracking
- Real-time order status updates via WebSockets
- Simple admin panel for order management

## 💻 Tech Stack

- **Frontend**: React (Vite) + Tailwind CSS + Socket.IO Client
- **Backend**: Node.js + Express.js + Socket.IO
- **Database**: In-memory storage (JSON) for MVP simplicity
- **Real-time Communication**: WebSockets via Socket.IO

## 📝 Key Features

### User-Facing App
- ✅ Simple user authentication (username only)
- ✅ Restaurant listing page
- ✅ Restaurant menu viewing
- ✅ Shopping cart with add/remove items
- ✅ Order placement (Cash on Delivery)
- ✅ Real-time order status tracking

### Admin Panel
- ✅ Order dashboard (`/admin`)
- ✅ Order status management
- ✅ Real-time status updates to customers

## 🗺️ Project Structure

```
quickbites-mvp/
├── README.md
├── package.json              # Root scripts
├── frontend/                 # React + Vite frontend
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── pages/          # Page components
│   │   ├── context/        # Context providers
│   │   └── utils/          # Utilities
│   ├── tailwind.config.js
│   └── package.json
└── backend/                 # Express.js backend
    ├── src/
    ├── routes/             # API routes
    ├── controllers/        # Business logic
    ├── models/            # Data models
    ├── data/              # Mock data
    └── package.json
```

## 🚀 Quick Start

### 1. Install Dependencies
```bash
# Install all dependencies
npm run install:all
```

### 2. Start Development Servers
```bash
# Start both frontend and backend
npm run dev
```

### 3. Access the Application
- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:3000
- **Admin Panel**: http://localhost:5173/admin

## 📋 API Endpoints

- `GET /api/restaurants` - Fetch all restaurants
- `GET /api/restaurants/:id` - Fetch restaurant menu
- `POST /api/orders` - Place a new order
- `GET /api/orders/:userId` - Get user's order history
- `PUT /api/orders/:orderId` - Update order status (Admin)

## 🔧 Development Workflow

1. **Frontend Development**: `npm run dev:frontend`
2. **Backend Development**: `npm run dev:backend`
3. **Full Stack**: `npm run dev`

## 📦 Core Components

### Frontend Components
- `RestaurantList` - Display available restaurants
- `MenuPage` - Show restaurant menu items
- `Cart` - Shopping cart management
- `OrderStatusTracker` - Real-time order tracking
- `AdminPanel` - Order management interface

### Backend Structure
- `restaurantController` - Restaurant data management
- `orderController` - Order processing logic
- `socketHandler` - WebSocket event management
- Mock data for restaurants and menu items

## 🎯 Business Logic

### Data Structure
- **Restaurants**: `{ id, name, cuisine, imageUrl, menu[] }`
- **Menu Items**: `{ id, name, price, description }`
- **Orders**: `{ orderId, userId, restaurantId, items[], totalAmount, status }`

### Order Status Flow
1. "Order Placed" → 2. "Preparing" → 3. "Out for Delivery" → 4. "Delivered"

## 🔄 Real-time Features

The application uses Socket.IO for real-time communication:
- Order status updates are pushed instantly to users
- Admin actions trigger immediate UI updates
- No page refresh required for status changes

## 🚧 Future Enhancements

- User registration with proper authentication
- Payment gateway integration
- Restaurant owner dashboard
- Order history and receipts
- Push notifications
- GPS tracking for delivery
- Rating and review system