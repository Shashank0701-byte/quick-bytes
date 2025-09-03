import React, { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useNotification } from '@/context/NotificationContext';

const AICurationHub = ({ className = '' }) => {
  const { user } = useAuth();
  const { showSuccess, showInfo } = useNotification();
  const [activeTab, setActiveTab] = useState('weekly');
  const [isGenerating, setIsGenerating] = useState(false);
  const [userPreferences, setUserPreferences] = useState({
    dietary: ['vegetarian', 'gluten-free'],
    cuisines: ['Asian', 'Italian', 'Healthy'],
    budget: 'medium',
    spiceLevel: 'mild',
    mealTimes: ['lunch', 'dinner']
  });

  const [weeklyPlan, setWeeklyPlan] = useState(null);
  const [collections, setCollections] = useState([]);

  useEffect(() => {
    // Load AI-generated content
    loadWeeklyPlan();
    loadCollections();
  }, [user]);

  const loadWeeklyPlan = () => {
    // Mock AI-generated weekly meal plan
    const mockPlan = {
      theme: "Cozy Winter Comfort",
      description: "Warm, hearty meals perfect for cold weather based on your recent orders",
      confidence: 94,
      days: [
        {
          day: 'Monday',
          meal: 'lunch',
          restaurant: 'Healthy Bowl Co.',
          dish: 'Mediterranean Quinoa Bowl',
          price: 12.99,
          reason: 'You ordered similar healthy bowls 3 times last week',
          image: '🥗',
          matchScore: 96
        },
        {
          day: 'Tuesday',
          meal: 'dinner',
          restaurant: "Nonna's Kitchen",
          dish: 'Truffle Mushroom Risotto',
          price: 18.50,
          reason: 'Perfect comfort food for rainy weather forecast',
          image: '🍄',
          matchScore: 91
        },
        {
          day: 'Wednesday',
          meal: 'lunch',
          restaurant: 'Green Garden',
          dish: 'Buddha Bowl with Tahini',
          price: 14.25,
          reason: 'Aligns with your vegetarian preference',
          image: '🥙',
          matchScore: 88
        },
        {
          day: 'Thursday',
          meal: 'dinner',
          restaurant: 'Dragon Palace',
          dish: 'Vegetable Pad Thai',
          price: 15.75,
          reason: 'You love Asian cuisine and ordered Thai 2 weeks ago',
          image: '🍜',
          matchScore: 93
        },
        {
          day: 'Friday',
          meal: 'dinner',
          restaurant: 'Pizza Perfecta',
          dish: 'Margherita with Gluten-Free Crust',
          price: 16.99,
          reason: 'Weekend treat that meets your dietary needs',
          image: '🍕',
          matchScore: 87
        }
      ],
      totalCost: 78.48,
      savings: 12.30,
      nutritionScore: 'A+'
    };
    setWeeklyPlan(mockPlan);
  };

  const loadCollections = () => {
    // Mock AI-curated collections
    const mockCollections = [
      {
        id: 1,
        title: 'Your Perfect Weekend Binge-Watch Menu',
        description: 'Comfort foods that pair perfectly with your Netflix favorites',
        items: 4,
        theme: 'comfort',
        icon: '📺',
        color: 'from-purple-500 to-pink-500',
        aiConfidence: 92,
        basedOn: 'Weekend ordering patterns + entertainment preferences'
      },
      {
        id: 2,
        title: 'Productivity Power Lunch Collection',
        description: 'Brain-boosting meals for your busy work days',
        items: 6,
        theme: 'energy',
        icon: '⚡',
        color: 'from-blue-500 to-indigo-500',
        aiConfidence: 89,
        basedOn: 'Weekday lunch habits + productivity goals'
      },
      {
        id: 3,
        title: 'Date Night Discoveries',
        description: 'Romantic restaurants perfect for special occasions',
        items: 5,
        theme: 'romantic',
        icon: '💕',
        color: 'from-rose-500 to-red-500',
        aiConfidence: 95,
        basedOn: 'Special occasion orders + ambiance preferences'
      },
      {
        id: 4,
        title: 'Rainy Day Comfort Zone',
        description: 'Warm, cozy meals for gloomy weather',
        items: 7,
        theme: 'weather',
        icon: '🌧️',
        color: 'from-gray-500 to-blue-500',
        aiConfidence: 88,
        basedOn: 'Weather patterns + comfort food preferences'
      }
    ];
    setCollections(mockCollections);
  };

  const generateNewPlan = async () => {
    setIsGenerating(true);
    
    // Simulate AI generation
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    // Generate new plan with different theme
    const themes = [
      'Fresh Spring Flavors',
      'International Adventure',
      'Healthy Reset Week',
      'Comfort Food Classics'
    ];
    
    const newPlan = {
      ...weeklyPlan,
      theme: themes[Math.floor(Math.random() * themes.length)],
      confidence: 90 + Math.floor(Math.random() * 10)
    };
    
    setWeeklyPlan(newPlan);
    setIsGenerating(false);
    showSuccess('✨ New meal plan generated based on your latest preferences!');
  };

  const adoptPlan = () => {
    showSuccess('🎯 Weekly meal plan adopted! We will remind you when it is time to order.');
  };

  return (
    <div className={`${className}`}>
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-2xl p-6 text-white mb-8">
        <div className="flex items-center space-x-3 mb-4">
          <div className="text-4xl">🤖</div>
          <div>
            <h2 className="text-2xl font-bold">AI Meal Curation</h2>
            <p className="text-indigo-100">Personalized food experiences powered by AI</p>
          </div>
        </div>
        
        <div className="grid grid-cols-3 gap-4 mt-4">
          <div className="bg-white/20 rounded-xl p-3 text-center">
            <div className="text-2xl font-bold">94%</div>
            <div className="text-sm text-indigo-100">Accuracy</div>
          </div>
          <div className="bg-white/20 rounded-xl p-3 text-center">
            <div className="text-2xl font-bold">1.2k</div>
            <div className="text-sm text-indigo-100">Plans Created</div>
          </div>
          <div className="bg-white/20 rounded-xl p-3 text-center">
            <div className="text-2xl font-bold">$127</div>
            <div className="text-sm text-indigo-100">Avg. Savings</div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex space-x-1 bg-gray-100 rounded-xl p-1 mb-6">
        {[
          { key: 'weekly', label: 'Weekly Plans', icon: '📅' },
          { key: 'collections', label: 'Collections', icon: '📚' },
          { key: 'preferences', label: 'AI Preferences', icon: '⚙️' }
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`flex-1 py-3 px-4 rounded-lg font-medium transition-all duration-200 ${
              activeTab === tab.key
                ? 'bg-white text-indigo-600 shadow-md'
                : 'text-gray-600 hover:text-indigo-600'
            }`}
          >
            <span className="mr-2">{tab.icon}</span>
            {tab.label}
          </button>
        ))}
      </div>

      {/* Weekly Plans Tab */}
      {activeTab === 'weekly' && weeklyPlan && (
        <div className="space-y-6">
          {/* Plan Header */}
          <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-xl font-bold text-gray-800">{weeklyPlan.theme}</h3>
                <p className="text-gray-600">{weeklyPlan.description}</p>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-green-600">${weeklyPlan.totalCost}</div>
                <div className="text-sm text-green-600">Save ${weeklyPlan.savings}</div>
              </div>
            </div>
            
            <div className="flex items-center space-x-4 mb-4">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="text-sm font-medium text-gray-700">{weeklyPlan.confidence}% AI Confidence</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-lg">🍃</span>
                <span className="text-sm font-medium text-gray-700">Nutrition Score: {weeklyPlan.nutritionScore}</span>
              </div>
            </div>
            
            <div className="flex space-x-3">
              <button
                onClick={adoptPlan}
                className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white px-6 py-3 rounded-xl font-semibold hover:from-indigo-600 hover:to-purple-700 transition-all duration-200 transform hover:scale-105"
              >
                ✨ Adopt This Plan
              </button>
              <button
                onClick={generateNewPlan}
                disabled={isGenerating}
                className="border-2 border-gray-300 text-gray-700 px-6 py-3 rounded-xl font-semibold hover:border-indigo-300 hover:text-indigo-600 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isGenerating ? (
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 border-2 border-gray-400 border-t-transparent rounded-full animate-spin"></div>
                    <span>Generating...</span>
                  </div>
                ) : (
                  '🔄 Generate New Plan'
                )}
              </button>
            </div>
          </div>

          {/* Meal Plan */}
          <div className="grid gap-4">
            {weeklyPlan.days.map((day, index) => (
              <div key={index} className="bg-white rounded-xl p-4 border border-gray-200 hover:shadow-md transition-all duration-200">
                <div className="flex items-center space-x-4">
                  <div className="text-4xl">{day.image}</div>
                  
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <span className="font-bold text-gray-800">{day.day}</span>
                      <span className="text-sm bg-gray-100 text-gray-600 px-2 py-1 rounded-full">{day.meal}</span>
                      <span className={`text-sm px-2 py-1 rounded-full ${
                        day.matchScore >= 90 ? 'bg-green-100 text-green-700' :
                        day.matchScore >= 80 ? 'bg-yellow-100 text-yellow-700' :
                        'bg-orange-100 text-orange-700'
                      }`}>
                        {day.matchScore}% match
                      </span>
                    </div>
                    
                    <h4 className="font-semibold text-gray-800">{day.dish}</h4>
                    <p className="text-sm text-gray-600">{day.restaurant}</p>
                    <p className="text-xs text-indigo-600 mt-1">💡 {day.reason}</p>
                  </div>
                  
                  <div className="text-right">
                    <div className="text-lg font-bold text-gray-800">${day.price}</div>
                    <button className="text-sm text-indigo-600 hover:text-indigo-800 font-medium">
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Collections Tab */}
      {activeTab === 'collections' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {collections.map((collection) => (
            <div key={collection.id} className="bg-white rounded-2xl border border-gray-200 overflow-hidden hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
              <div className={`bg-gradient-to-r ${collection.color} p-6 text-white`}>
                <div className="flex items-center space-x-3 mb-3">
                  <div className="text-3xl">{collection.icon}</div>
                  <div>
                    <h3 className="font-bold text-lg">{collection.title}</h3>
                    <p className="text-white/90 text-sm">{collection.description}</p>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">{collection.items} restaurants</span>
                  <span className="text-sm bg-white/20 px-2 py-1 rounded-full">
                    {collection.aiConfidence}% AI
                  </span>
                </div>
              </div>
              
              <div className="p-6">
                <p className="text-sm text-gray-600 mb-4">
                  <span className="font-medium">Based on:</span> {collection.basedOn}
                </p>
                
                <button className="w-full bg-gradient-to-r from-gray-800 to-gray-900 text-white py-3 rounded-xl font-semibold hover:from-gray-900 hover:to-black transition-all duration-200">
                  Explore Collection
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Preferences Tab */}
      {activeTab === 'preferences' && (
        <div className="bg-white rounded-2xl p-6 border border-gray-200">
          <h3 className="text-xl font-bold text-gray-800 mb-6">AI Learning Preferences</h3>
          
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">Dietary Preferences</label>
              <div className="flex flex-wrap gap-2">
                {['vegetarian', 'vegan', 'gluten-free', 'keto', 'halal', 'kosher'].map((diet) => (
                  <button
                    key={diet}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                      userPreferences.dietary.includes(diet)
                        ? 'bg-indigo-500 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {diet}
                  </button>
                ))}
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">Preferred Cuisines</label>
              <div className="flex flex-wrap gap-2">
                {['Asian', 'Italian', 'Mexican', 'Indian', 'Mediterranean', 'American', 'Thai', 'Japanese'].map((cuisine) => (
                  <button
                    key={cuisine}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                      userPreferences.cuisines.includes(cuisine)
                        ? 'bg-indigo-500 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {cuisine}
                  </button>
                ))}
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">Budget Range</label>
                <select className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500">
                  <option value="low">Budget-friendly ($5-15)</option>
                  <option value="medium" defaultValue>Moderate ($15-25)</option>
                  <option value="high">Premium ($25+)</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">Spice Level</label>
                <select className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500">
                  <option value="mild" defaultValue>Mild</option>
                  <option value="medium">Medium</option>
                  <option value="hot">Hot</option>
                  <option value="very-hot">Very Hot</option>
                </select>
              </div>
            </div>
            
            <button className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 text-white py-4 rounded-xl font-semibold hover:from-indigo-600 hover:to-purple-700 transition-all duration-200">
              🤖 Update AI Preferences
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AICurationHub;