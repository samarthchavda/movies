# Vercel Deployment Guide

## Prerequisites
Before deploying, you'll need:
1. **MongoDB Atlas account** (since Vercel can't connect to localhost MongoDB)
   - Go to https://www.mongodb.com/cloud/atlas
   - Create a free cluster
   - Get your connection string

2. **Vercel account**
   - You're already logged in via CLI

## Backend Deployment Steps

### 1. Set up MongoDB Atlas
```bash
# Get your MongoDB Atlas connection string (looks like):
# mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/MovieMania
```

### 2. Deploy Backend
```bash
cd server
vercel --prod
```

When prompted:
- **Set up and deploy?** → Yes
- **Which scope?** → Choose your account
- **Link to existing project?** → No
- **Project name?** → `movie-rating-backend` (or any lowercase name)
- **Code directory?** → `./` (current directory)
- **Want to override settings?** → No

### 3. Add Environment Variables to Backend
After deployment, add environment variables:
```bash
vercel env add MONGODB_URI production
# Enter your MongoDB Atlas connection string when prompted

vercel env add NODE_ENV production
# Enter: production

vercel env add FRONTEND_URL production
# Enter your frontend URL after deploying (we'll get this next)
```

Then redeploy:
```bash
vercel --prod
```

## Frontend Deployment Steps

### 1. Deploy Frontend
```bash
cd ../Fronted
vercel --prod
```

When prompted:
- **Set up and deploy?** → Yes
- **Which scope?** → Choose your account
- **Link to existing project?** → No
- **Project name?** → `movie-rating-frontend` (or any lowercase name)
- **Code directory?** → `./` (current directory)
- **Want to override settings?** → No

### 2. Add Environment Variables to Frontend
```bash
vercel env add REACT_APP_API_KEY production
# Enter: 2ab0cc3b6a60d9ac8239bca7a836ddb6

vercel env add REACT_APP_API_BASE_URL production
# Enter your backend URL from step Backend-2
```

Then redeploy:
```bash
vercel --prod
```

## Update Backend CORS
After getting your frontend URL, update the backend environment variable:
```bash
cd ../server
vercel env add FRONTEND_URL production
# Enter your frontend URL

vercel --prod
```

## Verification
Your apps will be available at:
- Backend: `https://movie-rating-backend-xxxx.vercel.app`
- Frontend: `https://movie-rating-frontend-xxxx.vercel.app`

## Important Notes
- All environment variables are now configured to use `process.env`
- CORS is configured to accept both localhost and production URLs
- MongoDB connection string must be from MongoDB Atlas (not localhost)
