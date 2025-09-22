// Main application file for Magician's Democratic Network
import apiService from './services/api.js';
import chatService from './services/chat.js';

// DOM Elements
const mainNav = document.getElementById('main-nav');
const userControls = document.getElementById('user-controls');
const mainContent = document.getElementById('main-content');
const toggleChatBtn = document.getElementById('toggle-chat');
const chatContainer = document.getElementById('chat-container');
const minimizeChatBtn = document.getElementById('minimize-chat');

// State management
let currentUser = null;
let activeTab = 'newsfeed';
let chatMinimized = true;

// Tab definitions
const tabs = [
    { id: 'newsfeed', label: 'Newsfeed', requiresAuth: true },
    { id: 'booking-leads', label: 'Booking Leads', requiresAuth: true },
    { id: 'referenda-suggestions', label: 'Referenda Suggestions', requiresAuth: true },
    { id: 'referenda', label: 'Referenda', requiresAuth: true },
    { id: 'elections', label: 'Elections', requiresAuth: true },
    { id: 'login', label: 'Login', requiresAuth: false },
    { id: 'register', label: 'Register', requiresAuth: false }
];

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
});

function initializeApp() {
    // Check if user is logged in (in a real app, this would check a token)
    checkUserStatus();
    
    // Set up event listeners
    toggleChatBtn.addEventListener('click', toggleChat);
    minimizeChatBtn.addEventListener('click', toggleChat);
    
    // Set up chat message listener
    chatService.onMessage((data) => {
        displayChatMessage(data);
    });
    
    // Render initial UI
    renderNavigation();
    renderUserControls();
    loadTabContent(activeTab);
}

function checkUserStatus() {
    // In a real app, this would check for a valid session/token
    // For now, we'll use localStorage to simulate login state
    const user = localStorage.getItem('magicianUser');
    if (user) {
        currentUser = JSON.parse(user);
    }
}

function renderNavigation() {
    mainNav.innerHTML = '';
    
    tabs.forEach(tab => {
        // Only show auth-required tabs if user is logged in
        // Only show non-auth tabs if user is not logged in
        if ((tab.requiresAuth && currentUser) || (!tab.requiresAuth && !currentUser)) {
            const tabButton = document.createElement('button');
            tabButton.className = `nav-tab ${activeTab === tab.id ? 'active' : ''}`;
            tabButton.textContent = tab.label;
            tabButton.dataset.tab = tab.id;
            tabButton.addEventListener('click', () => switchTab(tab.id));
            mainNav.appendChild(tabButton);
        }
    });
}

function renderUserControls() {
    userControls.innerHTML = '';
    
    if (currentUser) {
        const welcomeText = document.createElement('span');
        welcomeText.textContent = `Welcome, ${currentUser.username}!`;
        userControls.appendChild(welcomeText);
        
        const logoutBtn = document.createElement('button');
        logoutBtn.textContent = 'Logout';
        logoutBtn.addEventListener('click', logout);
        userControls.appendChild(logoutBtn);
    } else {
        // No additional controls needed when logged out
        // Login/Register tabs will be visible instead
    }
}

function switchTab(tabId) {
    activeTab = tabId;
    renderNavigation();
    loadTabContent(tabId);
}

function loadTabContent(tabId) {
    mainContent.innerHTML = '';
    
    const tabContent = document.createElement('div');
    tabContent.className = 'tab-content active';
    tabContent.id = `${tabId}-content`;
    
    switch(tabId) {
        case 'newsfeed':
            tabContent.innerHTML = '<h2>Newsfeed</h2><p>Latest updates from the magician community.</p>';
            break;
            
        case 'booking-leads':
            tabContent.innerHTML = `
                <h2>Booking Leads</h2>
                <form id="booking-lead-form">
                    <input type="text" id="lead-title" placeholder="Lead Title" required>
                    <textarea id="lead-description" placeholder="Description" required></textarea>
                    <input type="text" id="lead-contact" placeholder="Contact Information" required>
                    <button type="submit">Post Lead</button>
                </form>
                <div id="leads-list">
                    <h3>Recent Leads</h3>
                    <!-- Leads will be populated here -->
                </div>
            `;
            break;
            
        case 'referenda-suggestions':
            tabContent.innerHTML = `
                <h2>Referenda Suggestions</h2>
                <form id="referendum-suggestion-form">
                    <input type="text" id="suggestion-title" placeholder="Suggestion Title" required>
                    <textarea id="suggestion-description" placeholder="Description" required></textarea>
                    <button type="submit">Submit Suggestion</button>
                </form>
                <div id="suggestions-list">
                    <h3>Current Suggestions</h3>
                    <!-- Suggestions will be populated here -->
                </div>
            `;
            break;
            
        case 'referenda':
            tabContent.innerHTML = `
                <h2>Active Referenda</h2>
                <div id="referenda-list">
                    <h3>Current Referenda</h3>
                    <!-- Referenda will be populated here -->
                </div>
            `;
            break;
            
        case 'elections':
            tabContent.innerHTML = `
                <h2>Admin Elections</h2>
                <p>Vote for who should be administrators. The two most popular users are currently the admins.</p>
                <div id="elections-list">
                    <!-- Election items will be populated here -->
                </div>
            `;
            break;
            
        case 'login':
            tabContent.innerHTML = `
                <h2>Login</h2>
                <form id="login-form">
                    <input type="text" id="login-username" placeholder="Username" required>
                    <input type="password" id="login-password" placeholder="Password" required>
                    <button type="submit">Login</button>
                </form>
            `;
            document.getElementById('login-form').addEventListener('submit', handleLogin);
            break;
            
        case 'register':
            tabContent.innerHTML = `
                <h2>Register</h2>
                <form id="register-form">
                    <input type="text" id="register-username" placeholder="Username" required>
                    <input type="password" id="register-password" placeholder="Password" required>
                    <input type="email" id="register-email" placeholder="Email" required>
                    <button type="submit">Register</button>
                </form>
            `;
            document.getElementById('register-form').addEventListener('submit', handleRegister);
            break;
            
        default:
            tabContent.innerHTML = '<h2>Content not found</h2>';
    }
    
    mainContent.appendChild(tabContent);
}

function handleLogin(e) {
    e.preventDefault();
    // In a real app, this would make an API call to authenticate
    const username = document.getElementById('login-username').value;
    const password = document.getElementById('login-password').value;
    
    // Simulate login
    currentUser = {
        id: Date.now(),
        username: username,
        email: `${username}@magician.net`
    };
    
    localStorage.setItem('magicianUser', JSON.stringify(currentUser));
    renderNavigation();
    renderUserControls();
    switchTab('newsfeed');
}

function handleRegister(e) {
    e.preventDefault();
    // In a real app, this would make an API call to register the user
    const username = document.getElementById('register-username').value;
    const password = document.getElementById('register-password').value;
    const email = document.getElementById('register-email').value;
    
    // Simulate registration
    currentUser = {
        id: Date.now(),
        username: username,
        email: email
    };
    
    localStorage.setItem('magicianUser', JSON.stringify(currentUser));
    renderNavigation();
    renderUserControls();
    switchTab('newsfeed');
}

function logout() {
    currentUser = null;
    localStorage.removeItem('magicianUser');
    renderNavigation();
    renderUserControls();
    switchTab('login');
}

function toggleChat() {
    chatMinimized = !chatMinimized;
    if (chatMinimized) {
        chatContainer.classList.add('chat-hidden');
        toggleChatBtn.classList.remove('hidden');
    } else {
        chatContainer.classList.remove('chat-hidden');
        toggleChatBtn.classList.add('hidden');
    }
}

// Initialize Socket.IO connection
// In a real app, this would connect to your server
const socket = io();

// For now, we'll simulate some chat functionality
document.getElementById('send-message').addEventListener('click', () => {
    const input = document.getElementById('chat-input');
    if (input.value.trim() !== '') {
        // In a real app, this would emit to the server
        // socket.emit('chat message', input.value);
        input.value = '';
    }
});