import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { useNotification } from '@/context/NotificationContext';

const OrderAgainSection = () => {
  const { user } = useAuth();
  const { showSuccess } = useNotification();
  const [recentOrders, setRecentOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mock recent orders data
    const mockOrders = [
      {
        id: 1,
        restaurantName: "Mario's Pizza Palace",
        restaurantId: 1,
        items: ["Margherita Pizza", "Caesar Salad"],
        totalAmount: 28.50,
        orderDate: "2 days ago",
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
        emoji: "🍕",
        rating: 4.8
      },
      {
        id: 2,
        restaurantName: "Dragon Wok",
        restaurantId: 2,
        items: ["Kung Pao Chicken", "Fried Rice"],
        totalAmount: 22.00,
        orderDate: "5 days ago",
        image: "https://images.unsplash.com/photo-1563379091339-03246963d7d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
        emoji: "🥢",
        rating: 4.6
      },
      {
        id: 3,
        restaurantName: "Burger Haven",
        restaurantId: 3,
        items: ["Classic Cheeseburger", "Sweet Potato Fries"],
        totalAmount: 18.75,
        orderDate: "1 week ago",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
        emoji: "🍔",
        rating: 4.9
      }
    ];

    // Simulate loading
    setTimeout(() => {
      setRecentOrders(mockOrders);
      setLoading(false);
    }, 800);
  }, []);

  const handleReorder = (order) => {
    showSuccess(`Added ${order.items.join(', ')} to cart! 🛒`);
  };

  if (!user) return null;

  if (loading) {
    return (
      <div className="mb-12">
        <div className="flex items-center justify-between mb-6">
          <div>
            <div className="h-8 bg-gray-200 rounded w-48 mb-2 animate-pulse"></div>
            <div className="h-4 bg-gray-200 rounded w-64 animate-pulse"></div>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[...Array(3)].map((_, index) => (
            <div key={index} className="bg-gray-200 rounded-xl h-48 animate-pulse"></div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="mb-12">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 flex items-center">
            <span className="mr-3 text-3xl">🔄</span>
            Order Again
          </h2>
          <p className="text-gray-600 mt-1">Your recent favorites are just one click away</p>
        </div>
        <Link 
          to="/orders" 
          className="text-orange-600 hover:text-orange-700 font-medium text-sm flex items-center transition-colors"
        >
          View All Orders
          <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </Link>
      </div>

      {/* Recent Orders Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {recentOrders.map((order, index) => (
          <div 
            key={order.id} 
            className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 border border-gray-100"
            style={{ animationDelay: `${index * 200}ms` }}
          >
            {/* Restaurant Header */}
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-orange-100 to-red-100 flex items-center justify-center text-xl">
                {order.emoji}
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-gray-800 text-sm">{order.restaurantName}</h3>
                <div className="flex items-center space-x-2">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className={`text-xs ${i < Math.floor(order.rating) ? 'text-yellow-400' : 'text-gray-300'}`}>
                        ⭐
                      </span>
                    ))}
                  </div>
                  <span className="text-xs text-gray-500">{order.rating}</span>
                </div>
              </div>
            </div>

            {/* Order Items */}
            <div className="mb-4">
              <div className="space-y-1">
                {order.items.map((item, itemIndex) => (
                  <div key={itemIndex} className="text-sm text-gray-700 flex items-center">
                    <span className="w-2 h-2 bg-orange-400 rounded-full mr-2 flex-shrink-0"></span>
                    {item}
                  </div>
                ))}
              </div>
            </div>

            {/* Order Details */}
            <div className="flex items-center justify-between mb-4 text-sm text-gray-500">
              <span>{order.orderDate}</span>
              <span className="font-semibold text-green-600">${order.totalAmount.toFixed(2)}</span>
            </div>

            {/* Action Buttons */}
            <div className="flex space-x-2">
              <button 
                onClick={() => handleReorder(order)}
                className="flex-1 bg-gradient-to-r from-orange-500 to-red-500 text-white py-2 px-4 rounded-lg text-sm font-medium hover:from-orange-600 hover:to-red-600 transition-all duration-200 transform hover:scale-105 shadow-md"
              >
                Reorder
              </button>
              <Link
                to={`/restaurant/${order.restaurantId}`}
                className="flex-1 border border-gray-300 text-gray-700 py-2 px-4 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors text-center"
              >
                View Menu
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Stats */}
      <div className="mt-8 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-100">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-2xl font-bold text-blue-600">{recentOrders.length}</div>
            <div className="text-sm text-blue-700">Recent Orders</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-green-600">
              ${recentOrders.reduce((sum, order) => sum + order.totalAmount, 0).toFixed(2)}
            </div>
            <div className="text-sm text-green-700">Total Spent</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-purple-600">
              {Math.round(recentOrders.reduce((sum, order) => sum + order.rating, 0) / recentOrders.length * 10) / 10}
            </div>
            <div className="text-sm text-purple-700">Avg Rating</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderAgainSection;