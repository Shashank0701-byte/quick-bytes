import React, { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';

const SocialProof = ({ restaurantId, className = '' }) => {
  const { user } = useAuth();
  const [socialData, setSocialData] = useState({
    friendActivity: [],
    recentReviews: [],
    popularDishes: [],
    userPhotos: []
  });

  useEffect(() => {
    // Mock social proof data - in real app, this would come from API
    const mockSocialData = {
      friendActivity: [
        {
          id: 1,
          friendName: 'Sarah Chen',
          friendAvatar: '👩‍💼',
          action: 'ordered',
          item: 'Margherita Pizza',
          timeAgo: '2 hours ago',
          rating: 5
        },
        {
          id: 2,
          friendName: 'Mike Johnson',
          friendAvatar: '👨‍💻',
          action: 'reviewed',
          item: 'Chicken Burger',
          timeAgo: '1 day ago',
          rating: 4
        },
        {
          id: 3,
          friendName: 'Lisa Park',
          friendAvatar: '👩‍🎨',
          action: 'recommended',
          item: 'Pasta Carbonara',
          timeAgo: '3 days ago',
          rating: 5
        }
      ],
      recentReviews: [
        {
          id: 1,
          userName: 'Alex Rivera',
          userAvatar: '👨‍🍳',
          rating: 5,
          comment: 'Amazing food and super fast delivery! The pizza was still hot and delicious.',
          timeAgo: '1 hour ago',
          helpful: 12,
          verified: true
        },
        {
          id: 2,
          userName: 'Emma Thompson',
          userAvatar: '👩‍🏫',
          rating: 4,
          comment: 'Great variety and quality. The desserts are to die for!',
          timeAgo: '5 hours ago',
          helpful: 8,
          verified: true
        }
      ],
      popularDishes: [
        {
          id: 1,
          name: 'Margherita Pizza',
          orders: 127,
          trend: '+15%',
          userPhotos: ['🍕', '📸', '👍']
        },
        {
          id: 2,
          name: 'Chicken Burger',
          orders: 89,
          trend: '+8%',
          userPhotos: ['🍔', '📸', '❤️']
        }
      ],
      userPhotos: [
        { id: 1, photo: '🍕', user: 'John', likes: 24 },
        { id: 2, photo: '🍔', user: 'Anna', likes: 18 },
        { id: 3, photo: '🍰', user: 'Mark', likes: 31 },
        { id: 4, photo: '🥗', user: 'Sophie', likes: 15 }
      ]
    };

    setSocialData(mockSocialData);
  }, [restaurantId]);

  return (
    <div className={`space-y-4 ${className}`}>
      {/* Friend Activity Feed */}
      {socialData.friendActivity.length > 0 && (
        <div className="bg-blue-50 rounded-xl p-4 border border-blue-100">
          <h4 className="font-semibold text-blue-800 mb-3 flex items-center">
            <span className="mr-2">👥</span>
            Your Friends' Activity
          </h4>
          <div className="space-y-3">
            {socialData.friendActivity.slice(0, 2).map((activity) => (
              <div key={activity.id} className="flex items-center space-x-3 text-sm">
                <span className="text-lg">{activity.friendAvatar}</span>
                <div className="flex-1">
                  <span className="font-medium text-blue-700">{activity.friendName}</span>
                  <span className="text-blue-600 mx-1">{activity.action}</span>
                  <span className="font-medium">{activity.item}</span>
                  <div className="flex items-center mt-1">
                    <div className="flex text-yellow-400">
                      {[...Array(5)].map((_, i) => (
                        <span key={i} className={i < activity.rating ? 'text-yellow-400' : 'text-gray-300'}>
                          ⭐
                        </span>
                      ))}
                    </div>
                    <span className="text-blue-500 text-xs ml-2">{activity.timeAgo}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Recent Reviews Highlight */}
      {socialData.recentReviews.length > 0 && (
        <div className="bg-green-50 rounded-xl p-4 border border-green-100">
          <h4 className="font-semibold text-green-800 mb-3 flex items-center">
            <span className="mr-2">💬</span>
            Recent Reviews
          </h4>
          <div className="space-y-3">
            {socialData.recentReviews.slice(0, 1).map((review) => (
              <div key={review.id} className="bg-white rounded-lg p-3 shadow-sm">
                <div className="flex items-start space-x-3">
                  <span className="text-lg">{review.userAvatar}</span>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <span className="font-medium text-green-700">{review.userName}</span>
                      {review.verified && (
                        <span className="text-green-500 text-xs bg-green-100 px-2 py-1 rounded-full">
                          ✓ Verified
                        </span>
                      )}
                    </div>
                    <div className="flex items-center mb-2">
                      <div className="flex text-yellow-400 mr-2">
                        {[...Array(5)].map((_, i) => (
                          <span key={i} className={i < review.rating ? 'text-yellow-400' : 'text-gray-300'}>
                            ⭐
                          </span>
                        ))}
                      </div>
                      <span className="text-green-600 text-xs">{review.timeAgo}</span>
                    </div>
                    <p className="text-gray-700 text-sm leading-relaxed">{review.comment}</p>
                    <div className="flex items-center mt-2 text-xs text-green-600">
                      <span className="mr-1">👍</span>
                      <span>{review.helpful} found helpful</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* User Photos Grid */}
      {socialData.userPhotos.length > 0 && (
        <div className="bg-purple-50 rounded-xl p-4 border border-purple-100">
          <h4 className="font-semibold text-purple-800 mb-3 flex items-center">
            <span className="mr-2">📸</span>
            Customer Photos
          </h4>
          <div className="grid grid-cols-4 gap-2">
            {socialData.userPhotos.slice(0, 4).map((photo) => (
              <div key={photo.id} className="relative group">
                <div className="aspect-square bg-white rounded-lg flex items-center justify-center text-2xl cursor-pointer transform transition-transform group-hover:scale-110 shadow-sm">
                  {photo.photo}
                </div>
                <div className="absolute -bottom-1 -right-1 bg-purple-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {photo.likes}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Popular Dishes */}
      {socialData.popularDishes.length > 0 && (
        <div className="bg-orange-50 rounded-xl p-4 border border-orange-100">
          <h4 className="font-semibold text-orange-800 mb-3 flex items-center">
            <span className="mr-2">🔥</span>
            Trending Dishes
          </h4>
          <div className="space-y-2">
            {socialData.popularDishes.slice(0, 2).map((dish) => (
              <div key={dish.id} className="flex items-center justify-between bg-white rounded-lg p-3 shadow-sm">
                <div className="flex-1">
                  <span className="font-medium text-orange-700">{dish.name}</span>
                  <div className="flex items-center space-x-2 mt-1">
                    <span className="text-orange-600 text-sm">{dish.orders} orders today</span>
                    <span className="text-green-600 text-sm font-medium">{dish.trend}</span>
                  </div>
                </div>
                <div className="flex space-x-1">
                  {dish.userPhotos.map((photo, index) => (
                    <span key={index} className="text-sm">{photo}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default SocialProof;