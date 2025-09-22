# Magician's Democratic Social Network

A democratic social network platform for magicians with features for booking leads, referenda, elections, and chat.

> Note: Configure environment variables instead of committing secrets to source control.

## Features

- User registration and authentication with password encryption
- Booking leads posting and browsing
- Referenda suggestion and voting system
- Admin elections with open voting
- Real-time chat using Socket.IO with separate tabs for each referendum
- Email notifications using Nodemailer
- Supabase SQL database for data storage
- Responsive design that works on desktop and mobile

## Prerequisites

- Node.js (v14 or higher)
- A Supabase account
- Email account for sending notifications

## Setup

1. Clone the repository
2. Install dependencies:
   ```
   npm install
   ```
3. Create a `.env` file based on `.env.example`:
   ```
   cp .env.example .env
   ```
4. Fill in your Supabase credentials and email configuration in the `.env` file
5. Start the server:
   ```
   npm start
   ```
   or for development:
   ```
   npm run dev
   ```

## Environment Variables

The server reads configuration from environment variables:

- `PORT` – Port for the HTTP server (Render sets this automatically)
- `SUPABASE_URL` – Your Supabase project URL
- `SUPABASE_KEY` – Your Supabase service role or anon key
- `EMAIL_USER` – SMTP username (e.g., Gmail address)
- `EMAIL_PASS` – SMTP password or app password

Create `.env` locally and set these values. Do not commit real secrets.

## Database Schema

The application expects the following tables in your Supabase database:

1. `users` - Stores user information
2. `booking_leads` - Stores booking lead posts
3. `referendum_suggestions` - Stores referendum suggestions
4. `referenda` - Stores active referenda
5. `referendum_votes` - Stores votes on referenda
6. `election_votes` - Stores votes in admin elections

## Functionality

### Authentication
- Users can register and log in securely
- Passwords are encrypted using bcrypt
- Only logged-in users can access most features

### Booking Leads
- Users can post booking leads with contact information
- Email notifications are sent when new leads are posted

### Referenda System
- Users can suggest referenda (5% quorum needed)
- Approved referenda (2/3 threshold) become active
- Open voting where names of voters are displayed
- Referenda and suggestions older than 2 weeks are automatically deleted

### Elections
- Users can vote for administrators
- The two most popular users are the current admins
- Admin status can change instantly based on votes

### Chat System
- Minimizable chat interface using Socket.IO
- Separate chat tabs for discussion about each referendum
- Real-time messaging

### Admin Features
- Admins can delete any post, referenda, messages, or block users
- Regular users can only delete their own content

## Security
- Password encryption with bcrypt
- Proper session management
- Input validation on server-side

## Technologies Used
- Node.js with Express
- Supabase SQL database
- Socket.IO for real-time chat
- Nodemailer for email notifications
- Vanilla JavaScript for frontend
- CSS3 for styling