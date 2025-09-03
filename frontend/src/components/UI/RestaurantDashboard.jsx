import React, { useState, useEffect } from 'react';
import { useNotification } from '@/context/NotificationContext';

const RestaurantDashboard = ({ restaurantId }) => {
  const { showSuccess, showInfo } = useNotification();
  const [activeTab, setActiveTab] = useState('specials');
  const [restaurant, setRestaurant] = useState({
    name: "Mario's Pizza Palace",
    id: restaurantId || 1,
    verified: true,
    rating: 4.8,
    orders: 1247
  });

  const [dailySpecials, setDailySpecials] = useState([]);
  const [flashPromotions, setFlashPromotions] = useState([]);
  const [insights, setInsights] = useState({});

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = () => {
    // Mock daily specials
    setDailySpecials([
      {
        id: 1,
        name: "Truffle Tuesday Special",
        description: "Wood-fired pizza with truffle oil and wild mushrooms",
        originalPrice: 24.99,
        specialPrice: 19.99,
        discount: 20,
        active: true,
        orders: 23,
        views: 156,
        validUntil: "2024-01-16T23:59:59",
        image: "🍕"
      },
      {
        id: 2,
        name: "Family Feast Bundle",
        description: "2 Large pizzas + garlic bread + 2L soda",
        originalPrice: 45.99,
        specialPrice: 35.99,
        discount: 22,
        active: false,
        orders: 12,
        views: 89,
        validUntil: "2024-01-17T23:59:59",
        image: "👨‍👩‍👧‍👦"
      }
    ]);

    // Mock flash promotions
    setFlashPromotions([
      {
        id: 1,
        type: "happy_hour",
        title: "Happy Hour: 20% Off All Appetizers",
        description: "Limited time offer during slow hours",
        discount: 20,
        category: "appetizers",
        timeSlot: "14:00-17:00",
        active: true,
        orders: 8,
        revenue: 127.50,
        targetReached: 62
      }
    ]);

    // Mock insights
    setInsights({
      todayOrders: 34,
      weeklyGrowth: 12.5,
      popularItems: ["Margherita Pizza", "Caesar Salad", "Tiramisu"],
      peakHours: ["12:00-14:00", "18:00-21:00"],
      averageOrderValue: 28.50,
      customerSatisfaction: 4.7
    });
  };

  const createDailySpecial = () => {
    const newSpecial = {
      id: Date.now(),
      name: "New Daily Special",
      description: "Description of your special dish",
      originalPrice: 0,
      specialPrice: 0,
      discount: 0,
      active: false,
      orders: 0,
      views: 0,
      validUntil: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
      image: "🍽️"
    };
    setDailySpecials([...dailySpecials, newSpecial]);
    showSuccess("New daily special created! ✨");
  };

  const toggleSpecialStatus = (specialId) => {
    setDailySpecials(prev => prev.map(special => 
      special.id === specialId 
        ? { ...special, active: !special.active }
        : special
    ));
    showInfo("Special status updated!");
  };

  const createFlashPromotion = () => {
    const newPromotion = {
      id: Date.now(),
      type: "flash_sale",
      title: "Flash Sale",
      description: "Quick boost for slow periods",
      discount: 15,
      category: "all",
      timeSlot: "Now - 2 hours",
      active: true,
      orders: 0,
      revenue: 0,
      targetReached: 0
    };
    setFlashPromotions([...flashPromotions, newPromotion]);
    showSuccess("Flash promotion activated! ⚡");
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-500 to-teal-600 rounded-2xl p-6 text-white mb-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="text-4xl">🏪</div>
            <div>
              <h1 className="text-2xl font-bold flex items-center">
                {restaurant.name}
                {restaurant.verified && (
                  <span className="ml-2 text-lg">✅</span>
                )}
              </h1>
              <p className="text-emerald-100">Restaurant Dashboard</p>
            </div>
          </div>
          
          <div className="text-right">
            <div className="text-3xl font-bold">{restaurant.rating} ⭐</div>
            <div className="text-emerald-100">{restaurant.orders} total orders</div>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
          <div className="flex items-center space-x-3">
            <div className="text-3xl">📈</div>
            <div>
              <div className="text-2xl font-bold text-gray-800">{insights.todayOrders}</div>
              <div className="text-sm text-gray-600">Orders Today</div>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
          <div className="flex items-center space-x-3">
            <div className="text-3xl">💰</div>
            <div>
              <div className="text-2xl font-bold text-green-600">${insights.averageOrderValue}</div>
              <div className="text-sm text-gray-600">Avg Order Value</div>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
          <div className="flex items-center space-x-3">
            <div className="text-3xl">⬆️</div>
            <div>
              <div className="text-2xl font-bold text-blue-600">+{insights.weeklyGrowth}%</div>
              <div className="text-sm text-gray-600">Weekly Growth</div>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
          <div className="flex items-center space-x-3">
            <div className="text-3xl">😊</div>
            <div>
              <div className="text-2xl font-bold text-purple-600">{insights.customerSatisfaction}</div>
              <div className="text-sm text-gray-600">Satisfaction</div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex space-x-1 bg-gray-100 rounded-xl p-1 mb-6">
        {[
          { key: 'specials', label: 'Daily Specials', icon: '⭐' },
          { key: 'promotions', label: 'Flash Promotions', icon: '⚡' },
          { key: 'insights', label: 'Insights', icon: '📊' }
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`flex-1 py-3 px-4 rounded-lg font-medium transition-all duration-200 ${
              activeTab === tab.key
                ? 'bg-white text-emerald-600 shadow-md'
                : 'text-gray-600 hover:text-emerald-600'
            }`}
          >
            <span className="mr-2">{tab.icon}</span>
            {tab.label}
          </button>
        ))}
      </div>

      {/* Daily Specials Tab */}
      {activeTab === 'specials' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-bold text-gray-800">Daily Specials Management</h2>
            <button
              onClick={createDailySpecial}
              className="bg-gradient-to-r from-emerald-500 to-teal-600 text-white px-6 py-3 rounded-xl font-semibold hover:from-emerald-600 hover:to-teal-700 transition-all duration-200"
            >
              ➕ Create Special
            </button>
          </div>

          <div className="grid gap-6">
            {dailySpecials.map((special) => (
              <div key={special.id} className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-4">
                      <div className="text-4xl">{special.image}</div>
                      <div>
                        <h3 className="text-lg font-bold text-gray-800">{special.name}</h3>
                        <p className="text-gray-600">{special.description}</p>
                        <div className="flex items-center space-x-3 mt-2">
                          <span className="text-lg font-bold text-green-600">${special.specialPrice}</span>
                          <span className="text-sm text-gray-500 line-through">${special.originalPrice}</span>
                          <span className="bg-red-100 text-red-800 text-xs font-bold px-2 py-1 rounded-full">
                            {special.discount}% OFF
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-3">
                      <button
                        onClick={() => toggleSpecialStatus(special.id)}
                        className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                          special.active
                            ? 'bg-green-100 text-green-800 hover:bg-green-200'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        {special.active ? '🟢 Active' : '⚪ Inactive'}
                      </button>
                    </div>
                  </div>

                  {/* Performance Metrics */}
                  <div className="grid grid-cols-3 gap-4 pt-4 border-t border-gray-100">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-blue-600">{special.orders}</div>
                      <div className="text-sm text-gray-600">Orders</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-purple-600">{special.views}</div>
                      <div className="text-sm text-gray-600">Views</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-orange-600">
                        {special.orders > 0 ? Math.round((special.orders / special.views) * 100) : 0}%
                      </div>
                      <div className="text-sm text-gray-600">Conversion</div>
                    </div>
                  </div>

                  {/* Valid Until */}
                  <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                    <div className="text-sm text-gray-600">
                      Valid until: {new Date(special.validUntil).toLocaleDateString()} at {new Date(special.validUntil).toLocaleTimeString()}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Flash Promotions Tab */}
      {activeTab === 'promotions' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-bold text-gray-800">Flash Promotions</h2>
            <button
              onClick={createFlashPromotion}
              className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-6 py-3 rounded-xl font-semibold hover:from-yellow-600 hover:to-orange-600 transition-all duration-200"
            >
              ⚡ Create Flash Promotion
            </button>
          </div>

          {/* Promotion Templates */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            {[
              { type: 'Happy Hour', desc: 'Boost slow periods', icon: '🕐', color: 'from-blue-500 to-indigo-500' },
              { type: 'Flash Sale', desc: 'Quick revenue boost', icon: '⚡', color: 'from-yellow-500 to-orange-500' },
              { type: 'Weather Special', desc: 'Weather-based offers', icon: '🌧️', color: 'from-gray-500 to-blue-500' }
            ].map((template, index) => (
              <div key={index} className={`bg-gradient-to-r ${template.color} rounded-xl p-4 text-white cursor-pointer hover:scale-105 transition-transform duration-200`}>
                <div className="text-3xl mb-2">{template.icon}</div>
                <h3 className="font-bold">{template.type}</h3>
                <p className="text-sm opacity-90">{template.desc}</p>
              </div>
            ))}
          </div>

          {/* Active Promotions */}
          <div className="space-y-4">
            {flashPromotions.map((promotion) => (
              <div key={promotion.id} className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-bold text-gray-800">{promotion.title}</h3>
                    <p className="text-gray-600">{promotion.description}</p>
                    <div className="flex items-center space-x-4 mt-2">
                      <span className="bg-yellow-100 text-yellow-800 text-sm font-bold px-3 py-1 rounded-full">
                        {promotion.discount}% OFF
                      </span>
                      <span className="text-sm text-gray-500">{promotion.timeSlot}</span>
                    </div>
                  </div>
                  
                  <div className={`px-4 py-2 rounded-lg font-medium ${
                    promotion.active 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-gray-100 text-gray-600'
                  }`}>
                    {promotion.active ? '🟢 Live' : '⚪ Ended'}
                  </div>
                </div>

                {/* Performance */}
                <div className="grid grid-cols-4 gap-4 pt-4 border-t border-gray-100">
                  <div className="text-center">
                    <div className="text-xl font-bold text-blue-600">{promotion.orders}</div>
                    <div className="text-sm text-gray-600">Orders</div>
                  </div>
                  <div className="text-center">
                    <div className="text-xl font-bold text-green-600">${promotion.revenue}</div>
                    <div className="text-sm text-gray-600">Revenue</div>
                  </div>
                  <div className="text-center">
                    <div className="text-xl font-bold text-purple-600">{promotion.targetReached}%</div>
                    <div className="text-sm text-gray-600">Target</div>
                  </div>
                  <div className="text-center">
                    <div className={`text-xl font-bold ${promotion.targetReached >= 80 ? 'text-green-600' : 'text-orange-600'}`}>
                      {promotion.targetReached >= 80 ? '🎯' : '📈'}
                    </div>
                    <div className="text-sm text-gray-600">Status</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Insights Tab */}
      {activeTab === 'insights' && (
        <div className="space-y-6">
          <h2 className="text-xl font-bold text-gray-800">Business Insights</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Popular Items */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
              <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
                <span className="mr-2">🔥</span>
                Popular Items
              </h3>
              <div className="space-y-3">
                {insights.popularItems?.map((item, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <span className="font-medium text-gray-800">{item}</span>
                    <span className="text-sm text-gray-500">#{index + 1}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Peak Hours */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
              <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
                <span className="mr-2">⏰</span>
                Peak Hours
              </h3>
              <div className="space-y-3">
                {insights.peakHours?.map((hours, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                    <span className="font-medium text-gray-800">{hours}</span>
                    <span className="text-sm text-green-600 font-medium">High Traffic</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Recommendations */}
          <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl border border-indigo-200 p-6">
            <h3 className="text-lg font-bold text-indigo-800 mb-4 flex items-center">
              <span className="mr-2">💡</span>
              AI Recommendations
            </h3>
            <div className="space-y-3">
              <div className="bg-white rounded-lg p-4">
                <h4 className="font-semibold text-gray-800">Create Happy Hour Special</h4>
                <p className="text-sm text-gray-600">Your 2-4 PM period shows low activity. Consider a 15% discount to boost orders.</p>
              </div>
              <div className="bg-white rounded-lg p-4">
                <h4 className="font-semibold text-gray-800">Promote Popular Items</h4>
                <p className="text-sm text-gray-600">Your Margherita Pizza is highly rated. Feature it in today's special for better visibility.</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RestaurantDashboard;