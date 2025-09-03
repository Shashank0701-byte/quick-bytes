import React, { useState, useEffect } from 'react';

// Enhanced Add to Cart Button with micro-interactions
export const AddToCartButton = ({ onAdd, isAdding = false, disabled = false, count = 0 }) => {
  const [showSuccess, setShowSuccess] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

  const handleClick = async () => {
    if (disabled || isAdding) return;
    
    setIsPressed(true);
    setTimeout(() => setIsPressed(false), 150);
    
    await onAdd();
    
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 2000);
  };

  return (
    <button
      onClick={handleClick}
      disabled={disabled || isAdding}
      className={`relative overflow-hidden bg-gradient-to-r from-orange-500 to-red-500 text-white px-6 py-3 rounded-xl font-medium transition-all duration-300 transform ${
        isPressed ? 'scale-95' : 'hover:scale-105'
      } ${disabled ? 'opacity-50 cursor-not-allowed' : 'hover:shadow-lg active:scale-95'}`}
    >
      {/* Ripple effect */}
      <div className={`absolute inset-0 bg-white/20 transform transition-transform duration-500 ${
        isPressed ? 'scale-100 opacity-100' : 'scale-0 opacity-0'
      } rounded-full`}></div>
      
      {/* Success animation */}
      {showSuccess && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="bg-green-500 rounded-full p-2 animate-bounce">
            <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
          </div>
        </div>
      )}
      
      <span className={`transition-opacity duration-300 ${showSuccess ? 'opacity-0' : 'opacity-100'}`}>
        {isAdding ? (
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            <span>Adding...</span>
          </div>
        ) : (
          <>Add to Cart {count > 0 && `(${count})`}</>
        )}
      </span>
    </button>
  );
};

// Enhanced Like Button with heart animation
export const LikeButton = ({ isLiked, onToggle, count = 0 }) => {
  const [isAnimating, setIsAnimating] = useState(false);

  const handleClick = () => {
    setIsAnimating(true);
    setTimeout(() => setIsAnimating(false), 600);
    onToggle();
  };

  return (
    <button
      onClick={handleClick}
      className="flex items-center space-x-1 group transition-all duration-200"
    >
      <div className={`relative transform transition-all duration-300 ${
        isAnimating ? 'scale-125' : 'group-hover:scale-110'
      }`}>
        {/* Heart with fill animation */}
        <svg 
          className={`w-5 h-5 transition-all duration-300 ${
            isLiked ? 'text-red-500 fill-current' : 'text-gray-400 group-hover:text-red-400'
          }`} 
          viewBox="0 0 24 24"
        >
          <path d="M12,21.35L10.55,20.03C5.4,15.36 2,12.27 2,8.5 2,5.41 4.42,3 7.5,3C9.24,3 10.91,3.81 12,5.08C13.09,3.81 14.76,3 16.5,3C19.58,3 22,5.41 22,8.5C22,12.27 18.6,15.36 13.45,20.03L12,21.35Z"/>
        </svg>
        
        {/* Burst animation */}
        {isAnimating && isLiked && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-8 h-8 border-2 border-red-300 rounded-full animate-ping"></div>
          </div>
        )}
      </div>
      
      <span className={`text-sm font-medium transition-colors duration-200 ${
        isLiked ? 'text-red-500' : 'text-gray-500 group-hover:text-red-400'
      }`}>
        {count}
      </span>
    </button>
  );
};

// Order completion celebration
export const OrderSuccessAnimation = ({ isVisible, onComplete }) => {
  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(onComplete, 3000);
      return () => clearTimeout(timer);
    }
  }, [isVisible, onComplete]);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-3xl p-8 max-w-sm mx-4 text-center shadow-2xl animate-bounce-in">
        {/* Confetti animation */}
        <div className="relative mb-6">
          <div className="text-6xl animate-bounce">🎉</div>
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className={`absolute w-2 h-2 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full animate-confetti-${i % 4}`}
              style={{
                left: `${20 + (i * 10)}%`,
                animationDelay: `${i * 100}ms`
              }}
            ></div>
          ))}
        </div>
        
        <h3 className="text-2xl font-bold text-gray-800 mb-2">Order Placed! 🚀</h3>
        <p className="text-gray-600 mb-4">Your delicious meal is on its way!</p>
        
        <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-4">
          <div className="flex items-center justify-center space-x-2 text-green-700">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-sm font-medium">Estimated delivery: 25-30 min</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default { AddToCartButton, LikeButton, OrderSuccessAnimation };