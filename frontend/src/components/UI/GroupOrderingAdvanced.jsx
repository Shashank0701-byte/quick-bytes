import React, { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useNotification } from '@/context/NotificationContext';

const GroupOrderingAdvanced = ({ onClose, fromActivity = null }) => {
  const { user } = useAuth();
  const { showSuccess, showInfo } = useNotification();
  const [activeTab, setActiveTab] = useState('create');
  const [groupOrder, setGroupOrder] = useState({
    id: null,
    name: '',
    restaurant: fromActivity?.restaurant || null,
    deadline: '',
    splitType: 'equal',
    invitedFriends: [],
    currentOrders: [],
    status: 'active'
  });
  const [friends, setFriends] = useState([]);
  const [searchFriend, setSearchFriend] = useState('');

  useEffect(() => {
    // Mock friends data
    const mockFriends = [
      { id: 1, name: 'Sarah Chen', avatar: '👩‍💼', isOnline: true, lastSeen: 'now' },
      { id: 2, name: 'Mike Johnson', avatar: '👨‍💻', isOnline: false, lastSeen: '5 min ago' },
      { id: 3, name: 'Lisa Park', avatar: '👩‍🎨', isOnline: true, lastSeen: 'now' },
      { id: 4, name: 'Alex Rivera', avatar: '👨‍🍳', isOnline: true, lastSeen: 'now' },
      { id: 5, name: 'Emma Thompson', avatar: '👩‍🏫', isOnline: false, lastSeen: '1 hour ago' }
    ];
    setFriends(mockFriends);

    // If initiated from social activity, pre-populate
    if (fromActivity) {
      setGroupOrder(prev => ({
        ...prev,
        restaurant: fromActivity.restaurant,
        name: `${fromActivity.restaurant} Group Order`
      }));
    }
  }, [fromActivity]);

  const createGroupOrder = () => {
    if (!groupOrder.name || !groupOrder.restaurant) {
      showInfo('Please fill in all required fields');
      return;
    }

    const newGroupOrder = {
      ...groupOrder,
      id: `group_${Date.now()}`,
      createdBy: user.username,
      createdAt: new Date().toISOString(),
      inviteCode: Math.random().toString(36).substring(2, 8).toUpperCase()
    };

    setGroupOrder(newGroupOrder);
    showSuccess(`Group order "${groupOrder.name}" created! 🎉`);
    setActiveTab('manage');
  };

  const inviteFriend = (friend) => {
    if (groupOrder.invitedFriends.find(f => f.id === friend.id)) {
      showInfo(`${friend.name} is already invited`);
      return;
    }

    setGroupOrder(prev => ({
      ...prev,
      invitedFriends: [...prev.invitedFriends, { ...friend, status: 'pending', joinedAt: null }]
    }));
    showSuccess(`Invited ${friend.name} to the group order! 📱`);
  };

  const removeFromGroup = (friendId) => {
    setGroupOrder(prev => ({
      ...prev,
      invitedFriends: prev.invitedFriends.filter(f => f.id !== friendId)
    }));
  };

  const filteredFriends = friends.filter(friend =>
    friend.name.toLowerCase().includes(searchFriend.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-indigo-500 to-purple-600 p-6 text-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="text-3xl">👥</div>
              <div>
                <h2 className="text-2xl font-bold">Group Ordering</h2>
                <p className="text-indigo-100">Order together, pay your way</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="text-white/80 hover:text-white transition-colors p-2"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-gray-200">
          {[
            { key: 'create', label: 'Create Group', icon: '➕' },
            { key: 'manage', label: 'Manage', icon: '⚙️', disabled: !groupOrder.id },
            { key: 'join', label: 'Join Group', icon: '🔗' }
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => !tab.disabled && setActiveTab(tab.key)}
              className={`flex-1 py-4 px-6 text-center font-medium transition-all duration-200 ${
                activeTab === tab.key
                  ? 'text-indigo-600 border-b-2 border-indigo-600 bg-indigo-50'
                  : tab.disabled
                  ? 'text-gray-400 cursor-not-allowed'
                  : 'text-gray-600 hover:text-indigo-600 hover:bg-gray-50'
              }`}
              disabled={tab.disabled}
            >
              <span className="mr-2">{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </div>

        <div className="p-6 overflow-y-auto max-h-[calc(90vh-200px)]">
          {/* Create Group Tab */}
          {activeTab === 'create' && (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Group Order Name *
                </label>
                <input
                  type="text"
                  value={groupOrder.name}
                  onChange={(e) => setGroupOrder(prev => ({ ...prev, name: e.target.value }))}
                  className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  placeholder="Friday Lunch Squad 🍕"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Restaurant *
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={groupOrder.restaurant || ''}
                    onChange={(e) => setGroupOrder(prev => ({ ...prev, restaurant: e.target.value }))}
                    className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    placeholder="Search restaurants..."
                  />
                  <div className="absolute right-3 top-3 text-gray-400">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Order Deadline
                </label>
                <input
                  type="datetime-local"
                  value={groupOrder.deadline}
                  onChange={(e) => setGroupOrder(prev => ({ ...prev, deadline: e.target.value }))}
                  className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Payment Split
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { key: 'equal', label: 'Equal Split', icon: '⚖️' },
                    { key: 'individual', label: 'Pay Own', icon: '👤' },
                    { key: 'host', label: 'Host Pays', icon: '👑' }
                  ].map((option) => (
                    <button
                      key={option.key}
                      onClick={() => setGroupOrder(prev => ({ ...prev, splitType: option.key }))}
                      className={`p-3 rounded-xl border-2 transition-all duration-200 ${
                        groupOrder.splitType === option.key
                          ? 'border-indigo-500 bg-indigo-50 text-indigo-700'
                          : 'border-gray-200 hover:border-indigo-300'
                      }`}
                    >
                      <div className="text-2xl mb-1">{option.icon}</div>
                      <div className="text-sm font-medium">{option.label}</div>
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={createGroupOrder}
                className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 text-white py-4 rounded-xl font-semibold hover:from-indigo-600 hover:to-purple-700 transition-all duration-200 transform hover:scale-105 shadow-lg"
              >
                Create Group Order 🚀
              </button>
            </div>
          )}

          {/* Manage Group Tab */}
          {activeTab === 'manage' && groupOrder.id && (
            <div className="space-y-6">
              {/* Group Info */}
              <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-4">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-bold text-indigo-800">{groupOrder.name}</h3>
                  <span className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                    Active
                  </span>
                </div>
                <div className="text-sm text-indigo-600 space-y-1">
                  <p>📍 Restaurant: {groupOrder.restaurant}</p>
                  <p>🔗 Invite Code: <span className="font-mono font-bold">{groupOrder.inviteCode}</span></p>
                  {groupOrder.deadline && (
                    <p>⏰ Deadline: {new Date(groupOrder.deadline).toLocaleString()}</p>
                  )}
                </div>
              </div>

              {/* Invite Friends */}
              <div>
                <h4 className="font-semibold text-gray-800 mb-3">Invite Friends</h4>
                <div className="relative mb-4">
                  <input
                    type="text"
                    value={searchFriend}
                    onChange={(e) => setSearchFriend(e.target.value)}
                    className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500"
                    placeholder="Search friends..."
                  />
                </div>

                <div className="grid grid-cols-1 gap-2 max-h-40 overflow-y-auto">
                  {filteredFriends.map((friend) => (
                    <div key={friend.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className="text-2xl">{friend.avatar}</div>
                        <div>
                          <div className="font-medium text-gray-800">{friend.name}</div>
                          <div className="text-sm text-gray-500 flex items-center">
                            <div className={`w-2 h-2 rounded-full mr-2 ${friend.isOnline ? 'bg-green-500' : 'bg-gray-400'}`}></div>
                            {friend.lastSeen}
                          </div>
                        </div>
                      </div>
                      <button
                        onClick={() => inviteFriend(friend)}
                        className="bg-indigo-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-600 transition-colors"
                      >
                        Invite
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Group Members */}
              {groupOrder.invitedFriends.length > 0 && (
                <div>
                  <h4 className="font-semibold text-gray-800 mb-3">
                    Group Members ({groupOrder.invitedFriends.length + 1})
                  </h4>
                  
                  {/* Host */}
                  <div className="flex items-center justify-between p-3 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg mb-2">
                    <div className="flex items-center space-x-3">
                      <div className="text-2xl">👑</div>
                      <div>
                        <div className="font-medium text-gray-800">{user.username} (You)</div>
                        <div className="text-sm text-orange-600 font-medium">Group Host</div>
                      </div>
                    </div>
                    <span className="text-green-600 font-medium text-sm">Joined</span>
                  </div>

                  {/* Invited Friends */}
                  {groupOrder.invitedFriends.map((friend) => (
                    <div key={friend.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg mb-2">
                      <div className="flex items-center space-x-3">
                        <div className="text-2xl">{friend.avatar}</div>
                        <div>
                          <div className="font-medium text-gray-800">{friend.name}</div>
                          <div className="text-sm text-gray-500">
                            {friend.status === 'pending' ? 'Invitation sent' : 'Joined the group'}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          friend.status === 'pending' 
                            ? 'bg-yellow-100 text-yellow-800' 
                            : 'bg-green-100 text-green-800'
                        }`}>
                          {friend.status === 'pending' ? 'Pending' : 'Joined'}
                        </span>
                        <button
                          onClick={() => removeFromGroup(friend.id)}
                          className="text-red-500 hover:text-red-700"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex space-x-3">
                <button className="flex-1 bg-gradient-to-r from-green-500 to-emerald-600 text-white py-3 rounded-xl font-semibold hover:from-green-600 hover:to-emerald-700 transition-all duration-200">
                  Start Ordering 🛒
                </button>
                <button className="flex-1 border-2 border-gray-300 text-gray-700 py-3 rounded-xl font-semibold hover:border-red-300 hover:text-red-600 transition-all duration-200">
                  Cancel Group
                </button>
              </div>
            </div>
          )}

          {/* Join Group Tab */}
          {activeTab === 'join' && (
            <div className="space-y-6 text-center">
              <div className="text-6xl mb-4">🔗</div>
              <h3 className="text-xl font-bold text-gray-800">Join a Group Order</h3>
              <p className="text-gray-600">Enter the invite code shared by your friend</p>
              
              <div className="max-w-sm mx-auto">
                <input
                  type="text"
                  className="w-full p-4 border border-gray-300 rounded-xl text-center text-2xl font-mono tracking-wider focus:ring-2 focus:ring-indigo-500"
                  placeholder="ABC123"
                  maxLength={6}
                />
              </div>
              
              <button className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white py-4 px-8 rounded-xl font-semibold hover:from-indigo-600 hover:to-purple-700 transition-all duration-200 transform hover:scale-105 shadow-lg">
                Join Group Order
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default GroupOrderingAdvanced;