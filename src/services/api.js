// src/services/api.js - API service for communicating with backend

class ApiService {
  constructor() {
    this.baseUrl = '/api';
  }

  // User authentication
  async register(username, email, password) {
    const response = await fetch(`${this.baseUrl}/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ username, email, password })
    });
    
    return await response.json();
  }

  async login(username, password) {
    const response = await fetch(`${this.baseUrl}/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ username, password })
    });
    
    return await response.json();
  }

  // Booking leads
  async postBookingLead(title, description, contact, userId) {
    const response = await fetch(`${this.baseUrl}/leads`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ title, description, contact, userId })
    });
    
    return await response.json();
  }

  async getBookingLeads() {
    const response = await fetch(`${this.baseUrl}/leads`);
    return await response.json();
  }

  // Referendum suggestions
  async postReferendumSuggestion(title, description, userId) {
    const response = await fetch(`${this.baseUrl}/referendum-suggestions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ title, description, userId })
    });
    
    return await response.json();
  }

  async getReferendumSuggestions() {
    const response = await fetch(`${this.baseUrl}/referendum-suggestions`);
    return await response.json();
  }

  // Referenda
  async postReferendum(title, description, userId) {
    const response = await fetch(`${this.baseUrl}/referenda`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ title, description, userId })
    });
    
    return await response.json();
  }

  async getReferenda() {
    const response = await fetch(`${this.baseUrl}/referenda`);
    return await response.json();
  }

  async voteOnReferendum(referendumId, userId, vote) {
    const response = await fetch(`${this.baseUrl}/referenda/${referendumId}/vote`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ userId, vote })
    });
    
    return await response.json();
  }

  // Elections
  async voteInElection(candidateId, userId) {
    const response = await fetch(`${this.baseUrl}/elections/vote`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ candidateId, userId })
    });
    
    return await response.json();
  }

  async getElectionResults() {
    const response = await fetch(`${this.baseUrl}/elections/results`);
    return await response.json();
  }
}

// Export a single instance
const apiService = new ApiService();
export default apiService;