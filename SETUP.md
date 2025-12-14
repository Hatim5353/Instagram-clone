# Quick Setup Guide

## Step 1: Install Backend Dependencies

```bash
cd server
npm install
```

## Step 2: Start MongoDB

Make sure MongoDB is running. If you have it installed locally:
```bash
mongod
```

Or use MongoDB Atlas by updating the `MONGODB_URI` in `server/.env`

## Step 3: Start Backend Server

```bash
npm run server
```

You should see: `Server running on port 5000`

## Step 4: Install Frontend Dependencies (in a new terminal)

```bash
cd client
npm install
```

## Step 5: Start Frontend Server

```bash
npm run dev
```

You should see: `ready - started server on 0.0.0.0:3000`

## Step 6: Open in Browser

Navigate to `http://localhost:3000`

## Testing the App

1. **Register**: Click "Register" and create a new account
2. **Login**: Use your credentials to login
3. **Create Post**: Click "Create" and add a post with an image URL
4. **Like/Comment**: Interact with posts on the feed
5. **Follow Users**: Visit profiles and follow other users
6. **View Feed**: Your feed shows posts from users you follow

## Troubleshooting

**Backend won't start:**
- Make sure MongoDB is running
- Check that port 5000 is not in use
- Verify `.env` file exists with correct settings

**Frontend won't start:**
- Delete `node_modules` and `.next` folder, then run `npm install` again
- Make sure port 3000 is not in use
- Check that backend is running at `http://localhost:5000`

**API errors:**
- Check browser console (F12) for error messages
- Verify backend is running
- Check that tokens are being stored in localStorage

## File Structure Created

```
Backend:
✅ server/.env
✅ server/package.json
✅ server/server.js
✅ server/config/db.js
✅ server/middleware/auth.js
✅ server/models/User.js
✅ server/models/Post.js
✅ server/controllers/authController.js
✅ server/controllers/userController.js
✅ server/controllers/postController.js
✅ server/routes/auth.js
✅ server/routes/users.js
✅ server/routes/posts.js

Frontend:
✅ client/package.json
✅ client/tsconfig.json
✅ client/next.config.js
✅ client/tailwind.config.js
✅ client/postcss.config.js
✅ client/src/styles/globals.css
✅ client/src/context/AuthContext.tsx
✅ client/src/utils/api.ts
✅ client/src/components/Layout.tsx
✅ client/src/pages/_app.tsx
✅ client/src/pages/index.tsx
✅ client/src/pages/login.tsx
✅ client/src/pages/register.tsx
✅ client/src/pages/create.tsx
✅ client/src/pages/profile/[id].tsx
✅ client/src/pages/post/[id].tsx
```

All files are ready to use!
