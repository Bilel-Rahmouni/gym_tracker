# Aimify Server

A complete MERN (MongoDB, Express.js, React Native, Node.js) server for the Aimify social media application.

## Features

- **User Authentication**: JWT-based authentication with registration and login
- **User Management**: Profile management, following/unfollowing users
- **Social Posts**: Create, read, update, delete posts with media support
- **Interactions**: Like/unlike posts, add/remove comments
- **Feed System**: Personalized feed based on followed users
- **Search & Filtering**: Search users and posts with pagination
- **Security**: Password hashing, input validation, CORS protection

## Tech Stack

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **express-validator** - Input validation
- **helmet** - Security headers
- **cors** - Cross-origin resource sharing

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

## Installation

1. **Clone the repository and navigate to the server directory:**
   ```bash
   cd aimify_server
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   ```bash
   cp env.example .env
   ```
   
   Edit the `.env` file with your configuration:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/aimify_database
   JWT_SECRET=your_jwt_secret_key_here_change_in_production
   NODE_ENV=development
   ```

4. **Start MongoDB:**
   - Local: Make sure MongoDB is running on your machine
   - Cloud: Use MongoDB Atlas or another cloud provider

5. **Run the server:**
   ```bash
   # Development mode with auto-restart
   npm run dev
   
   # Production mode
   npm start
   ```

The server will start on `http://localhost:5000` (or the port specified in your .env file).

## API Endpoints

### Authentication

| Method | Endpoint | Description | Access |
|--------|----------|-------------|---------|
| POST | `/api/auth/register` | Register a new user | Public |
| POST | `/api/auth/login` | Login user | Public |
| GET | `/api/auth/me` | Get current user profile | Private |
| POST | `/api/auth/refresh` | Refresh JWT token | Private |
| POST | `/api/auth/logout` | Logout user | Private |

### Users

| Method | Endpoint | Description | Access |
|--------|----------|-------------|---------|
| GET | `/api/users` | Get all users (with search & pagination) | Public |
| GET | `/api/users/:id` | Get user by ID | Public |
| PUT | `/api/users/profile` | Update user profile | Private |
| POST | `/api/users/:id/follow` | Follow a user | Private |
| DELETE | `/api/users/:id/follow` | Unfollow a user | Private |
| GET | `/api/users/:id/followers` | Get user's followers | Public |
| GET | `/api/users/:id/following` | Get users that this user is following | Public |

### Posts

| Method | Endpoint | Description | Access |
|--------|----------|-------------|---------|
| POST | `/api/posts` | Create a new post | Private |
| GET | `/api/posts` | Get all posts (with filtering & pagination) | Public |
| GET | `/api/posts/feed` | Get posts from followed users | Private |
| GET | `/api/posts/:id` | Get post by ID | Public |
| PUT | `/api/posts/:id` | Update a post | Private (author only) |
| DELETE | `/api/posts/:id` | Delete a post | Private (author only) |
| POST | `/api/posts/:id/like` | Like a post | Private |
| DELETE | `/api/posts/:id/like` | Unlike a post | Private |
| POST | `/api/posts/:id/comments` | Add a comment to a post | Private |
| DELETE | `/api/posts/:id/comments/:commentId` | Delete a comment | Private (author/comment author) |

### Health Check

| Method | Endpoint | Description | Access |
|--------|----------|-------------|---------|
| GET | `/api/health` | Server health check | Public |

## API Usage Examples

### Register a new user
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "johndoe",
    "email": "john@example.com",
    "password": "password123",
    "firstName": "John",
    "lastName": "Doe"
  }'
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Create a post (with authentication)
```bash
curl -X POST http://localhost:5000/api/posts \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "content": "Hello, world! This is my first post.",
    "tags": ["hello", "first-post"],
    "location": "New York, NY"
  }'
```

### Get posts with pagination
```bash
curl "http://localhost:5000/api/posts?page=1&limit=10&sort=newest"
```

### Follow a user
```bash
curl -X POST http://localhost:5000/api/users/USER_ID/follow \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

## Database Models

### User Model
- `username` (unique, required)
- `email` (unique, required)
- `password` (hashed, required)
- `firstName` (required)
- `lastName` (required)
- `profilePicture` (URL)
- `bio` (text)
- `isActive` (boolean)
- `role` (enum: user, admin, moderator)
- `followers` (array of user IDs)
- `following` (array of user IDs)
- `timestamps`

### Post Model
- `author` (user ID, required)
- `content` (text, required)
- `media` (array of URLs)
- `likes` (array of user IDs)
- `comments` (array of comment objects)
- `tags` (array of strings)
- `location` (string)
- `isPublic` (boolean)
- `isEdited` (boolean)
- `editedAt` (date)
- `viewCount` (number)
- `shareCount` (number)
- `timestamps`

## Security Features

- **Password Hashing**: All passwords are hashed using bcrypt
- **JWT Authentication**: Secure token-based authentication
- **Input Validation**: All inputs are validated using express-validator
- **CORS Protection**: Configured for cross-origin requests
- **Security Headers**: Helmet.js for security headers
- **Rate Limiting**: Built-in protection against abuse
- **Error Handling**: Comprehensive error handling and logging

## Development

### Project Structure
```
aimify_server/
├── models/          # Database models
│   ├── User.js
│   └── Post.js
├── routes/          # API routes
│   ├── auth.js
│   ├── users.js
│   └── posts.js
├── middleware/      # Custom middleware
│   └── auth.js
├── server.js        # Main server file
├── package.json     # Dependencies and scripts
├── env.example      # Environment variables template
└── README.md        # This file
```

### Available Scripts
- `npm start` - Start the server in production mode
- `npm run dev` - Start the server in development mode with auto-restart
- `npm test` - Run tests (to be implemented)

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | 5000 |
| `MONGODB_URI` | MongoDB connection string | mongodb://localhost:27017/aimify_database |
| `JWT_SECRET` | Secret key for JWT tokens | (required) |
| `NODE_ENV` | Environment mode | development |

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the ISC License.

## Support

For support and questions, please open an issue in the repository. 