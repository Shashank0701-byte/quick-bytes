import React, { useState, useEffect } from 'react';
import { useNotification } from '@/context/NotificationContext';

const EnhancedWeatherSuggestions = ({ className = '' }) => {
  const { showInfo } = useNotification();
  const [weatherData, setWeatherData] = useState({
    temperature: 72,
    condition: 'sunny',
    humidity: 45,
    season: 'summer'
  });
  const [suggestions, setSuggestions] = useState([]);

  useEffect(() => {
    // Mock weather data - in real app, this would come from weather API
    const mockWeather = {
      temperature: 75 + Math.floor(Math.random() * 20) - 10, // Random temp between 65-85
      condition: ['sunny', 'cloudy', 'rainy', 'snowy'][Math.floor(Math.random() * 4)],
      humidity: 30 + Math.floor(Math.random() * 40), // Random humidity 30-70%
      season: getCurrentSeason()
    };
    
    setWeatherData(mockWeather);
    generateSuggestions(mockWeather);
  }, []);

  const getCurrentSeason = () => {
    const month = new Date().getMonth();
    if (month >= 2 && month <= 4) return 'spring';
    if (month >= 5 && month <= 7) return 'summer';
    if (month >= 8 && month <= 10) return 'fall';
    return 'winter';
  };

  const generateSuggestions = (weather) => {
    let newSuggestions = [];

    // Temperature-based suggestions
    if (weather.temperature > 80) {
      newSuggestions.push(
        { type: 'cold', title: 'Beat the Heat', items: ['Ice Cream', 'Cold Smoothies', 'Iced Coffee', 'Fresh Salads'], icon: '🧊', color: 'from-blue-400 to-cyan-500' },
        { type: 'light', title: 'Light & Fresh', items: ['Sushi', 'Greek Salad', 'Gazpacho', 'Fruit Bowls'], icon: '🥗', color: 'from-green-400 to-emerald-500' }
      );
    } else if (weather.temperature < 50) {
      newSuggestions.push(
        { type: 'warm', title: 'Warm & Cozy', items: ['Hot Soup', 'Mac & Cheese', 'Hot Chocolate', 'Grilled Sandwiches'], icon: '🔥', color: 'from-orange-400 to-red-500' },
        { type: 'comfort', title: 'Comfort Food', items: ['Pizza', 'Burgers', 'Pasta', 'Stew'], icon: '🍲', color: 'from-yellow-400 to-orange-500' }
      );
    } else {
      newSuggestions.push(
        { type: 'balanced', title: 'Perfect Weather', items: ['Asian Fusion', 'Mediterranean', 'Fresh Pasta', 'Grilled Chicken'], icon: '☀️', color: 'from-green-400 to-blue-500' }
      );
    }

    // Condition-based suggestions
    if (weather.condition === 'rainy') {
      newSuggestions.push(
        { type: 'indoor', title: 'Rainy Day Comfort', items: ['Hot Pizza', 'Ramen', 'Tea & Pastries', 'Hearty Stews'], icon: '🌧️', color: 'from-blue-400 to-indigo-500' }
      );
    } else if (weather.condition === 'sunny') {
      newSuggestions.push(
        { type: 'outdoor', title: 'Sunny Day Special', items: ['BBQ', 'Picnic Foods', 'Fresh Wraps', 'Fruit Smoothies'], icon: '☀️', color: 'from-yellow-400 to-orange-500' }
      );
    }

    // Season-based suggestions
    if (weather.season === 'fall') {
      newSuggestions.push(
        { type: 'seasonal', title: 'Fall Favorites', items: ['Pumpkin Spice Latte', 'Apple Pie', 'Butternut Squash Soup', 'Cinnamon Rolls'], icon: '🍂', color: 'from-orange-400 to-red-600' }
      );
    } else if (weather.season === 'winter') {
      newSuggestions.push(
        { type: 'seasonal', title: 'Winter Warmers', items: ['Hot Cocoa', 'Beef Stew', 'Mulled Wine', 'Gingerbread'], icon: '❄️', color: 'from-blue-500 to-purple-600' }
      );
    } else if (weather.season === 'spring') {
      newSuggestions.push(
        { type: 'seasonal', title: 'Spring Fresh', items: ['Fresh Berries', 'Green Smoothies', 'Light Salads', 'Herbal Teas'], icon: '🌸', color: 'from-pink-400 to-green-500' }
      );
    } else if (weather.season === 'summer') {
      newSuggestions.push(
        { type: 'seasonal', title: 'Summer Specials', items: ['Iced Drinks', 'Grilled Foods', 'Fresh Fruit', 'Light Seafood'], icon: '🌞', color: 'from-yellow-400 to-pink-500' }
      );
    }

    setSuggestions(newSuggestions.slice(0, 3)); // Limit to 3 suggestions
  };

  const getWeatherIcon = () => {
    switch (weatherData.condition) {
      case 'sunny': return '☀️';
      case 'cloudy': return '☁️';
      case 'rainy': return '🌧️';
      case 'snowy': return '❄️';
      default: return '🌤️';
    }
  };

  const getWeatherDescription = () => {
    const temp = weatherData.temperature;
    const condition = weatherData.condition;
    
    if (temp > 80) return `It's ${temp}°F and ${condition} - perfect for something cool!`;
    if (temp < 50) return `It's ${temp}°F and ${condition} - time for something warm!`;
    return `It's ${temp}°F and ${condition} - great weather for any cuisine!`;
  };

  const handleSuggestionClick = (suggestion) => {
    showInfo(`🍽️ Searching for ${suggestion.title.toLowerCase()} options...`);
  };

  return (
    <div className={`bg-gradient-to-br from-sky-50 to-indigo-50 rounded-2xl p-6 border border-sky-100 ${className}`}>
      {/* Weather Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="text-4xl">{getWeatherIcon()}</div>
          <div>
            <h3 className="text-xl font-bold text-gray-800">Weather-Based Suggestions</h3>
            <p className="text-gray-600 text-sm">{getWeatherDescription()}</p>
          </div>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-sky-600">{weatherData.temperature}°F</div>
          <div className="text-sm text-gray-500 capitalize">{weatherData.condition}</div>
        </div>
      </div>

      {/* Weather Details */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-white/60 rounded-xl p-3 text-center">
          <div className="text-lg">🌡️</div>
          <div className="text-sm font-semibold text-gray-700">Temperature</div>
          <div className="text-xs text-gray-600">{weatherData.temperature}°F</div>
        </div>
        <div className="bg-white/60 rounded-xl p-3 text-center">
          <div className="text-lg">💧</div>
          <div className="text-sm font-semibold text-gray-700">Humidity</div>
          <div className="text-xs text-gray-600">{weatherData.humidity}%</div>
        </div>
        <div className="bg-white/60 rounded-xl p-3 text-center">
          <div className="text-lg">📅</div>
          <div className="text-sm font-semibold text-gray-700">Season</div>
          <div className="text-xs text-gray-600 capitalize">{weatherData.season}</div>
        </div>
      </div>

      {/* Suggestions */}
      <div className="space-y-4">
        {suggestions.map((suggestion, index) => (
          <div
            key={index}
            onClick={() => handleSuggestionClick(suggestion)}
            className="bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer group"
          >
            <div className="flex items-start space-x-4">
              <div className={`w-12 h-12 bg-gradient-to-r ${suggestion.color} rounded-full flex items-center justify-center text-white text-xl group-hover:scale-110 transition-transform duration-200`}>
                {suggestion.icon}
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-gray-800 mb-2 group-hover:text-sky-600 transition-colors">
                  {suggestion.title}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {suggestion.items.map((item, itemIndex) => (
                    <span
                      key={itemIndex}
                      className="text-xs bg-sky-100 text-sky-700 px-2 py-1 rounded-full group-hover:bg-sky-200 transition-colors"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
              <div className="text-sky-400 group-hover:text-sky-600 transition-colors">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Weather Tip */}
      <div className="mt-6 bg-gradient-to-r from-sky-100 to-indigo-100 rounded-xl p-4 border border-sky-200">
        <div className="flex items-start space-x-3">
          <div className="text-2xl">💡</div>
          <div>
            <h5 className="font-semibold text-sky-800 mb-1">Pro Tip</h5>
            <p className="text-sky-700 text-sm">
              {weatherData.temperature > 80 
                ? "Stay hydrated! Consider ordering drinks and light meals to beat the heat."
                : weatherData.temperature < 50
                ? "Warm up with comfort foods! Hot soups and beverages are perfect for this weather."
                : "Perfect weather for outdoor dining! Consider ordering for a picnic or patio meal."
              }
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EnhancedWeatherSuggestions;