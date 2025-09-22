// src/services/chat.js - Chat service for handling Socket.IO communication

class ChatService {
  constructor() {
    this.socket = io();
    this.currentReferendumId = null;
    this.messageCallbacks = [];
    this.userCallbacks = [];
  }

  joinReferendumChat(referendumId) {
    if (this.currentReferendumId) {
      this.socket.emit('leave referendum chat', this.currentReferendumId);
    }
    
    this.currentReferendumId = referendumId;
    this.socket.emit('join referendum chat', referendumId);
  }

  leaveReferendumChat() {
    if (this.currentReferendumId) {
      this.socket.emit('leave referendum chat', this.currentReferendumId);
      this.currentReferendumId = null;
    }
  }

  sendMessage(message, userId, username) {
    if (this.currentReferendumId) {
      this.socket.emit('chat message', {
        referendumId: this.currentReferendumId,
        message,
        userId,
        username
      });
    }
  }

  onMessage(callback) {
    this.messageCallbacks.push(callback);
    this.socket.on('chat message', (data) => {
      callback(data);
    });
  }

  offMessage(callback) {
    this.messageCallbacks = this.messageCallbacks.filter(cb => cb !== callback);
    // Note: Socket.IO doesn't have a direct way to remove specific listeners
  }
}

// Export a single instance
const chatService = new ChatService();
export default chatService;