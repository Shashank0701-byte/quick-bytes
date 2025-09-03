import React, { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useNotification } from '@/context/NotificationContext';

const GroupOrdering = ({ restaurantId, onClose }) => {
  const { user } = useAuth();
  const { showSuccess, showInfo, showError } = useNotification();
  const [groupOrder, setGroupOrder] = useState({
    id: null,
    name: '',
    restaurant: '',
    host: user?.username || '',
    members: [],
    items: [],
    totalAmount: 0,
    status: 'collecting', // collecting, finalizing, ordered
    splitType: 'equal', // equal, custom, items
    paymentStatus: {},
    deadline: null
  });
  const [inviteEmail, setInviteEmail] = useState('');
  const [joinCode, setJoinCode] = useState('');
  const [activeTab, setActiveTab] = useState('create'); // create, join, manage

  useEffect(() => {
    // Generate a random join code for demo
    setJoinCode(Math.random().toString(36).substring(2, 8).toUpperCase());
  }, []);

  const createGroupOrder = () => {
    if (!groupOrder.name.trim()) {
      showError('Please enter a group order name');
      return;
    }

    const newGroupOrder = {
      ...groupOrder,
      id: Date.now().toString(),
      restaurant: 'Pizza Palace', // Mock restaurant name
      deadline: new Date(Date.now() + 60 * 60 * 1000), // 1 hour from now
      members: [
        {
          id: 1,
          name: user?.username || 'You',
          email: 'you@example.com',
          isHost: true,
          hasOrdered: false,
          orderItems: [],
          amountOwed: 0,
          paymentStatus: 'pending'
        }
      ]
    };

    setGroupOrder(newGroupOrder);
    showSuccess('Group order created! Share the code with friends to join.');
  };

  const inviteFriend = () => {
    if (!inviteEmail.trim()) {
      showError('Please enter an email address');
      return;
    }

    // Mock adding a friend
    const newMember = {
      id: Date.now(),
      name: inviteEmail.split('@')[0],
      email: inviteEmail,
      isHost: false,
      hasOrdered: false,
      orderItems: [],
      amountOwed: 0,
      paymentStatus: 'pending'
    };

    setGroupOrder(prev => ({
      ...prev,
      members: [...prev.members, newMember]
    }));

    setInviteEmail('');
    showSuccess(`Invitation sent to ${inviteEmail}!`);
  };

  const joinGroupOrder = () => {
    if (!joinCode.trim()) {
      showError('Please enter a join code');
      return;
    }

    // Mock joining a group order
    showSuccess('Successfully joined the group order!');
    setActiveTab('manage');
  };

  const finalizeOrder = () => {
    if (groupOrder.members.filter(m => m.hasOrdered).length === 0) {
      showError('At least one person must place an order');
      return;
    }

    setGroupOrder(prev => ({ ...prev, status: 'finalizing' }));
    showInfo('Finalizing order... Members will be notified about payment.');
  };

  const calculateSplit = () => {
    const totalAmount = groupOrder.totalAmount || 150; // Mock total
    const activeMembers = groupOrder.members.filter(m => m.hasOrdered);
    
    if (groupOrder.splitType === 'equal') {
      return totalAmount / Math.max(activeMembers.length, 1);
    }
    return 0; // Custom split calculation would go here
  };

  const mockOrderItems = [
    { id: 1, name: 'Margherita Pizza', price: 18.99, quantity: 2, orderedBy: 'You' },
    { id: 2, name: 'Caesar Salad', price: 12.99, quantity: 1, orderedBy: 'Sarah' },
    { id: 3, name: 'Chicken Wings', price: 16.99, quantity: 1, orderedBy: 'Mike' }
  ];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white p-6 rounded-t-2xl">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold flex items-center">
                <span className="mr-2">👥</span>
                Group Ordering
              </h2>
              <p className="text-purple-100">Order together, split the bill, enjoy together!</p>
            </div>
            <button
              onClick={onClose}
              className="text-white hover:text-purple-200 transition-colors"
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
            { key: 'join', label: 'Join Group', icon: '🔗' },
            { key: 'manage', label: 'Manage Order', icon: '⚙️' }
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`flex items-center space-x-2 px-6 py-4 font-medium transition-colors ${
                activeTab === tab.key
                  ? 'text-purple-600 border-b-2 border-purple-600 bg-purple-50'
                  : 'text-gray-600 hover:text-purple-600 hover:bg-gray-50'
              }`}
            >
              <span>{tab.icon}</span>
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        <div className="p-6">
          {/* Create Group Tab */}
          {activeTab === 'create' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Create a New Group Order</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Group Order Name
                    </label>
                    <input
                      type="text"
                      value={groupOrder.name}
                      onChange={(e) => setGroupOrder(prev => ({ ...prev, name: e.target.value }))}
                      placeholder="e.g., Office Lunch, Study Group Dinner"
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Split Type
                    </label>
                    <div className="grid grid-cols-3 gap-3">
                      {[
                        { key: 'equal', label: 'Equal Split', desc: 'Split total equally' },
                        { key: 'custom', label: 'Custom Split', desc: 'Set custom amounts' },
                        { key: 'items', label: 'By Items', desc: 'Pay for own items' }
                      ].map((option) => (
                        <button
                          key={option.key}
                          onClick={() => setGroupOrder(prev => ({ ...prev, splitType: option.key }))}
                          className={`p-3 border rounded-xl text-left transition-all ${
                            groupOrder.splitType === option.key
                              ? 'border-purple-500 bg-purple-50 text-purple-700'
                              : 'border-gray-300 hover:border-purple-300'
                          }`}
                        >
                          <div className="font-medium">{option.label}</div>
                          <div className="text-sm text-gray-600">{option.desc}</div>
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={createGroupOrder}
                    className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-3 px-6 rounded-xl font-semibold hover:from-purple-600 hover:to-pink-600 transition-all duration-200"
                  >
                    Create Group Order
                  </button>
                </div>
              </div>

              {groupOrder.id && (
                <div className="bg-purple-50 rounded-xl p-4 border border-purple-200">
                  <h4 className="font-semibold text-purple-800 mb-3">Share with Friends</h4>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <div className="flex-1">
                        <label className="block text-sm text-purple-700 mb-1">Join Code</label>
                        <div className="flex">
                          <input
                            type="text"
                            value={joinCode}
                            readOnly
                            className="flex-1 px-3 py-2 bg-white border border-purple-300 rounded-l-lg font-mono text-lg"
                          />
                          <button
                            onClick={() => {
                              navigator.clipboard.writeText(joinCode);
                              showSuccess('Join code copied to clipboard!');
                            }}
                            className="px-4 py-2 bg-purple-500 text-white rounded-r-lg hover:bg-purple-600 transition-colors"
                          >
                            Copy
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center space-x-3">
                      <input
                        type="email"
                        value={inviteEmail}
                        onChange={(e) => setInviteEmail(e.target.value)}
                        placeholder="friend@example.com"
                        className="flex-1 px-3 py-2 border border-purple-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                      />
                      <button
                        onClick={inviteFriend}
                        className="px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors"
                      >
                        Invite
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Join Group Tab */}
          {activeTab === 'join' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Join an Existing Group Order</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Enter Join Code
                    </label>
                    <div className="flex space-x-3">
                      <input
                        type="text"
                        value={joinCode}
                        onChange={(e) => setJoinCode(e.target.value.toUpperCase())}
                        placeholder="ABCD12"
                        className="flex-1 px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 font-mono text-lg text-center"
                        maxLength={6}
                      />
                      <button
                        onClick={joinGroupOrder}
                        className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl font-semibold hover:from-purple-600 hover:to-pink-600 transition-all duration-200"
                      >
                        Join
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-blue-50 rounded-xl p-4 border border-blue-200">
                <h4 className="font-semibold text-blue-800 mb-2">How it works:</h4>
                <ul className="text-blue-700 space-y-1 text-sm">
                  <li>• Get the join code from your group organizer</li>
                  <li>• Enter the code above to join the group order</li>
                  <li>• Add your items to the shared cart</li>
                  <li>• Split the bill automatically when ready</li>
                </ul>
              </div>
            </div>
          )}

          {/* Manage Order Tab */}
          {activeTab === 'manage' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-gray-800">Office Lunch Group</h3>
                  <p className="text-gray-600">From Pizza Palace • Code: {joinCode}</p>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-purple-600">$148.97</div>
                  <div className="text-sm text-gray-600">Total Amount</div>
                </div>
              </div>

              {/* Members List */}
              <div className="bg-gray-50 rounded-xl p-4">
                <h4 className="font-semibold text-gray-800 mb-3">Group Members</h4>
                <div className="space-y-3">
                  {[
                    { name: 'You', email: 'you@example.com', status: 'ordered', amount: 37.98, isHost: true },
                    { name: 'Sarah Chen', email: 'sarah@example.com', status: 'ordered', amount: 24.99 },
                    { name: 'Mike Johnson', email: 'mike@example.com', status: 'pending', amount: 0 },
                    { name: 'Lisa Park', email: 'lisa@example.com', status: 'ordered', amount: 16.99 }
                  ].map((member, index) => (
                    <div key={index} className="flex items-center justify-between bg-white p-3 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center text-purple-600 font-semibold">
                          {member.name.charAt(0)}
                        </div>
                        <div>
                          <div className="font-medium">
                            {member.name}
                            {member.isHost && <span className="ml-2 text-xs bg-purple-100 text-purple-600 px-2 py-1 rounded-full">Host</span>}
                          </div>
                          <div className="text-sm text-gray-500">{member.email}</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-semibold">${member.amount.toFixed(2)}</div>
                        <div className={`text-xs ${member.status === 'ordered' ? 'text-green-600' : 'text-orange-600'}`}>
                          {member.status === 'ordered' ? '✓ Ordered' : '⏳ Pending'}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Order Summary */}
              <div className="bg-white border border-gray-200 rounded-xl p-4">
                <h4 className="font-semibold text-gray-800 mb-3">Order Summary</h4>
                <div className="space-y-2">
                  {mockOrderItems.map((item) => (
                    <div key={item.id} className="flex items-center justify-between">
                      <div className="flex-1">
                        <span className="font-medium">{item.name}</span>
                        <span className="text-gray-500 ml-2">x{item.quantity}</span>
                        <span className="text-sm text-purple-600 ml-2">by {item.orderedBy}</span>
                      </div>
                      <div className="font-semibold">${(item.price * item.quantity).toFixed(2)}</div>
                    </div>
                  ))}
                  <div className="border-t pt-2 mt-2">
                    <div className="flex justify-between">
                      <span className="font-semibold">Your Share ({groupOrder.splitType}):</span>
                      <span className="font-bold text-purple-600">${calculateSplit().toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex space-x-3">
                <button
                  onClick={() => showInfo('Adding more items...')}
                  className="flex-1 bg-purple-100 text-purple-600 py-3 px-6 rounded-xl font-semibold hover:bg-purple-200 transition-colors"
                >
                  Add More Items
                </button>
                <button
                  onClick={finalizeOrder}
                  className="flex-1 bg-gradient-to-r from-green-500 to-emerald-500 text-white py-3 px-6 rounded-xl font-semibold hover:from-green-600 hover:to-emerald-600 transition-all duration-200"
                >
                  Finalize & Pay
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default GroupOrdering;