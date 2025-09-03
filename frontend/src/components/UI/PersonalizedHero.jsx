import React, { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import EnhancedWeatherSuggestions from './EnhancedWeatherSuggestions';

const PersonalizedHero = ({ searchTerm, onSearch }) => {
  const { user } = useAuth();
  const [greeting, setGreeting] = useState('');
  const [mealSuggestion, setMealSuggestion] = useState('');
  const [weatherInfo, setWeatherInfo] = useState(null);
  const [showDetailedWeather, setShowDetailedWeather] = useState(false);

  useEffect(() => {
    const now = new Date();
    const hour = now.getHours();
    
    // Time-based greetings
    if (hour < 11) {
      setGreeting('Good morning');
      setMealSuggestion('breakfast');
    } else if (hour < 17) {
      setGreeting('Good afternoon');
      setMealSuggestion('lunch');
    } else {
      setGreeting('Good evening');
      setMealSuggestion('dinner');
    }

    // Mock weather data
    const weatherConditions = [
      { temp: 72, condition: 'sunny', emoji: '☀️', suggestion: 'Perfect weather for fresh salads!' },
      { temp: 45, condition: 'rainy', emoji: '🌧️', suggestion: 'How about some warm soup?' },
      { temp: 85, condition: 'hot', emoji: '🔥', suggestion: 'Cool down with iced drinks!' }
    ];
    
    setWeatherInfo(weatherConditions[Math.floor(Math.random() * weatherConditions.length)]);
  }, []);

  const getMealEmoji = () => {
    switch (mealSuggestion) {
      case 'breakfast': return '🌅';
      case 'lunch': return '☀️';
      case 'dinner': return '🌙';
      default: return '🍽️';
    }
  };

  return (
    <div className="text-center mb-16 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-br from-orange-50 via-white to-red-50 opacity-60 rounded-3xl"></div>
      <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-orange-200 to-red-200 rounded-full opacity-20 transform translate-x-32 -translate-y-32"></div>
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-gradient-to-tr from-yellow-200 to-orange-200 rounded-full opacity-20 transform -translate-x-24 translate-y-24"></div>
      
      <div className="relative z-10 py-16 px-6">
        {/* Personalized Greeting */}
        {user ? (
          <div className="mb-8">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="text-gray-800">{greeting}, </span>
              <span className="bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
                {user.username}! {getMealEmoji()}
              </span>
            </h1>
            
            {/* Weather-based suggestion */}
            {weatherInfo && (
              <div className="space-y-6 mb-8">
                <button
                  onClick={() => setShowDetailedWeather(!showDetailedWeather)}
                  className="inline-flex items-center bg-orange-500 hover:bg-orange-600 text-white rounded-full px-6 py-3 shadow-lg border border-orange-400 transition-all duration-200 transform hover:scale-105"
                >
                  <span className="text-2xl mr-3">{weatherInfo.emoji}</span>
                  <div className="text-left">
                    <div className="text-sm font-bold text-white">
                      {weatherInfo.temp}°F outside
                    </div>
                    <div className="text-xs font-medium text-white/90">
                      {weatherInfo.suggestion}
                    </div>
                  </div>
                  <svg className={`w-4 h-4 ml-3 text-white transition-transform ${showDetailedWeather ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                
                {showDetailedWeather && (
                  <div className="max-w-4xl mx-auto animate-fade-in">
                    <EnhancedWeatherSuggestions />
                  </div>
                )}
              </div>
            )}
            
            <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
              Ready for some delicious {mealSuggestion}? Let's find your perfect meal! 🍽️
            </p>
          </div>
        ) : (
          <div className="mb-8">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
                Delicious Food,
              </span>
              <br />
              <span className="text-gray-800">Delivered Fast ⚡</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
              Choose from our selection of amazing restaurants and get your favorite meals 
              delivered right to your doorstep in minutes!
            </p>
          </div>
        )}

        {/* Search Bar */}
        <div className="max-w-2xl mx-auto mb-6">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => onSearch(e.target.value)}
              className="block w-full pl-12 pr-4 py-4 border border-gray-300 rounded-2xl leading-5 bg-white/90 backdrop-blur-sm placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 text-gray-900 shadow-xl text-lg"
              placeholder={user ? `Search for ${mealSuggestion} or your favorite restaurant...` : "Search restaurants, cuisines, or dishes..."}
            />
          </div>
        </div>
            
        {/* Quick search suggestions */}
        {user && (
          <div className="flex justify-center">
            <div className="flex flex-wrap gap-3 justify-center p-4 bg-white rounded-2xl shadow-lg border border-gray-300">
              {['🍕 Pizza', '🍔 Burgers', '🍜 Asian', '🥗 Healthy'].map((suggestion, index) => (
                <button
                  key={index}
                  onClick={() => onSearch(suggestion.split(' ')[1])}
                  className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg transition-all duration-200 font-semibold shadow-md hover:shadow-lg transform hover:scale-105"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PersonalizedHero;