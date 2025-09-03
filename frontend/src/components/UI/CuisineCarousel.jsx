import React, { useState, useEffect } from 'react';

const CuisineCarousel = ({ selectedFilter, onCuisineSelect }) => {
  const [cuisines, setCuisines] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Mock cuisine data
    const mockCuisines = [
      { id: 'all', name: 'All', emoji: '🍽️', count: 45, popular: true },
      { id: 'pizza', name: 'Pizza', emoji: '🍕', count: 12, popular: true },
      { id: 'asian', name: 'Asian', emoji: '🍜', count: 8, popular: true },
      { id: 'burger', name: 'Burgers', emoji: '🍔', count: 6, popular: false },
      { id: 'mexican', name: 'Mexican', emoji: '🌮', count: 5, popular: false },
      { id: 'italian', name: 'Italian', emoji: '🍝', count: 7, popular: true },
      { id: 'indian', name: 'Indian', emoji: '🍛', count: 4, popular: false },
      { id: 'healthy', name: 'Healthy', emoji: '🥗', count: 9, popular: false },
      { id: 'dessert', name: 'Desserts', emoji: '🍰', count: 6, popular: false }
    ];

    setTimeout(() => {
      setCuisines(mockCuisines);
      setIsLoading(false);
    }, 500);
  }, []);

  if (isLoading) {
    return (
      <div className="mb-8">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Explore Cuisines</h2>
          <p className="text-gray-600">Discover amazing food from different cultures</p>
        </div>
        <div className="flex space-x-3 overflow-x-auto pb-4 px-4 scrollbar-hide">
          {[...Array(8)].map((_, index) => (
            <div key={index} className="flex-shrink-0 w-24 h-24 bg-gray-200 rounded-2xl animate-pulse"></div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="mb-8">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Explore Cuisines 🌍</h2>
        <p className="text-gray-600">Discover amazing food from different cultures</p>
      </div>
      
      <div className="flex space-x-3 overflow-x-auto pb-4 px-4 scrollbar-hide">
        {cuisines.map((cuisine, index) => (
          <button
            key={cuisine.id}
            onClick={() => onCuisineSelect(cuisine.id)}
            className={`flex-shrink-0 relative group transition-all duration-300 transform hover:scale-105 ${
              selectedFilter === cuisine.id ? 'scale-105' : ''
            }`}
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div
              className={`w-24 h-24 rounded-2xl flex flex-col items-center justify-center border-2 transition-all duration-300 ${
                selectedFilter === cuisine.id
                  ? 'border-orange-500 bg-gradient-to-br from-orange-50 to-red-50 shadow-lg'
                  : 'border-gray-200 bg-white hover:border-orange-300 hover:shadow-md'
              }`}
            >
              <span className="text-2xl mb-1 group-hover:scale-110 transition-transform duration-200">
                {cuisine.emoji}
              </span>
              <span
                className={`text-xs font-medium transition-colors duration-200 text-center ${
                  selectedFilter === cuisine.id ? 'text-orange-700' : 'text-gray-700 group-hover:text-orange-600'
                }`}
              >
                {cuisine.name}
              </span>
            </div>
            
            {/* Popular Badge */}
            {cuisine.popular && (
              <div className="absolute -top-1 -right-1 bg-gradient-to-r from-yellow-400 to-orange-500 text-white text-xs px-2 py-1 rounded-full font-bold shadow-lg">
                🔥
              </div>
            )}
            
            {/* Count Badge */}
            <div className="absolute -bottom-1 -right-1 bg-gray-800 text-white text-xs px-2 py-1 rounded-full font-medium shadow-lg">
              {cuisine.count}
            </div>
            
            {/* Selection Indicator */}
            {selectedFilter === cuisine.id && (
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-orange-500 to-red-500 opacity-20 animate-pulse"></div>
            )}
          </button>
        ))}
      </div>
      
      {/* Enhanced Progress Indicator */}
      <div className="flex justify-center mt-6">
        <div className="flex space-x-2">
          {cuisines.slice(0, 5).map((_, index) => (
            <div
              key={index}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index === 0 ? 'bg-orange-500 w-6' : 'bg-gray-300'
              }`}
            ></div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CuisineCarousel;