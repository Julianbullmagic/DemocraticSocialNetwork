// server.js - Main server file for Magician's Democratic Network
require('dotenv').config();
const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const bcrypt = require('bcryptjs');
const nodemailer = require('nodemailer');
const { createClient } = require('@supabase/supabase-js');

const app = express();
const server = http.createServer(app);
const io = socketIo(server);

// Middleware
app.use(express.json());
app.use(express.static('public'));
app.use('/src', express.static('src'));

// Supabase setup
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;
const supabase = createClient(supabaseUrl, supabaseKey);

// Nodemailer setup
const transporter = nodemailer.createTransport({
  service: 'gmail', // You can change this based on your email provider
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

// Serve the main HTML file
app.get('/', (req, res) => {
  res.sendFile(__dirname + '/index.html');
});

// User registration endpoint
app.post('/api/register', async (req, res) => {
  try {
    const { username, email, password } = req.body;
    
    // Hash the password
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);
    
    // Save user to Supabase
    const { data, error } = await supabase
      .from('users')
      .insert([
        { username, email, password: hashedPassword }
      ])
      .select();
    
    if (error) throw error;
    
    res.status(201).json({ message: 'User registered successfully', user: data[0] });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// User login endpoint
app.post('/api/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    
    // Find user in Supabase
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('username', username)
      .single();
    
    if (error) throw error;
    if (!data) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    
    // Check password
    const isValidPassword = await bcrypt.compare(password, data.password);
    if (!isValidPassword) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    
    // Remove password from response
    const { password: _, ...userWithoutPassword } = data;
    
    res.json({ message: 'Login successful', user: userWithoutPassword });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create booking lead
app.post('/api/leads', async (req, res) => {
  try {
    const { title, description, contact, userId } = req.body;
    
    // Save lead to Supabase
    const { data, error } = await supabase
      .from('booking_leads')
      .insert([
        { title, description, contact, user_id: userId }
      ])
      .select();
    
    if (error) throw error;
    
    // Send email notifications
    sendEmailNotifications('New Booking Lead Posted', `A new booking lead has been posted: ${title}`);
    
    res.status(201).json({ message: 'Lead created successfully', lead: data[0] });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create referendum suggestion
app.post('/api/referendum-suggestions', async (req, res) => {
  try {
    const { title, description, userId } = req.body;
    
    // Save suggestion to Supabase
    const { data, error } = await supabase
      .from('referendum_suggestions')
      .insert([
        { title, description, user_id: userId }
      ])
      .select();
    
    if (error) throw error;
    
    res.status(201).json({ message: 'Suggestion created successfully', suggestion: data[0] });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create referendum
app.post('/api/referenda', async (req, res) => {
  try {
    const { title, description, userId } = req.body;
    
    // Save referendum to Supabase
    const { data, error } = await supabase
      .from('referenda')
      .insert([
        { title, description, user_id: userId }
      ])
      .select();
    
    if (error) throw error;
    
    // Send email notifications
    sendEmailNotifications('New Referendum Created', `A new referendum has been created: ${title}`);
    
    res.status(201).json({ message: 'Referendum created successfully', referendum: data[0] });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Vote on referendum
app.post('/api/referenda/:id/vote', async (req, res) => {
  try {
    const { id } = req.params;
    const { userId, vote } = req.body; // vote: true for yes, false for no
    
    // Save vote to Supabase
    const { data, error } = await supabase
      .from('referendum_votes')
      .insert([
        { referendum_id: id, user_id: userId, vote }
      ])
      .select();
    
    if (error) throw error;
    
    res.status(201).json({ message: 'Vote recorded successfully', vote: data[0] });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Vote in election
app.post('/api/elections/vote', async (req, res) => {
  try {
    const { candidateId, userId } = req.body;
    
    // Save vote to Supabase
    const { data, error } = await supabase
      .from('election_votes')
      .insert([
        { candidate_id: candidateId, user_id: userId }
      ])
      .select();
    
    if (error) throw error;
    
    res.status(201).json({ message: 'Vote recorded successfully', vote: data[0] });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete old referenda and suggestions (older than 2 weeks)
async function cleanupOldItems() {
  try {
    const twoWeeksAgo = new Date();
    twoWeeksAgo.setDate(twoWeeksAgo.getDate() - 14);
    
    // Delete old referendum suggestions
    await supabase
      .from('referendum_suggestions')
      .delete()
      .lt('created_at', twoWeeksAgo.toISOString());
    
    // Delete old referenda
    await supabase
      .from('referenda')
      .delete()
      .lt('created_at', twoWeeksAgo.toISOString());
  } catch (error) {
    console.error('Error cleaning up old items:', error.message);
  }
}

// Send email notifications
async function sendEmailNotifications(subject, message) {
  try {
    // Get all users
    const { data: users, error } = await supabase
      .from('users')
      .select('email');
    
    if (error) throw error;
    
    // Send email to all users
    const emails = users.map(user => user.email);
    
    // In a real app, you would send emails here
    // For now, we'll just log the attempt
    console.log(`Would send email to: ${emails.join(', ')}`);
    console.log(`Subject: ${subject}`);
    console.log(`Message: ${message}`);
    
    // Uncomment the following block to actually send emails
    /*
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: emails,
      subject: subject,
      text: message
    });
    */
  } catch (error) {
    console.error('Error sending email notifications:', error.message);
  }
}

// Run cleanup every day
setInterval(cleanupOldItems, 24 * 60 * 60 * 1000);

// Socket.io connection handling
io.on('connection', (socket) => {
  console.log('A user connected:', socket.id);
  
  socket.on('join referendum chat', (referendumId) => {
    socket.join(`referendum-${referendumId}`);
  });
  
  socket.on('chat message', (data) => {
    const { referendumId, message, userId, username } = data;
    io.to(`referendum-${referendumId}`).emit('chat message', {
      message,
      userId,
      username,
      timestamp: new Date()
    });
  });
  
  socket.on('disconnect', () => {
    console.log('A user disconnected:', socket.id);
  });
});

// Start server
const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});