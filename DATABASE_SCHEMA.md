# Database Schema

This document describes the database schema for the Magician's Democratic Social Network.

## Tables

### users
Stores user information for registration and authentication.

```sql
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  username VARCHAR(50) UNIQUE NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(100) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  is_admin BOOLEAN DEFAULT FALSE
);
```

### booking_leads
Stores booking lead posts made by users.

```sql
CREATE TABLE booking_leads (
  id SERIAL PRIMARY KEY,
  title VARCHAR(200) NOT NULL,
  description TEXT NOT NULL,
  contact TEXT NOT NULL,
  user_id INTEGER REFERENCES users(id),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### referendum_suggestions
Stores referendum suggestions made by users.

```sql
CREATE TABLE referendum_suggestions (
  id SERIAL PRIMARY KEY,
  title VARCHAR(200) NOT NULL,
  description TEXT NOT NULL,
  user_id INTEGER REFERENCES users(id),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### referenda
Stores active referenda that have reached the quorum threshold.

```sql
CREATE TABLE referenda (
  id SERIAL PRIMARY KEY,
  title VARCHAR(200) NOT NULL,
  description TEXT NOT NULL,
  user_id INTEGER REFERENCES users(id),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  is_approved BOOLEAN DEFAULT FALSE
);
```

### referendum_votes
Stores votes on referenda.

```sql
CREATE TABLE referendum_votes (
  id SERIAL PRIMARY KEY,
  referendum_id INTEGER REFERENCES referenda(id),
  user_id INTEGER REFERENCES users(id),
  vote BOOLEAN NOT NULL, -- true for yes, false for no
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(referendum_id, user_id)
);
```

### election_votes
Stores votes in admin elections.

```sql
CREATE TABLE election_votes (
  id SERIAL PRIMARY KEY,
  candidate_id INTEGER REFERENCES users(id),
  user_id INTEGER REFERENCES users(id),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(candidate_id, user_id)
);
```

### chat_messages
Stores chat messages for referendum discussions.

```sql
CREATE TABLE chat_messages (
  id SERIAL PRIMARY KEY,
  referendum_id INTEGER REFERENCES referenda(id),
  user_id INTEGER REFERENCES users(id),
  message TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## Relationships

- Users can post multiple booking leads
- Users can suggest multiple referenda
- Users can vote on multiple referenda (but only once per referendum)
- Users can vote for multiple candidates in elections (but only once per candidate)
- Users can send multiple chat messages
- Each referendum can have multiple votes
- Each candidate can have multiple votes in elections
- Each referendum can have multiple chat messages