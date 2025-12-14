# MiniGram - Instagram Clone

A minimal Instagram-style social media application built with Node.js, Express, MongoDB, and Next.js.

## Features

- **User Authentication**: Sign up, login with JWT tokens
- **Posts**: Create, view, and delete posts with images and captions
- **Likes**: Like and unlike posts
- **Comments**: Add comments to posts
- **Follow System**: Follow and unfollow users
- **User Profiles**: View user profiles with follower/following counts
- **Feed**: Personalized feed showing posts from followed users

## Tech Stack

**Backend:**
- Node.js + Express
- MongoDB + Mongoose
- JWT Authentication
- bcryptjs for password hashing

**Frontend:**
- Next.js 14
- React 18
- Tailwind CSS
- TypeScript

## Project Structure

```
Instagram-mini-clone/
├── server/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── userController.js
│   │   └── postController.js
│   ├── middleware/
│   │   └── auth.js
│   ├── models/
│   │   ├── User.js
│   │   └── Post.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── users.js
│   │   └── posts.js
│   ├── .env
│   ├── package.json
│   └── server.js
│
└── client/
    ├── src/
    │   ├── components/
    │   │   └── Layout.tsx
    │   ├── context/
    │   │   └── AuthContext.tsx
    │   ├── pages/
    │   │   ├── _app.tsx
    │   │   ├── index.tsx
    │   │   ├── login.tsx
    │   │   ├── register.tsx
    │   │   ├── create.tsx
    │   │   ├── profile/[id].tsx
    │   │   └── post/[id].tsx
    │   ├── styles/
    │   │   └── globals.css
    │   └── utils/
    │       └── api.ts
    ├── package.json
    ├── tsconfig.json
    ├── tailwind.config.js
    ├── postcss.config.js
    └── next.config.js
```

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (running locally or MongoDB Atlas connection string)
- npm or yarn

### Backend Setup

1. Navigate to the server directory:
```bash
cd server
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables in `.env`:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/instagram-clone
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRE=30d
NODE_ENV=development
```

4. Start MongoDB (if running locally):
```bash
mongod
```

5. Start the backend server:
```bash
npm run server
```

The API will be available at `http://localhost:5000`

### Frontend Setup

1. Navigate to the client directory:
```bash
cd client
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will be available at `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

### Users
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID
- `PUT /api/users/follow/:id` - Follow a user (protected)
- `PUT /api/users/unfollow/:id` - Unfollow a user (protected)

### Posts
- `POST /api/posts` - Create a post (protected)
- `GET /api/posts/feed/feed` - Get user feed (protected)
- `GET /api/posts/user/:userId` - Get user's posts
- `GET /api/posts/:id` - Get post by ID
- `DELETE /api/posts/:id` - Delete post (protected)
- `PUT /api/posts/like/:id` - Like a post (protected)
- `PUT /api/posts/unlike/:id` - Unlike a post (protected)
- `POST /api/posts/comment/:id` - Add comment (protected)
- `DELETE /api/posts/comment/:id/:comment_id` - Delete comment (protected)

## Sample API Requests

### Register
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "john_doe",
    "email": "john@example.com",
    "password": "password123"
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

### Create Post
```bash
curl -X POST http://localhost:5000/api/posts \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "image": "https://example.com/image.jpg",
    "caption": "Beautiful sunset!"
  }'
```

### Like a Post
```bash
curl -X PUT http://localhost:5000/api/posts/like/POST_ID \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### Follow a User
```bash
curl -X PUT http://localhost:5000/api/users/follow/USER_ID \
  -H "Authorization: Bearer YOUR_TOKEN"
```

## Running Both Servers

Open two terminal windows:

**Terminal 1 - Backend:**
```bash
cd server
npm run server
```

**Terminal 2 - Frontend:**
```bash
cd client
npm run dev
```

Then open `http://localhost:3000` in your browser.

## Key Features Implemented

✅ User authentication with JWT
✅ Password hashing with bcrypt
✅ Follow/Unfollow system
✅ Post creation with image URLs
✅ Like/Unlike functionality
✅ Comments on posts
✅ User profiles with stats
✅ Personalized feed
✅ Responsive design with Tailwind CSS
✅ Clean, minimal UI

## Notes

- Tokens are stored in localStorage on the frontend
- All protected routes require a valid JWT token in the Authorization header
- Images are stored as URLs (not uploaded to server)
- MongoDB should be running before starting the backend
- The JWT secret in `.env` should be changed for production

## License

MIT
