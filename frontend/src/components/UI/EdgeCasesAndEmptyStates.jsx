import React, { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';

// New User Onboarding Component
export const NewUserOnboarding = ({ onComplete }) => {
  const [step, setStep] = useState(0);
  const [showModal, setShowModal] = useState(true);

  const onboardingSteps = [
    {
      title: "Welcome to QuickBites! 🍕",
      description: "Your favorite food delivery app with social features and rewards",
      icon: "🎉",
      action: "Get Started"
    },
    {
      title: "Discover & Connect 👥",
      description: "See what your friends are ordering and discover new favorites together",
      icon: "🔍",
      action: "Sounds Great"
    },
    {
      title: "Earn Rewards 🎯",
      description: "Every order earns points. Build streaks for bonus rewards!",
      icon: "⭐",
      action: "Let's Order"
    }
  ];

  const handleNext = () => {
    if (step < onboardingSteps.length - 1) {
      setStep(step + 1);
    } else {
      setShowModal(false);
      onComplete();
    }
  };

  if (!showModal) return null;

  const currentStep = onboardingSteps[step];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-3xl p-8 max-w-md mx-4 text-center shadow-2xl animate-bounce-in">
        <div className="text-6xl mb-6 animate-float">{currentStep.icon}</div>
        
        <h2 className="text-2xl font-bold text-gray-800 mb-4">{currentStep.title}</h2>
        <p className="text-gray-600 mb-8 leading-relaxed">{currentStep.description}</p>
        
        {/* Progress dots */}
        <div className="flex justify-center space-x-2 mb-8">
          {onboardingSteps.map((_, index) => (
            <div
              key={index}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index <= step ? 'bg-orange-500 w-6' : 'bg-gray-300'
              }`}
            ></div>
          ))}
        </div>
        
        <button
          onClick={handleNext}
          className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white py-4 rounded-xl font-semibold hover:from-orange-600 hover:to-red-600 transition-all duration-200 transform hover:scale-105 shadow-lg"
        >
          {currentStep.action}
        </button>
        
        <button
          onClick={() => { setShowModal(false); onComplete(); }}
          className="mt-4 text-gray-400 hover:text-gray-600 text-sm"
        >
          Skip for now
        </button>
      </div>
    </div>
  );
};

// Empty Friends Activity Component
export const EmptyFriendsActivity = () => {
  return (
    <div className="bg-white rounded-xl p-8 border border-gray-200 text-center">
      <div className="text-6xl mb-6 animate-bounce">👋</div>
      <h3 className="text-xl font-bold text-gray-800 mb-4">No Friends Activity Yet</h3>
      <p className="text-gray-600 mb-6 max-w-sm mx-auto">
        Connect with friends to see their orders and discover new restaurants together!
      </p>
      
      <div className="space-y-3 mb-6">
        <button className="w-full bg-gradient-to-r from-blue-500 to-indigo-500 text-white py-3 rounded-xl font-medium hover:from-blue-600 hover:to-indigo-600 transition-all duration-200 transform hover:scale-105">
          📱 Invite Friends
        </button>
        <button className="w-full border-2 border-gray-300 text-gray-700 py-3 rounded-xl font-medium hover:border-orange-300 hover:text-orange-600 transition-all duration-200">
          🔍 Find Friends
        </button>
      </div>
      
      <div className="bg-gradient-to-r from-orange-50 to-red-50 rounded-xl p-4">
        <p className="text-sm text-gray-600">
          <span className="font-semibold">🎁 Bonus:</span> Get 100 points when your first friend joins!
        </p>
      </div>
    </div>
  );
};

// Empty Trending Section Component
export const EmptyTrendingSection = ({ cityName = "your area" }) => {
  return (
    <div className="bg-white rounded-xl p-8 border border-gray-200 text-center">
      <div className="text-6xl mb-6">🏗️</div>
      <h3 className="text-xl font-bold text-gray-800 mb-4">Trending Data Loading</h3>
      <p className="text-gray-600 mb-6">
        We're still gathering trending data in {cityName}. Check back soon!
      </p>
      
      <div className="grid grid-cols-2 gap-3 mb-6">
        <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-xl p-4 text-center">
          <div className="text-2xl mb-2">🍕</div>
          <p className="text-sm font-medium text-gray-700">Popular Cuisines</p>
        </div>
        <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-4 text-center">
          <div className="text-2xl mb-2">⭐</div>
          <p className="text-sm font-medium text-gray-700">Top Rated</p>
        </div>
      </div>
      
      <button className="bg-gradient-to-r from-orange-500 to-red-500 text-white py-3 px-6 rounded-xl font-medium hover:from-orange-600 hover:to-red-600 transition-all duration-200">
        Browse All Restaurants
      </button>
    </div>
  );
};

// No Reviews Restaurant Component
export const NoReviewsRestaurant = ({ restaurantName }) => {
  return (
    <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-xl p-6 border border-yellow-200">
      <div className="flex items-center space-x-3 mb-4">
        <div className="text-3xl">✨</div>
        <div>
          <h4 className="font-bold text-gray-800">Be the First Reviewer!</h4>
          <p className="text-sm text-gray-600">{restaurantName} is new to our platform</p>
        </div>
      </div>
      
      <div className="space-y-3">
        <div className="flex justify-between items-center text-sm">
          <span className="text-gray-600">Your review helps others discover great food</span>
          <span className="bg-yellow-500 text-white px-2 py-1 rounded-full text-xs font-bold">+50 pts</span>
        </div>
        
        <button className="w-full bg-gradient-to-r from-yellow-500 to-orange-500 text-white py-2 rounded-lg font-medium hover:from-yellow-600 hover:to-orange-600 transition-all duration-200">
          Order & Review First 🌟
        </button>
      </div>
    </div>
  );
};

// Error State Component
export const ErrorState = ({ 
  title = "Something went wrong", 
  message = "We're having trouble loading this section.", 
  onRetry,
  showRetry = true 
}) => {
  return (
    <div className="bg-red-50 border border-red-200 rounded-xl p-6 text-center">
      <div className="text-4xl mb-4">😔</div>
      <h3 className="text-lg font-bold text-red-800 mb-2">{title}</h3>
      <p className="text-red-700 mb-4">{message}</p>
      
      {showRetry && (
        <button
          onClick={onRetry}
          className="bg-gradient-to-r from-red-500 to-red-600 text-white py-2 px-4 rounded-lg font-medium hover:from-red-600 hover:to-red-700 transition-all duration-200 transform hover:scale-105"
        >
          Try Again
        </button>
      )}
    </div>
  );
};

// Real-time Stats Error Indicator
export const StatsErrorIndicator = ({ stat, lastUpdated }) => {
  return (
    <div className="absolute top-2 right-2">
      <div className="flex items-center space-x-1 bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full text-xs">
        <div className="w-2 h-2 bg-yellow-500 rounded-full animate-pulse"></div>
        <span>Syncing...</span>
      </div>
      
      {lastUpdated && (
        <p className="text-xs text-gray-500 mt-1">
          Last: {new Date(lastUpdated).toLocaleTimeString()}
        </p>
      )}
    </div>
  );
};

export default {
  NewUserOnboarding,
  EmptyFriendsActivity,
  EmptyTrendingSection,
  NoReviewsRestaurant,
  ErrorState,
  StatsErrorIndicator
};