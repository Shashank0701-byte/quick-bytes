import React, { useState, useEffect } from 'react';

const QuickStats = () => {
  const [stats, setStats] = useState({
    totalOrders: 0,
    deliveredToday: 0,
    averageRating: 0,
    activeUsers: 0
  });

  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Animate numbers on mount
    const timer = setTimeout(() => setIsVisible(true), 500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (isVisible) {
      // Simulate real-time stats with animation
      const finalStats = {
        totalOrders: 12847,
        deliveredToday: 234,
        averageRating: 4.8,
        activeUsers: 156
      };

      const animateValue = (key, start, end, duration) => {
        const range = end - start;
        const increment = range / (duration / 16);
        let current = start;
        
        const timer = setInterval(() => {
          current += increment;
          if (current >= end) {
            current = end;
            clearInterval(timer);
          }
          
          setStats(prev => ({
            ...prev,
            [key]: key === 'averageRating' ? parseFloat(current.toFixed(1)) : Math.floor(current)
          }));
        }, 16);
      };

      // Animate each stat with different durations
      animateValue('totalOrders', 0, finalStats.totalOrders, 2000);
      animateValue('deliveredToday', 0, finalStats.deliveredToday, 1500);
      animateValue('averageRating', 0, finalStats.averageRating, 1800);
      animateValue('activeUsers', 0, finalStats.activeUsers, 1200);
    }
  }, [isVisible]);

  const statItems = [
    {
      label: 'Total Orders',
      value: stats.totalOrders.toLocaleString(),
      icon: '📊',
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'from-blue-50 to-cyan-50'
    },
    {
      label: 'Delivered Today',
      value: stats.deliveredToday,
      icon: '🚚',
      color: 'from-green-500 to-emerald-500',
      bgColor: 'from-green-50 to-emerald-50'
    },
    {
      label: 'Average Rating',
      value: `${stats.averageRating}⭐`,
      icon: '🌟',
      color: 'from-yellow-500 to-orange-500',
      bgColor: 'from-yellow-50 to-orange-50'
    },
    {
      label: 'Active Users',
      value: stats.activeUsers,
      icon: '👥',
      color: 'from-purple-500 to-pink-500',
      bgColor: 'from-purple-50 to-pink-50'
    }
  ];

  return (
    <div className="mb-12">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Live Statistics 📈</h2>
        <p className="text-gray-600">Real-time data from our platform</p>
      </div>
      
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {statItems.map((item, index) => (
          <div
            key={item.label}
            className={`relative overflow-hidden bg-gradient-to-br ${item.bgColor} rounded-2xl p-6 transform transition-all duration-300 hover:scale-105 hover:shadow-xl group cursor-pointer`}
            style={{
              animationDelay: `${index * 200}ms`
            }}
          >
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent"></div>
              <svg className="absolute bottom-0 right-0 w-24 h-24 transform translate-x-8 translate-y-8 opacity-20" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="40" fill="currentColor" />
              </svg>
            </div>
            
            {/* Content */}
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-4">
                <span className="text-3xl animate-bounce" style={{ animationDelay: `${index * 300}ms` }}>
                  {item.icon}
                </span>
                <div className={`px-2 py-1 bg-gradient-to-r ${item.color} rounded-full`}>
                  <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                </div>
              </div>
              
              <div className="space-y-2">
                <div className={`text-2xl md:text-3xl font-bold bg-gradient-to-r ${item.color} bg-clip-text text-transparent`}>
                  {item.value}
                </div>
                <div className="text-sm font-medium text-gray-600 group-hover:text-gray-800 transition-colors">
                  {item.label}
                </div>
              </div>
            </div>
            
            {/* Hover Effect */}
            <div className={`absolute inset-0 bg-gradient-to-r ${item.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}></div>
          </div>
        ))}
      </div>
      
      {/* Real-time indicator */}
      <div className="flex items-center justify-center mt-6 space-x-2">
        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
        <span className="text-sm text-gray-600 font-medium">Live data updates every 30 seconds</span>
      </div>
    </div>
  );
};

export default QuickStats;