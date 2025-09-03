import React, { useState, useEffect } from 'react';
import { useNotification } from '@/context/NotificationContext';

const WeatherFoodSuggestion = () => {
  const [weather, setWeather] = useState(null);
  const [suggestion, setSuggestion] = useState(null);
  const [loading, setLoading] = useState(true);
  const { showInfo } = useNotification();

  // Mock weather data (in real app, you'd fetch from weather API)
  const mockWeatherData = [
    { temp: 75, condition: 'sunny', icon: '☀️', description: 'Sunny' },
    { temp: 45, condition: 'rainy', icon: '🌧️', description: 'Rainy' },
    { temp: 32, condition: 'snowy', icon: '❄️', description: 'Snowy' },
    { temp: 85, condition: 'hot', icon: '🔥', description: 'Hot' },
    { temp: 65, condition: 'cloudy', icon: '☁️', description: 'Cloudy' }
  ];

  const foodSuggestions = {
    sunny: {
      foods: ['🥗 Fresh Salads', '🍨 Ice Cream', '🥤 Cold Smoothies', '🍉 Fresh Fruits'],
      message: 'Perfect weather for fresh, light meals!',
      color: 'from-yellow-400 to-orange-500'
    },
    rainy: {
      foods: ['🍲 Hot Soup', '☕ Hot Coffee', '🍕 Comfort Pizza', '🍜 Warm Ramen'],
      message: 'Cozy up with some warm comfort food!',
      color: 'from-blue-400 to-cyan-500'
    },
    snowy: {
      foods: ['🔥 Spicy Food', '🍫 Hot Chocolate', '🥘 Hearty Stews', '🍛 Hot Curry'],
      message: 'Warm up with hearty, spicy dishes!',
      color: 'from-blue-300 to-purple-400'
    },
    hot: {
      foods: ['🧊 Frozen Treats', '🥒 Cold Gazpacho', '🍧 Shaved Ice', '🥤 Iced Drinks'],
      message: 'Beat the heat with cool refreshments!',
      color: 'from-red-400 to-pink-500'
    },
    cloudy: {
      foods: ['🍔 Classic Burgers', '🌮 Street Tacos', '🍝 Pasta Dishes', '🥪 Sandwiches'],
      message: 'Great weather for classic comfort foods!',
      color: 'from-gray-400 to-gray-600'
    }
  };

  useEffect(() => {
    // Simulate weather API call
    const fetchWeather = () => {
      setLoading(true);
      setTimeout(() => {
        const randomWeather = mockWeatherData[Math.floor(Math.random() * mockWeatherData.length)];
        setWeather(randomWeather);
        setSuggestion(foodSuggestions[randomWeather.condition]);
        setLoading(false);
      }, 1500);
    };

    fetchWeather();
  }, []);

  const handleSuggestionClick = (food) => {
    showInfo(`Great choice! Looking for ${food} options 🍽️`, { duration: 3000 });
  };

  if (loading) {
    return (
      <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-6 mb-8">
        <div className="flex items-center justify-center space-x-3">
          <div className="animate-spin rounded-full h-6 w-6 border-2 border-blue-400 border-t-transparent"></div>
          <span className="text-blue-600 font-medium">Checking weather for food suggestions...</span>
        </div>
      </div>
    );
  }

  if (!weather || !suggestion) return null;

  return (
    <div className={`relative bg-gradient-to-br ${suggestion.color} bg-opacity-10 rounded-2xl p-6 mb-8 border border-white/20 backdrop-blur-sm overflow-hidden`}>
      <div className="flex items-start space-x-4">
        {/* Weather Info */}
        <div className="flex-shrink-0">
          <div className={`w-16 h-16 bg-gradient-to-br ${suggestion.color} rounded-full flex items-center justify-center text-2xl shadow-lg animate-float`}>
            {weather.icon}
          </div>
        </div>
        
        {/* Content */}
        <div className="flex-1">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h3 className="text-xl font-bold text-gray-800 flex items-center">
                <span className="mr-2">🌡️</span>
                Weather-Based Recommendations
              </h3>
              <p className="text-sm text-gray-600">
                {weather.temp}°F • {weather.description} • {suggestion.message}
              </p>
            </div>
            <button
              onClick={() => window.location.reload()}
              className="p-2 rounded-full hover:bg-white/20 transition-colors duration-200 group"
              title="Refresh weather"
            >
              <svg className="w-4 h-4 text-gray-600 group-hover:text-gray-800 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
            </button>
          </div>
          
          {/* Food Suggestions */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {suggestion.foods.map((food, index) => (
              <button
                key={index}
                onClick={() => handleSuggestionClick(food)}
                className="bg-white/60 hover:bg-white/80 backdrop-blur-sm rounded-xl p-3 text-center transition-all duration-200 transform hover:scale-105 hover:shadow-md group border border-white/30"
              >
                <div className="text-lg font-medium text-gray-800 group-hover:text-gray-900">
                  {food}
                </div>
                <div className="text-xs text-gray-500 mt-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  Tap to explore
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
      
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-white/10 to-transparent rounded-full transform translate-x-16 -translate-y-16"></div>
      <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-white/10 to-transparent rounded-full transform -translate-x-12 translate-y-12"></div>
    </div>
  );
};

export default WeatherFoodSuggestion;