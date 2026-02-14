# Deployment Status - Movie Rating App

## ✅ Deployment Successful!

### Backend (Server)
**Status**: ✅ Deployed  
**Production URL**: https://movie-rating-backend-ruddy.vercel.app  
**Vercel Project**: movie-rating-backend  

### Frontend (React App) 
**Status**: ⚠️ Needs Environment Variables  
**Vercel Project**: movie-rating-frontend  
**Build Status**: Ready (builds locally)

---

## 🔧 Required Configuration

### Step 1: Set Up MongoDB Atlas (Required for Backend)

Your backend is deployed but needs a MongoDB database. Since Vercel can't connect to localhost, you need MongoDB Atlas:

1. **Create MongoDB Atlas Account**
   - Go to https://www.mongodb.com/cloud/atlas
   - Sign up for free tier
   - Create a new cluster

2. **Get Connection String**
   - Click "Connect" on your cluster
   - Choose "Connect your application"
   - Copy the connection string (looks like):
     ```
     mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/MovieMania
     ```

3. **Add to Vercel Backend**
   ```bash
   cd server
   vercel env add MONGODB_URI production
   # Paste your MongoDB Atlas connection string when prompted
   
   # Redeploy backend
   vercel --prod
   ```

### Step 2: Configure Backend Environment Variables

```bash
cd server

# Add NODE_ENV
vercel env add NODE_ENV production
# Enter: production

# Add FRONTEND_URL (after frontend is deployed)
vercel env add FRONTEND_URL production
# Enter: https://movie-rating-frontend-xxxx.vercel.app

# Redeploy
vercel --prod
```

### Step 3: Configure Frontend Environment Variables

```bash
cd ../Fronted

# Add TMDB API Key
vercel env add REACT_APP_API_KEY production
# Enter: 2ab0cc3b6a60d9ac8239bca7a836ddb6

# Add Backend API URL
vercel env add REACT_APP_API_BASE_URL production
# Enter: https://movie-rating-backend-ruddy.vercel.app

# Deploy frontend
vercel --prod
```

### Step 4: Update Backend CORS

After getting the frontend URL, update backend to allow it:

```bash
cd server
vercel env add FRONTEND_URL production
# Enter your frontend URL

vercel --prod
```

---

## 📝 Quick Deploy Commands

### Deploy Backend
```bash
cd "/Users/chavdasamarth/Desktop/Projects/online-movie-rating copy/server"
vercel --prod
```

### Deploy Frontend
```bash
cd "/Users/chavdasamarth/Desktop/Projects/online-movie-rating copy/Fronted"
vercel --prod
```

---

## 🔗 Access Your Vercel Dashboard

1. **Backend**: https://vercel.com/chavda-samarths-projects/movie-rating-backend
2. **Frontend**: https://vercel.com/chavda-samarths-projects/movie-rating-frontend

You can manage environment variables, view logs, and see deployments from the dashboard.

---

## ⚡ Quick Setup (Copy-Paste Commands)

```bash
# 1. Configure backend with MongoDB Atlas URI
cd "/Users/chavdasamarth/Desktop/Projects/online-movie-rating copy/server"
# You'll need to manually add MONGODB_URI via dashboard or CLI

# 2. Deploy backend
vercel --prod

# 3. Configure frontend environment variables
cd "/Users/chavdasamarth/Desktop/Projects/online-movie-rating copy/Fronted"
# Add env vars via Vercel dashboard

# 4. Deploy frontend
vercel --prod
```

---

## 📱 What's Already Done

✅ Backend deployed to Vercel  
✅ Frontend configured for Vercel  
✅ vercel.json files created  
✅ .npmrc added for legacy peer deps  
✅ API configuration updated to use environment variables  
✅ CORS configured for production  

## ⏭️ Next Steps

1. **Set up MongoDB Atlas** (required!)
2. **Add environment variables** via Vercel dashboard or CLI
3. **Redeploy both apps** after adding variables
4. **Test your live app!**

---

## 🐛 Troubleshooting

### Backend shows "Cannot connect to database"
→ Add MongoDB Atlas URI to environment variables

### Frontend can't reach backend
→ Add REACT_APP_API_BASE_URL environment variable pointing to backend URL

### CORS errors
→ Add FRONTEND_URL environment variable to backend with your frontend URL

---

## 📞 Vercel CLI Help

```bash
# View environment variables
vercel env ls

# View deployment logs
vercel logs <deployment-url>

# Pull environment variables locally
vercel env pull

# Remove deployment
vercel remove <deployment-name>
```
