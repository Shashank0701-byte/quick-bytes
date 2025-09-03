import React, { useState, useEffect } from 'react';
import { useNotification } from '@/context/NotificationContext';

const TrendingSection = () => {
  const { showInfo } = useNotification();
  const [trendingItems, setTrendingItems] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Mock trending data
  const mockTrendingItems = [
    {
      id: 1,
      name: "Spicy Chicken Sandwich",
      restaurant: "Burger Haven",
      price: 12.99,
      emoji: "🔥",
      trend: "+156% orders today",
      image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
    },
    {
      id: 2,
      name: "Truffle Pasta",
      restaurant: "Bella Italiana",
      price: 18.50,
      emoji: "🍝",
      trend: "+89% orders this week",
      image: "https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
    },
    {
      id: 3,
      name: "Dragon Roll",
      restaurant: "Sakura Sushi",
      price: 15.75,
      emoji: "🍣",
      trend: "+234% orders today",
      image: "https://images.unsplash.com/photo-1563612315-b0b8e5a3b0a3?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
    },
    {
      id: 4,
      name: "Açaí Bowl",
      restaurant: "Fresh & Fit",
      price: 11.25,
      emoji: "🍓",
      trend: "+67% orders this week",
      image: "https://images.unsplash.com/photo-1511690743698-d9d85f2fbf38?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
    },
    {
      id: 5,
      name: "Kimchi Fried Rice",
      restaurant: "Seoul Kitchen",
      price: 13.99,
      emoji: "🌶️",
      trend: "+112% orders today",
      image: "https://images.unsplash.com/photo-1563379091339-03246963d7d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
    }
  ];

  useEffect(() => {
    setTrendingItems(mockTrendingItems);
    
    // Auto-scroll functionality
    const interval = setInterval(() => {
      setCurrentIndex(prev => (prev + 1) % Math.max(1, mockTrendingItems.length - 2));
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const handleItemClick = (item) => {
    showInfo(`🔥 ${item.name} is trending! Check out ${item.restaurant}`);
  };

  if (trendingItems.length === 0) return null;

  return (
    <div className="mb-12">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 flex items-center">
            <span className="mr-3 text-3xl animate-pulse">🔥</span>
            Trending Right Now
          </h2>
          <p className="text-gray-600 mt-1">See what everyone's ordering today</p>
        </div>
        
        {/* Navigation */}
        <div className="flex space-x-2">
          <button
            onClick={() => setCurrentIndex(prev => Math.max(0, prev - 1))}
            disabled={currentIndex === 0}
            className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            onClick={() => setCurrentIndex(prev => Math.min(trendingItems.length - 3, prev + 1))}
            disabled={currentIndex >= trendingItems.length - 3}
            className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>

      {/* Trending Items Carousel */}
      <div className="relative overflow-hidden">
        <div 
          className="flex transition-transform duration-500 ease-in-out"
          style={{ transform: `translateX(-${currentIndex * (100 / 3)}%)` }}
        >
          {trendingItems.map((item, index) => (
            <div
              key={item.id}
              className="w-1/3 flex-shrink-0 px-2"
            >
              <button
                onClick={() => handleItemClick(item)}
                className="w-full bg-white rounded-xl p-4 shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 border border-gray-100 text-left group"
                style={{ backgroundColor: '#ffffff', color: '#1f2937' }}
              >
                {/* Trending Badge */}
                <div className="flex items-center justify-between mb-3">
                  <div className="bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs font-bold px-2 py-1 rounded-full flex items-center">
                    <span className="mr-1">🔥</span>
                    TRENDING
                  </div>
                  <div className="text-2xl">{item.emoji}</div>
                </div>

                {/* Item Info */}
                <div className="space-y-2">
                  <h3 className="font-bold text-gray-800 group-hover:text-orange-600 transition-colors" style={{ color: '#1f2937' }}>
                    {item.name}
                  </h3>
                  <p className="text-sm text-gray-600" style={{ color: '#4b5563' }}>{item.restaurant}</p>
                  
                  {/* Trend Stats */}
                  <div className="bg-orange-50 rounded-lg p-2">
                    <div className="text-xs text-orange-700 font-semibold">
                      📈 {item.trend}
                    </div>
                  </div>
                  
                  {/* Price */}
                  <div className="flex items-center justify-between pt-2">
                    <span className="text-lg font-bold text-gray-800" style={{ color: '#1f2937' }}>
                      ${item.price}
                    </span>
                    <div className="text-orange-600 group-hover:text-orange-700 transition-colors">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                </div>
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Dots Indicator */}
      <div className="flex justify-center mt-4 space-x-2">
        {Array.from({ length: Math.max(1, trendingItems.length - 2) }, (_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`w-2 h-2 rounded-full transition-all duration-200 ${
              currentIndex === index
                ? 'bg-gradient-to-r from-orange-500 to-red-500 w-6'
                : 'bg-gray-300 hover:bg-gray-400'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default TrendingSection;