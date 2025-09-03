import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import apiService from '@/api/apiService';
import LoadingSkeleton from '@/components/UI/LoadingSkeleton';
import CuisineCarousel from '@/components/UI/CuisineCarousel';
import FloatingActionButton from '@/components/UI/FloatingActionButton';
import QuickStats from '@/components/UI/QuickStats';
import PersonalizedHero from '@/components/UI/PersonalizedHero';
import OrderAgainSection from '@/components/UI/OrderAgainSection';
import TrendingSection from '@/components/UI/TrendingSection';
import SocialProof from '@/components/UI/SocialProof';
import LoyaltyProgram from '@/components/UI/LoyaltyProgram';
import SocialActivityFeed from '@/components/UI/SocialActivityFeed';
import { useNotification } from '@/context/NotificationContext';
import { useAuth } from '@/context/AuthContext';

const FilterButtons = ({ selectedFilter, onFilterChange }) => {
  const filters = [
    { id: 'all', label: 'All', icon: '🍽️' },
    { id: 'pizza', label: 'Pizza', icon: '🍕' },
    { id: 'asian', label: 'Asian', icon: '🍜' },
    { id: 'burger', label: 'Burgers', icon: '🍔' },
    { id: 'healthy', label: 'Healthy', icon: '🥗' },
    { id: 'dessert', label: 'Desserts', icon: '🍰' },
  ];

  return (
    <div className="flex flex-wrap gap-3 mb-8">
      {filters.map((filter) => (
        <button
          key={filter.id}
          onClick={() => onFilterChange(filter.id)}
          className={`flex items-center px-4 py-2 rounded-full font-medium transition-all duration-200 transform hover:scale-105 ${
            selectedFilter === filter.id
              ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-lg'
              : 'bg-white text-gray-700 border border-gray-200 hover:border-orange-300 hover:bg-orange-50'
          }`}
        >
          <span className="mr-2 text-lg">{filter.icon}</span>
          {filter.label}
        </button>
      ))}
    </div>
  );
};

const FavoriteButton = ({ restaurantId, isFavorite, onToggle }) => {
  return (
    <button
      onClick={(e) => {
        e.preventDefault();
        onToggle(restaurantId);
      }}
      className={`absolute top-4 left-4 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 transform hover:scale-110 ${
        isFavorite
          ? 'bg-red-500 text-white shadow-lg'
          : 'bg-white/80 backdrop-blur-sm text-gray-600 hover:bg-white'
      }`}
    >
      <svg className="w-5 h-5" fill={isFavorite ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    </button>
  );
};

const RestaurantCard = ({ restaurant, isFavorite, onToggleFavorite }) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [deliveryTime, setDeliveryTime] = useState(restaurant.deliveryTime);
  const [busyStatus, setBusyStatus] = useState('normal');
  const [promotion, setPromotion] = useState(null);
  const [hasOrderedBefore, setHasOrderedBefore] = useState(false);
  const { showSuccess } = useNotification();

  // Simulate dynamic delivery time and status
  useEffect(() => {
    const baseTime = parseInt(restaurant.deliveryTime.split('-')[0]);
    const randomAddition = Math.floor(Math.random() * 10);
    const newTime = `${baseTime + randomAddition}-${baseTime + randomAddition + 10} min`;
    setDeliveryTime(newTime);
    
    // Simulate busy status
    const statuses = ['normal', 'busy', 'very_busy'];
    const weights = [0.6, 0.3, 0.1];
    const randomStatus = Math.random();
    if (randomStatus < weights[0]) setBusyStatus('normal');
    else if (randomStatus < weights[0] + weights[1]) setBusyStatus('busy');
    else setBusyStatus('very_busy');
    
    // Simulate random promotions
    const promos = [
      null,
      { text: '20% off orders over $25', type: 'discount' },
      { text: 'Free delivery', type: 'shipping' },
      { text: 'Buy 1 Get 1 Free on selected items', type: 'special' },
      null,
      null // More nulls to make promos less frequent
    ];
    setPromotion(promos[Math.floor(Math.random() * promos.length)]);
    
    // Simulate whether user has ordered from this restaurant before
    setHasOrderedBefore(Math.random() > 0.6);
  }, [restaurant.deliveryTime]);

  const getBusyIndicator = () => {
    switch (busyStatus) {
      case 'busy':
        return { text: 'Popular right now', color: 'bg-yellow-500', icon: '🔥' };
      case 'very_busy':
        return { text: 'High demand - order soon!', color: 'bg-red-500', icon: '⚡' };
      default:
        return null;
    }
  };

  const handleQuickReorder = (e) => {
    e.preventDefault();
    showSuccess(`🛒 Added your usual order from ${restaurant.name} to cart!`);
  };

  const busyIndicator = getBusyIndicator();
  const deliveryCost = Math.random() > 0.3 ? '$2.99' : 'FREE';
  const avgOrderValue = `$${(15 + Math.random() * 15).toFixed(0)}-${(25 + Math.random() * 20).toFixed(0)}`;

  return (
    <Link 
      to={`/restaurant/${restaurant.id}`}
      className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 hover:scale-[1.02] overflow-hidden relative"
    >
      {/* Recommended Badge for returning customers */}
      {hasOrderedBefore && (
        <div className="absolute top-2 left-2 z-10 bg-gradient-to-r from-blue-500 to-purple-500 text-white text-xs font-bold px-2 py-1 rounded-full shadow-lg">
          ⭐ Recommended for you
        </div>
      )}
      
      <div className="relative">
        <div className="relative h-48 bg-gradient-to-br from-gray-200 to-gray-300">
          <img
            src={restaurant.imageUrl}
            alt={restaurant.name}
            className={`w-full h-full object-cover transition-opacity duration-300 ${
              imageLoaded ? 'opacity-100' : 'opacity-0'
            }`}
            onLoad={() => setImageLoaded(true)}
          />
          {!imageLoaded && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="animate-pulse text-4xl">
                {restaurant.cuisine.includes('Pizza') ? '🍕' : 
                 restaurant.cuisine.includes('Asian') ? '🍜' : 
                 restaurant.cuisine.includes('Burger') ? '🍔' : '🍽️'}
              </div>
            </div>
          )}
          
          <FavoriteButton 
            restaurantId={restaurant.id} 
            isFavorite={isFavorite} 
            onToggle={onToggleFavorite} 
          />
          
          {/* Quick Reorder Button for returning customers */}
          {hasOrderedBefore && (
            <button
              onClick={handleQuickReorder}
              className="absolute top-4 right-14 bg-gradient-to-r from-green-500 to-emerald-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg hover:from-green-600 hover:to-emerald-600 transition-all duration-200 transform hover:scale-105 z-10"
            >
              🔄 Reorder
            </button>
          )}
          
          {/* Promotion Badge */}
          {promotion && (
            <div className={`absolute ${hasOrderedBefore ? 'top-12' : 'top-4'} left-14 bg-gradient-to-r from-green-500 to-emerald-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg animate-pulse`}>
              🎯 {promotion.text}
            </div>
          )}
          
          {/* Rating Badge */}
          <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 flex items-center space-x-1 shadow-lg">
            <svg className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 24 24">
              <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
            </svg>
            <span className="text-sm font-bold text-gray-800">{restaurant.rating}</span>
          </div>
          
          {/* Busy Status Badge */}
          {busyIndicator && (
            <div className={`absolute bottom-4 left-4 ${busyIndicator.color} text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg flex items-center space-x-1`}>
              <span>{busyIndicator.icon}</span>
              <span>{busyIndicator.text}</span>
            </div>
          )}
          
          {/* Delivery Time Badge */}
          <div className="absolute bottom-4 right-4 bg-gradient-to-r from-green-500 to-green-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
            ⚡ {deliveryTime}
          </div>
        </div>
      </div>
      
      <div className="p-6">
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-xl font-bold text-gray-800 group-hover:text-orange-600 transition-colors duration-200">
            {restaurant.name}
          </h3>
          <div className="flex flex-col items-end">
            <div className="flex items-center space-x-1 text-orange-600 mb-1">
              <span className="text-sm font-semibold">$$</span>
            </div>
            <div className="text-xs text-gray-500">
              Avg: {avgOrderValue}
            </div>
          </div>
        </div>
        
        <p className="text-gray-600 mb-4 flex items-center">
          <span className="mr-2 text-lg">
            {restaurant.cuisine.includes('Pizza') ? '🍕' : 
             restaurant.cuisine.includes('Asian') ? '🍜' : 
             restaurant.cuisine.includes('Burger') ? '🍔' : 
             restaurant.cuisine.includes('Mexican') ? '🌮' : '🍽️'}
          </span>
          {restaurant.cuisine}
          {hasOrderedBefore && (
            <span className="ml-2 text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full">
              📝 Previously ordered
            </span>
          )}
        </p>
        
        {/* Enhanced Bottom Section */}
        <div className="space-y-3">
          {/* Delivery Info Row */}
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center space-x-4 text-gray-500">
              <div className="flex items-center">
                <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
                {restaurant.menuItemCount} items
              </div>
              <div className="flex items-center">
                <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                2.5 km
              </div>
            </div>
            
            <div className={`text-sm font-semibold ${
              deliveryCost === 'FREE' ? 'text-green-600' : 'text-gray-600'
            }`}>
              {deliveryCost === 'FREE' ? '🚚 FREE Delivery' : `🚚 ${deliveryCost} delivery`}
            </div>
          </div>
          
          {/* Action Row */}
          <div className="flex items-center justify-between pt-2 border-t border-gray-100">
            <div className="flex items-center text-orange-600 group-hover:text-orange-700 transition-colors duration-200">
              <span className="text-sm font-medium mr-2">View Menu</span>
              <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
            
            {promotion && (
              <div className="text-xs text-green-600 font-medium animate-pulse">
                💰 Special Offer
              </div>
            )}
          </div>
        </div>
        
        {/* Social Proof Section - Show for some restaurants */}
        {Math.random() > 0.6 && (
          <div className="mt-4">
            <SocialProof restaurantId={restaurant.id} className="" />
          </div>
        )}
      </div>
    </Link>
  );
};

const HomePage = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [filteredRestaurants, setFilteredRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [favorites, setFavorites] = useState(new Set());
  const { showSuccess, showError } = useNotification();
  const { user } = useAuth();

  useEffect(() => {
    fetchRestaurants();
    // Load favorites from localStorage
    const savedFavorites = localStorage.getItem('favorites');
    if (savedFavorites) {
      setFavorites(new Set(JSON.parse(savedFavorites)));
    }
  }, []);

  useEffect(() => {
    filterRestaurants();
  }, [restaurants, searchTerm, selectedFilter]);

  const fetchRestaurants = async () => {
    try {
      setLoading(true);
      const response = await apiService.getRestaurants();
      setRestaurants(response.data);
    } catch (err) {
      setError('Failed to load restaurants. Please try again.');
      console.error('Error fetching restaurants:', err);
    } finally {
      setLoading(false);
    }
  };

  const filterRestaurants = () => {
    let filtered = restaurants;
    
    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(restaurant => 
        restaurant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        restaurant.cuisine.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    // Filter by category
    if (selectedFilter !== 'all') {
      filtered = filtered.filter(restaurant => 
        restaurant.cuisine.toLowerCase().includes(selectedFilter.toLowerCase())
      );
    }
    
    setFilteredRestaurants(filtered);
  };

  const handleToggleFavorite = (restaurantId) => {
    const newFavorites = new Set(favorites);
    const restaurantName = restaurants.find(r => r.id === restaurantId)?.name || 'Restaurant';
    
    if (newFavorites.has(restaurantId)) {
      newFavorites.delete(restaurantId);
      showError(`💔 Removed ${restaurantName} from favorites`, { duration: 2000 });
    } else {
      newFavorites.add(restaurantId);
      showSuccess(`❤️ Added ${restaurantName} to favorites!`, { duration: 2000 });
    }
    setFavorites(newFavorites);
    localStorage.setItem('favorites', JSON.stringify([...newFavorites]));
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-red-50">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center mb-8">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-orange-200 border-t-orange-500 mb-4"></div>
            <p className="text-gray-600 animate-pulse">Loading delicious restaurants...</p>
          </div>
          <LoadingSkeleton type="restaurant" count={8} />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <div className="bg-red-50 border border-red-200 rounded-2xl p-8 max-w-md mx-auto">
            <div className="text-6xl mb-4">😔</div>
            <h3 className="text-lg font-medium text-red-800 mb-2">Oops! Something went wrong</h3>
            <p className="text-red-700 mb-6">{error}</p>
            <button
              onClick={fetchRestaurants}
              className="bg-gradient-to-r from-red-500 to-red-600 text-white px-6 py-3 rounded-xl hover:from-red-600 hover:to-red-700 transition-all duration-200 transform hover:scale-105 shadow-lg"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-red-50">
      <div className="container mx-auto px-4 py-8">
        {/* Personalized Hero Section */}
        <PersonalizedHero searchTerm={searchTerm} onSearch={setSearchTerm} />

        {/* Order Again Section (for logged-in users) */}
        {user && <OrderAgainSection />}

        {/* Trending Section */}
        <TrendingSection />

        {/* Social Activity Feed & Loyalty Program (for logged-in users) */}
        {user && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
            <div className="lg:col-span-2">
              <SocialActivityFeed />
            </div>
            <div className="lg:col-span-1">
              <div className="bg-white rounded-xl p-4 border border-gray-200">
                <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
                  <span className="mr-2">🎯</span>
                  Your Rewards
                </h3>
                <LoyaltyProgram />
              </div>
            </div>
          </div>
        )}

        {/* Cuisine Filter Buttons with better spacing */}
        <div className="mb-8">
          <CuisineCarousel 
            selectedFilter={selectedFilter} 
            onCuisineSelect={setSelectedFilter} 
          />
        </div>

        {/* Quick Stats */}
        <QuickStats />

        {/* Enhanced Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {[
            { icon: '⚡', title: 'Lightning Fast', subtitle: 'Average delivery: 25-30 min', color: 'from-yellow-400 to-orange-500' },
            { icon: '🎯', title: 'Quality Guaranteed', subtitle: 'Fresh ingredients, perfect taste', color: 'from-green-400 to-blue-500' },
            { icon: '💰', title: 'Best Prices', subtitle: 'Affordable meals for everyone', color: 'from-purple-400 to-pink-500' }
          ].map((stat, index) => (
            <div 
              key={index} 
              className="text-center p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 group"
            >
              <div className={`bg-gradient-to-r ${stat.color} rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 text-2xl group-hover:scale-110 transition-transform duration-300`}>
                {stat.icon}
              </div>
              <h3 className="text-lg font-bold text-gray-800 mb-2 group-hover:text-orange-600 transition-colors">{stat.title}</h3>
              <p className="text-gray-600">{stat.subtitle}</p>
            </div>
          ))}
        </div>

        {/* Results Header */}
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold text-gray-800">
            {searchTerm || selectedFilter !== 'all' ? 
              `Found ${filteredRestaurants.length} restaurants` : 
              'Featured Restaurants'
            }
          </h2>
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="text-gray-500 hover:text-gray-700 flex items-center"
            >
              <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
              Clear search
            </button>
          )}
        </div>

        {/* Restaurants Grid */}
        {filteredRestaurants.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-8xl mb-6">🔍</div>
            <h3 className="text-2xl font-bold text-gray-600 mb-4">
              {searchTerm ? 'No restaurants found' : 'No restaurants available'}
            </h3>
            <p className="text-gray-500 mb-8">
              {searchTerm ? 'Try searching for something else!' : 'Check back later for delicious options!'}
            </p>
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-6 py-3 rounded-xl hover:from-orange-600 hover:to-red-600 transition-all duration-200 transform hover:scale-105 shadow-lg"
              >
                Show all restaurants
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredRestaurants.map((restaurant, index) => (
              <div 
                key={restaurant.id} 
                className="animate-fade-in" 
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <RestaurantCard 
                  restaurant={restaurant} 
                  isFavorite={favorites.has(restaurant.id)}
                  onToggleFavorite={handleToggleFavorite}
                />
              </div>
            ))}
          </div>
        )}

        {/* Enhanced CTA Section */}
        <div className="mt-16 bg-gradient-to-r from-orange-500 to-red-500 rounded-3xl p-8 text-center text-white shadow-2xl">
          <div className="max-w-3xl mx-auto">
            <h3 className="text-3xl font-bold mb-4">Hungry? Let's get you fed! 🍽️</h3>
            <p className="text-orange-100 mb-8 text-lg">
              Browse our amazing restaurants and find your next favorite meal. 
              Fast delivery, great prices, and delicious food await!
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { icon: '📱', text: 'Real-time order tracking' },
                { icon: '💳', text: 'Multiple payment options' },
                { icon: '🚚', text: 'Free delivery over $25' },
                { icon: '⭐', text: '4.8+ average rating' }
              ].map((feature, index) => (
                <div key={index} className="flex items-center justify-center text-orange-100">
                  <span className="text-2xl mr-3">{feature.icon}</span>
                  <span className="font-medium">{feature.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      
      {/* Floating Action Button */}
      <FloatingActionButton />
    </div>
  );
};

export default HomePage;