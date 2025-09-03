import React, { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useNotification } from '@/context/NotificationContext';

const LoyaltyProgram = ({ className = '' }) => {
  const { user } = useAuth();
  const { showSuccess, showInfo } = useNotification();
  const [loyaltyData, setLoyaltyData] = useState({
    points: 0,
    orderStreak: 0,
    level: 'Bronze',
    nextLevel: 'Silver',
    pointsToNextLevel: 100,
    recentEarnings: [],
    availableRewards: []
  });

  useEffect(() => {
    if (!user) return;

    // Mock loyalty data - in real app, this would come from API
    const mockLoyaltyData = {
      points: 250,
      orderStreak: 5,
      level: 'Silver',
      nextLevel: 'Gold',
      pointsToNextLevel: 250,
      totalPointsForNextLevel: 500,
      recentEarnings: [
        {
          id: 1,
          action: 'Order completed',
          points: 25,
          date: '2024-01-15',
          icon: '🛍️'
        },
        {
          id: 2,
          action: '5-day streak bonus',
          points: 50,
          date: '2024-01-15',
          icon: '🔥'
        },
        {
          id: 3,
          action: 'Review written',
          points: 10,
          date: '2024-01-14',
          icon: '⭐'
        }
      ],
      availableRewards: [
        {
          id: 1,
          name: 'Free Delivery',
          cost: 50,
          description: 'Free delivery on your next order',
          icon: '🚚',
          available: true
        },
        {
          id: 2,
          name: '20% Off',
          cost: 100,
          description: '20% discount on orders over $25',
          icon: '💸',
          available: true
        },
        {
          id: 3,
          name: 'Free Dessert',
          cost: 150,
          description: 'Free dessert with any main course',
          icon: '🍰',
          available: true
        },
        {
          id: 4,
          name: 'VIP Support',
          cost: 300,
          description: 'Priority customer support',
          icon: '👑',
          available: false
        }
      ]
    };

    setLoyaltyData(mockLoyaltyData);
  }, [user]);

  const getLevelColor = (level) => {
    switch (level) {
      case 'Bronze': return 'from-amber-600 to-amber-800';
      case 'Silver': return 'from-gray-400 to-gray-600';
      case 'Gold': return 'from-yellow-400 to-yellow-600';
      case 'Platinum': return 'from-purple-400 to-purple-600';
      default: return 'from-gray-400 to-gray-600';
    }
  };

  const getStreakEmoji = (streak) => {
    if (streak >= 10) return '🔥🔥🔥';
    if (streak >= 5) return '🔥🔥';
    if (streak >= 3) return '🔥';
    return '📅';
  };

  const claimReward = (reward) => {
    if (loyaltyData.points >= reward.cost) {
      setLoyaltyData(prev => ({
        ...prev,
        points: prev.points - reward.cost
      }));
      showSuccess(`${reward.name} claimed! Check your account for details.`);
    } else {
      showInfo(`You need ${reward.cost - loyaltyData.points} more points to claim this reward.`);
    }
  };

  const progressPercentage = ((loyaltyData.totalPointsForNextLevel - loyaltyData.pointsToNextLevel) / loyaltyData.totalPointsForNextLevel) * 100;

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Level & Points Overview */}
      <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-6 border border-indigo-100">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className={`w-12 h-12 bg-gradient-to-r ${getLevelColor(loyaltyData.level)} rounded-full flex items-center justify-center text-white font-bold text-sm`}>
              {loyaltyData.level.charAt(0)}
            </div>
            <div>
              <h3 className="text-xl font-bold text-indigo-800">{loyaltyData.level} Member</h3>
              <p className="text-indigo-600 text-sm">Next: {loyaltyData.nextLevel}</p>
            </div>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-indigo-800">{loyaltyData.points}</div>
            <div className="text-indigo-600 text-sm">points</div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm text-indigo-600">
            <span>Progress to {loyaltyData.nextLevel}</span>
            <span>{loyaltyData.pointsToNextLevel} points to go</span>
          </div>
          <div className="w-full bg-indigo-200 rounded-full h-3">
            <div 
              className="bg-gradient-to-r from-indigo-500 to-purple-500 h-3 rounded-full transition-all duration-500 ease-out"
              style={{ width: `${progressPercentage}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Order Streak */}
      <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-xl p-4 border border-orange-100">
        <div className="flex items-center space-x-3">
          <div className="text-3xl">{getStreakEmoji(loyaltyData.orderStreak)}</div>
          <div>
            <h4 className="font-bold text-orange-800">Order Streak</h4>
            <p className="text-orange-600">
              {loyaltyData.orderStreak} consecutive orders
              {loyaltyData.orderStreak >= 3 && (
                <span className="ml-2 text-xs bg-orange-200 text-orange-800 px-2 py-1 rounded-full">
                  +{Math.floor(loyaltyData.orderStreak / 3) * 10} bonus points!
                </span>
              )}
            </p>
          </div>
        </div>
      </div>

      {/* Available Rewards */}
      <div className="bg-white rounded-xl p-4 border border-gray-200">
        <h4 className="font-bold text-gray-800 mb-4 flex items-center">
          <span className="mr-2">🎁</span>
          Available Rewards
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {loyaltyData.availableRewards.map((reward) => (
            <div 
              key={reward.id} 
              className={`border rounded-lg p-3 transition-all duration-200 ${
                reward.available && loyaltyData.points >= reward.cost
                  ? 'border-green-300 bg-green-50 hover:shadow-md cursor-pointer'
                  : reward.available
                  ? 'border-gray-300 bg-gray-50'
                  : 'border-gray-200 bg-gray-100 opacity-60'
              }`}
              onClick={() => reward.available && loyaltyData.points >= reward.cost && claimReward(reward)}
            >
              <div className="flex items-start space-x-3">
                <div className="text-2xl">{reward.icon}</div>
                <div className="flex-1">
                  <h5 className="font-semibold text-gray-800">{reward.name}</h5>
                  <p className="text-sm text-gray-600 mb-2">{reward.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-indigo-600">{reward.cost} points</span>
                    {reward.available ? (
                      loyaltyData.points >= reward.cost ? (
                        <button className="text-xs bg-green-500 text-white px-3 py-1 rounded-full hover:bg-green-600 transition-colors">
                          Claim
                        </button>
                      ) : (
                        <span className="text-xs text-gray-500">
                          Need {reward.cost - loyaltyData.points} more
                        </span>
                      )
                    ) : (
                      <span className="text-xs text-gray-400">Coming Soon</span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Earnings */}
      <div className="bg-white rounded-xl p-4 border border-gray-200">
        <h4 className="font-bold text-gray-800 mb-4 flex items-center">
          <span className="mr-2">📈</span>
          Recent Earnings
        </h4>
        <div className="space-y-3">
          {loyaltyData.recentEarnings.map((earning) => (
            <div key={earning.id} className="flex items-center space-x-3 py-2">
              <div className="text-lg">{earning.icon}</div>
              <div className="flex-1">
                <span className="text-gray-800">{earning.action}</span>
                <div className="text-sm text-gray-500">{earning.date}</div>
              </div>
              <div className="text-green-600 font-semibold">+{earning.points}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LoyaltyProgram;