import { io } from 'socket.io-client';

class SocketService {
  constructor() {
    this.socket = null;
    this.isConnected = false;
  }

  connect() {
    if (!this.socket) {
      this.socket = io('http://localhost:3001', {
        autoConnect: true,
      });

      this.socket.on('connect', () => {
        console.log('Connected to server');
        this.isConnected = true;
      });

      this.socket.on('disconnect', () => {
        console.log('Disconnected from server');
        this.isConnected = false;
      });

      this.socket.on('connect_error', (error) => {
        console.error('Connection error:', error);
      });
    }
    return this.socket;
  }

  disconnect() {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
      this.isConnected = false;
    }
  }

  // User methods
  joinUserRoom(userId) {
    if (this.socket && userId) {
      this.socket.emit('join-user-room', userId);
    }
  }

  // Admin methods
  joinAdminRoom() {
    if (this.socket) {
      this.socket.emit('join-admin-room');
    }
  }

  // Order status updates
  onOrderStatusUpdate(callback) {
    if (this.socket) {
      this.socket.on('orderStatusUpdate', callback);
    }
  }

  offOrderStatusUpdate(callback) {
    if (this.socket) {
      this.socket.off('orderStatusUpdate', callback);
    }
  }

  // New order notifications (for admin)
  onNewOrder(callback) {
    if (this.socket) {
      this.socket.on('newOrder', callback);
    }
  }

  offNewOrder(callback) {
    if (this.socket) {
      this.socket.off('newOrder', callback);
    }
  }

  // Order updates (for admin)
  onOrderUpdated(callback) {
    if (this.socket) {
      this.socket.on('orderUpdated', callback);
    }
  }

  offOrderUpdated(callback) {
    if (this.socket) {
      this.socket.off('orderUpdated', callback);
    }
  }

  getSocket() {
    return this.socket;
  }
}

export default new SocketService();