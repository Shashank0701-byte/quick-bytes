import React, { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useNotification } from '@/context/NotificationContext';

const SocialActivityFeed = ({ className = '' }) => {
  const { user } = useAuth();
  const { showInfo } = useNotification();
  const [activities, setActivities] = useState([]);
  const [filter, setFilter] = useState('all'); // all, orders, reviews, recommendations

  useEffect(() => {
    // Mock social activity data
    const mockActivities = [
      {
        id: 1,
        type: 'order',
        user: {
          name: 'Sarah Chen',
          avatar: '👩‍💼',
          level: 'Gold'
        },
        restaurant: 'Pizza Palace',
        action: 'ordered',
        items: ['Margherita Pizza', 'Caesar Salad'],
        timestamp: '2 minutes ago',
        likes: 3,
        comments: [],
        location: 'nearby'
      },
      {
        id: 2,
        type: 'review',
        user: {
          name: 'Mike Johnson',
          avatar: '👨‍💻',
          level: 'Silver'
        },
        restaurant: 'Burger Heaven',
        action: 'reviewed',
        rating: 5,
        review: 'Absolutely amazing burgers! The truffle fries were incredible. Highly recommend! 🍔✨',
        photos: ['🍔', '🍟'],
        timestamp: '15 minutes ago',
        likes: 12,
        comments: [
          { user: 'Lisa', comment: 'Looks delicious!' },
          { user: 'John', comment: 'Adding to my list!' }
        ]
      },
      {
        id: 3,
        type: 'recommendation',
        user: {
          name: 'Lisa Park',
          avatar: '👩‍🎨',
          level: 'Platinum'
        },
        restaurant: 'Sushi Master',
        action: 'recommended',
        recommendation: 'Perfect for date nights! The atmosphere is romantic and the sushi is fresh.',
        tags: ['romantic', 'fresh', 'quality'],
        timestamp: '1 hour ago',
        likes: 8,
        comments: []
      },
      {
        id: 4,
        type: 'achievement',
        user: {
          name: 'Alex Rivera',
          avatar: '👨‍🍳',
          level: 'Bronze'
        },
        action: 'achieved',
        achievement: '10-day order streak',
        badge: '🔥',
        timestamp: '2 hours ago',
        likes: 15,
        comments: []
      },
      {
        id: 5,
        type: 'order',
        user: {
          name: 'Emma Thompson',
          avatar: '👩‍🏫',
          level: 'Silver'
        },
        restaurant: 'Healthy Bites',
        action: 'ordered',
        items: ['Greek Salad', 'Quinoa Bowl', 'Green Smoothie'],
        timestamp: '3 hours ago',
        likes: 5,
        comments: [],
        location: 'nearby'
      }
    ];

    setActivities(mockActivities);
  }, []);

  const filteredActivities = activities.filter(activity => {
    if (filter === 'all') return true;
    if (filter === 'orders') return activity.type === 'order';
    if (filter === 'reviews') return activity.type === 'review';
    if (filter === 'recommendations') return activity.type === 'recommendation';
    return true;
  });

  const handleLike = (activityId) => {
    setActivities(prev => prev.map(activity => 
      activity.id === activityId 
        ? { ...activity, likes: activity.likes + 1 }
        : activity
    ));
    showInfo('Liked! 👍');
  };

  const handleComment = (activityId) => {
    showInfo('Comment feature coming soon! 💬');
  };

  const getLevelBadgeColor = (level) => {
    switch (level) {
      case 'Bronze': return 'bg-amber-100 text-amber-800';
      case 'Silver': return 'bg-gray-100 text-gray-800';
      case 'Gold': return 'bg-yellow-100 text-yellow-800';
      case 'Platinum': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const renderActivity = (activity) => {
    switch (activity.type) {
      case 'order':
        return (
          <div key={activity.id} className="bg-white rounded-xl p-4 border border-gray-200 hover:shadow-md transition-shadow">
            <div className="flex items-start space-x-3">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-lg">
                  {activity.user.avatar}
                </div>
              </div>
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-2">
                  <span className="font-semibold text-gray-800">{activity.user.name}</span>
                  <span className={`text-xs px-2 py-1 rounded-full ${getLevelBadgeColor(activity.user.level)}`}>
                    {activity.user.level}
                  </span>
                  {activity.location === 'nearby' && (
                    <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">📍 Nearby</span>
                  )}
                </div>
                <p className="text-gray-700 mb-2">
                  {activity.action} from <span className="font-medium">{activity.restaurant}</span>
                </p>
                <div className="flex flex-wrap gap-2 mb-3">
                  {activity.items.map((item, index) => (
                    <span key={index} className="text-sm bg-blue-50 text-blue-700 px-2 py-1 rounded-full">
                      {item}
                    </span>
                  ))}
                </div>
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <span>{activity.timestamp}</span>
                  <div className="flex space-x-4">
                    <button 
                      onClick={() => handleLike(activity.id)}
                      className="flex items-center space-x-1 hover:text-red-500 transition-colors"
                    >
                      <span>❤️</span>
                      <span>{activity.likes}</span>
                    </button>
                    <button 
                      onClick={() => handleComment(activity.id)}
                      className="flex items-center space-x-1 hover:text-blue-500 transition-colors"
                    >
                      <span>💬</span>
                      <span>{activity.comments.length}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'review':
        return (
          <div key={activity.id} className="bg-white rounded-xl p-4 border border-gray-200 hover:shadow-md transition-shadow">
            <div className="flex items-start space-x-3">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-lg">
                  {activity.user.avatar}
                </div>
              </div>
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-2">
                  <span className="font-semibold text-gray-800">{activity.user.name}</span>
                  <span className={`text-xs px-2 py-1 rounded-full ${getLevelBadgeColor(activity.user.level)}`}>
                    {activity.user.level}
                  </span>
                </div>
                <p className="text-gray-700 mb-2">
                  {activity.action} <span className="font-medium">{activity.restaurant}</span>
                </p>
                <div className="flex items-center mb-2">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className={i < activity.rating ? 'text-yellow-400' : 'text-gray-300'}>
                      ⭐
                    </span>
                  ))}
                </div>
                <p className="text-gray-800 mb-3 leading-relaxed">{activity.review}</p>
                {activity.photos && (
                  <div className="flex space-x-2 mb-3">
                    {activity.photos.map((photo, index) => (
                      <div key={index} className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center text-lg">
                        {photo}
                      </div>
                    ))}
                  </div>
                )}
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <span>{activity.timestamp}</span>
                  <div className="flex space-x-4">
                    <button 
                      onClick={() => handleLike(activity.id)}
                      className="flex items-center space-x-1 hover:text-red-500 transition-colors"
                    >
                      <span>❤️</span>
                      <span>{activity.likes}</span>
                    </button>
                    <button 
                      onClick={() => handleComment(activity.id)}
                      className="flex items-center space-x-1 hover:text-blue-500 transition-colors"
                    >
                      <span>💬</span>
                      <span>{activity.comments.length}</span>
                    </button>
                  </div>
                </div>
                {activity.comments.length > 0 && (
                  <div className="mt-3 space-y-2">
                    {activity.comments.map((comment, index) => (
                      <div key={index} className="bg-gray-50 rounded-lg p-2 text-sm">
                        <span className="font-medium">{comment.user}:</span> {comment.comment}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        );

      case 'recommendation':
        return (
          <div key={activity.id} className="bg-white rounded-xl p-4 border border-gray-200 hover:shadow-md transition-shadow">
            <div className="flex items-start space-x-3">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center text-lg">
                  {activity.user.avatar}
                </div>
              </div>
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-2">
                  <span className="font-semibold text-gray-800">{activity.user.name}</span>
                  <span className={`text-xs px-2 py-1 rounded-full ${getLevelBadgeColor(activity.user.level)}`}>
                    {activity.user.level}
                  </span>
                  <span className="text-xs bg-purple-100 text-purple-800 px-2 py-1 rounded-full">✨ Recommendation</span>
                </div>
                <p className="text-gray-700 mb-2">
                  {activity.action} <span className="font-medium">{activity.restaurant}</span>
                </p>
                <p className="text-gray-800 mb-3 leading-relaxed">{activity.recommendation}</p>
                <div className="flex flex-wrap gap-2 mb-3">
                  {activity.tags.map((tag, index) => (
                    <span key={index} className="text-sm bg-purple-50 text-purple-700 px-2 py-1 rounded-full">
                      #{tag}
                    </span>
                  ))}
                </div>
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <span>{activity.timestamp}</span>
                  <div className="flex space-x-4">
                    <button 
                      onClick={() => handleLike(activity.id)}
                      className="flex items-center space-x-1 hover:text-red-500 transition-colors"
                    >
                      <span>❤️</span>
                      <span>{activity.likes}</span>
                    </button>
                    <button 
                      onClick={() => handleComment(activity.id)}
                      className="flex items-center space-x-1 hover:text-blue-500 transition-colors"
                    >
                      <span>💬</span>
                      <span>{activity.comments.length}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'achievement':
        return (
          <div key={activity.id} className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl p-4 border border-yellow-200">
            <div className="flex items-start space-x-3">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 rounded-full bg-yellow-100 flex items-center justify-center text-lg">
                  {activity.user.avatar}
                </div>
              </div>
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-2">
                  <span className="font-semibold text-gray-800">{activity.user.name}</span>
                  <span className={`text-xs px-2 py-1 rounded-full ${getLevelBadgeColor(activity.user.level)}`}>
                    {activity.user.level}
                  </span>
                </div>
                <p className="text-gray-700 mb-2">
                  {activity.action} <span className="font-medium">{activity.achievement}</span>
                  <span className="ml-2 text-2xl">{activity.badge}</span>
                </p>
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <span>{activity.timestamp}</span>
                  <div className="flex space-x-4">
                    <button 
                      onClick={() => handleLike(activity.id)}
                      className="flex items-center space-x-1 hover:text-red-500 transition-colors"
                    >
                      <span>❤️</span>
                      <span>{activity.likes}</span>
                    </button>
                    <button 
                      onClick={() => handleComment(activity.id)}
                      className="flex items-center space-x-1 hover:text-blue-500 transition-colors"
                    >
                      <span>💬</span>
                      <span>{activity.comments.length}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className={`${className}`}>
      {/* Filter Tabs */}
      <div className="bg-white rounded-xl p-4 border border-gray-200 mb-6">
        <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
          <span className="mr-2">👥</span>
          Friends Activity
        </h3>
        <div className="flex space-x-2 overflow-x-auto">
          {[
            { key: 'all', label: 'All Activity', emoji: '📱' },
            { key: 'orders', label: 'Orders', emoji: '🛍️' },
            { key: 'reviews', label: 'Reviews', emoji: '⭐' },
            { key: 'recommendations', label: 'Recommendations', emoji: '✨' }
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setFilter(tab.key)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap ${
                filter === tab.key
                  ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white'
                  : 'bg-gray-100 text-gray-800 hover:bg-gray-200 hover:text-gray-900'
              }`}
              style={filter !== tab.key ? { backgroundColor: '#f3f4f6', color: '#1f2937' } : {}}
            >
              <span>{tab.emoji}</span>
              <span>{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Activity Feed */}
      <div className="space-y-4">
        {filteredActivities.length > 0 ? (
          filteredActivities.map(renderActivity)
        ) : (
          <div className="bg-white rounded-xl p-8 border border-gray-200 text-center">
            <div className="text-4xl mb-4">😴</div>
            <h4 className="font-semibold text-gray-800 mb-2">No activity yet</h4>
            <p className="text-gray-600">Your friends haven't been active recently. Check back later!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SocialActivityFeed;