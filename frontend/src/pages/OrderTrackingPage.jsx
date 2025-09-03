import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import apiService from '@/api/apiService';
import socketService from '@/utils/socketService';

const OrderStatusBadge = ({ status }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'Order Placed':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'Preparing':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'Out for Delivery':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'Delivered':
        return 'bg-green-100 text-green-800 border-green-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <span className={`px-4 py-2 rounded-full text-sm font-medium border ${getStatusColor(status)}`}>
      {status}
    </span>
  );
};

const OrderTrackingPage = () => {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    fetchOrder();
    setupSocketListeners();

    return () => {
      // Cleanup socket listeners
      socketService.offOrderStatusUpdate(handleStatusUpdate);
    };
  }, [orderId, user]);

  const fetchOrder = async () => {
    try {
      setLoading(true);
      const response = await apiService.getOrderById(orderId);
      setOrder(response.data);
    } catch (err) {
      setError('Failed to load order details. Please try again.');
      console.error('Error fetching order:', err);
    } finally {
      setLoading(false);
    }
  };

  const setupSocketListeners = () => {
    // Connect to socket and join user room
    socketService.connect();
    if (user) {
      socketService.joinUserRoom(user.id);
    }

    // Listen for order status updates
    socketService.onOrderStatusUpdate(handleStatusUpdate);
  };

  const handleStatusUpdate = (statusUpdate) => {
    if (statusUpdate.orderId === orderId) {
      setOrder(prevOrder => ({
        ...prevOrder,
        status: statusUpdate.status,
        updatedAt: statusUpdate.updatedAt
      }));
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
          <p className="mt-4 text-gray-600">Loading order details...</p>
        </div>
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <div className="bg-red-50 border border-red-200 rounded-lg p-6 max-w-md mx-auto">
            <svg className="w-12 h-12 text-red-500 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <h3 className="text-lg font-medium text-red-800 mb-2">Order Not Found</h3>
            <p className="text-red-700 mb-4">{error}</p>
            <button
              onClick={() => navigate('/orders')}
              className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors"
            >
              View All Orders
            </button>
          </div>
        </div>
      </div>
    );
  }

  const getStatusProgress = (status) => {
    const statuses = ['Order Placed', 'Preparing', 'Out for Delivery', 'Delivered'];
    return statuses.indexOf(status) + 1;
  };

  const progress = getStatusProgress(order.status);
  const progressPercentage = (progress / 4) * 100;

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <button
          onClick={() => navigate('/orders')}
          className="flex items-center text-gray-600 hover:text-gray-800 mb-4 transition-colors"
        >
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Orders
        </button>
        
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">Order Tracking</h1>
            <p className="text-gray-600">Order #{order.orderId.slice(-8)}</p>
            <p className="text-sm text-gray-500">
              Placed on {new Date(order.createdAt).toLocaleString()}
            </p>
          </div>
          <div className="mt-4 md:mt-0">
            <OrderStatusBadge status={order.status} />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Progress Tracking */}
        <div className="lg:col-span-2">
          {/* Progress Bar */}
          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-6">Order Progress</h3>
            
            <div className="relative">
              <div className="flex items-center justify-between mb-8">
                {['Order Placed', 'Preparing', 'Out for Delivery', 'Delivered'].map((status, index) => {
                  const isActive = index < progress;
                  const isCurrent = index === progress - 1;
                  
                  return (
                    <div key={status} className="flex flex-col items-center flex-1">
                      <div 
                        className={`w-10 h-10 rounded-full flex items-center justify-center mb-2 ${
                          isActive 
                            ? 'bg-primary-600 text-white' 
                            : 'bg-gray-200 text-gray-400'
                        } ${isCurrent ? 'ring-4 ring-primary-200' : ''}`}
                      >
                        {isActive ? (
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                        ) : (
                          <span className="text-sm font-medium">{index + 1}</span>
                        )}
                      </div>
                      <span className={`text-xs text-center ${isActive ? 'text-primary-600 font-medium' : 'text-gray-500'}`}>
                        {status}
                      </span>
                    </div>
                  );
                })}
              </div>
              
              {/* Progress Line */}
              <div className="absolute top-5 left-5 right-5 h-0.5 bg-gray-200 -z-10">
                <div 
                  className="h-full bg-primary-600 transition-all duration-500"
                  style={{ width: `${Math.max(0, (progress - 1) / 3 * 100)}%` }}
                ></div>
              </div>
            </div>
          </div>

          {/* Order Details */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Order Details</h3>
            
            <div className="mb-4">
              <h4 className="font-medium text-gray-700 mb-2">Restaurant</h4>
              <p className="text-gray-600">{order.restaurantName}</p>
            </div>

            <div className="mb-4">
              <h4 className="font-medium text-gray-700 mb-2">Items</h4>
              <div className="space-y-2">
                {order.items.map((item, index) => (
                  <div key={index} className="flex justify-between">
                    <span className="text-gray-600">{item.quantity}x {item.name}</span>
                    <span className="text-gray-800">${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t pt-4">
              <div className="flex justify-between text-lg font-bold text-gray-800">
                <span>Total</span>
                <span>${order.totalAmount.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-md p-6 sticky top-24">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Delivery Information</h3>
            
            <div className="space-y-4">
              <div>
                <h4 className="font-medium text-gray-700 mb-1">Estimated Delivery</h4>
                <p className="text-gray-600">25-35 minutes</p>
              </div>
              
              <div>
                <h4 className="font-medium text-gray-700 mb-1">Payment Method</h4>
                <div className="flex items-center text-gray-600">
                  <svg className="w-5 h-5 mr-2 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 0h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                  Cash on Delivery
                </div>
              </div>
              
              <div>
                <h4 className="font-medium text-gray-700 mb-1">Order Status</h4>
                <p className="text-gray-600">Last updated: {new Date(order.updatedAt).toLocaleString()}</p>
              </div>
            </div>

            {order.status !== 'Delivered' && (
              <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <div className="flex items-center">
                  <svg className="w-5 h-5 text-blue-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="text-blue-800 font-medium">Live Tracking</span>
                </div>
                <p className="text-blue-700 text-sm mt-1">
                  Your order status will update automatically as it progresses.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderTrackingPage;