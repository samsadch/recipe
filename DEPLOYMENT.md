# 🚀 Deployment Guide - Recipe App

## Quick Start: Deploy to Render.com (FREE)

Your app is now ready to deploy! Follow these steps to get your recipe app live on the internet for free.

---

## ✅ Pre-Deployment Checklist

Your app has been configured with:
- ✅ Node.js version requirement (>=18.0.0) in package.json
- ✅ Health check endpoint at `/health`
- ✅ Render.yaml configuration file
- ✅ PORT environment variable support
- ✅ Database auto-initialization with seed data

---

## 📋 Step-by-Step Deployment Instructions

### Step 1: Push Your Code to GitHub

1. **Initialize Git** (if not already done):
   ```bash
   cd /Users/samsad.chalil/Desktop/hackathon/new/node-recipe-app
   git init
   git add .
   git commit -m "Initial commit - ready for deployment"
   ```

2. **Create a GitHub repository**:
   - Go to https://github.com/new
   - Repository name: `node-recipe-app` (or any name you prefer)
   - Make it **Public** (required for free tier)
   - Don't initialize with README (you already have files)
   - Click "Create repository"

3. **Push your code**:
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/node-recipe-app.git
   git branch -M main
   git push -u origin main
   ```
   Replace `YOUR_USERNAME` with your GitHub username.

---

### Step 2: Deploy on Render.com

1. **Create a Render account**:
   - Go to https://render.com
   - Click "Get Started"
   - Sign up using your GitHub account (easiest option)
   - Email: samsadch@gmail.com

2. **Create a new Web Service**:
   - From the Render dashboard, click "New +" → "Web Service"
   - Click "Connect" next to your GitHub repository `node-recipe-app`
   - If you don't see it, click "Configure account" to grant Render access to your repos

3. **Configure the service**:
   ```
   Name:              recipe-app (or your preferred name)
   Region:            Choose closest to you (e.g., Oregon USA, Frankfurt EU)
   Branch:            main
   Runtime:           Node
   Build Command:     npm install
   Start Command:     npm start
   Instance Type:     Free
   ```

4. **Advanced settings** (optional):
   - Auto-Deploy: **Yes** (recommended - auto-deploys on git push)
   - Health Check Path: `/health`

5. **Click "Create Web Service"**

6. **Wait for deployment** (2-5 minutes):
   - You'll see build logs in real-time
   - Once complete, you'll see "Live ✓" in green
   - Your app URL will be: `https://recipe-app-XXXX.onrender.com`

---

### Step 3: Test Your Deployed App

1. **Open your app**: Click the URL in Render dashboard
2. **Test functionality**:
   - Home page loads ✓
   - Navigate to "View Recipes" - should show 10+ seed recipes ✓
   - Click on a recipe to view details ✓
   - Create a new recipe ✓
   - Edit an existing recipe ✓
   - Delete a recipe ✓

---

## ⚠️ Important: Database Behavior on Free Tier

**Your SQLite database resets on every deploy/restart**. This is normal for file-based databases on Render's free tier because:
- Render uses ephemeral storage (files don't persist between deploys)
- Good news: Your seed data **automatically recreates 10 demo recipes** on each restart
- This is perfect for demos and testing

**If you need persistent data**, see "Option B" below.

---

## 🎯 Deployment Options Comparison

### Option A: Keep SQLite (Current Setup - EASIEST)
✅ **Pros:**
- No code changes needed
- Already configured and ready
- Perfect for demos and testing
- Free forever

❌ **Cons:**
- Data resets when app restarts (every ~15 min of inactivity on free tier)
- Seed recipes recreate automatically

**Best for:** Demos, workshops, portfolio projects

---

### Option B: Upgrade to PostgreSQL (Persistent Data)

If you need data to persist:

1. **On Render dashboard**:
   - Click "New +" → "PostgreSQL"
   - Name: `recipe-db`
   - Plan: **Free**
   - Click "Create Database"
   - Copy the "Internal Database URL"

2. **Update your app** (I can help with this):
   - Install `pg` package: `npm install pg`
   - Update `src/database/connection.js` to use PostgreSQL
   - Update schema.sql for PostgreSQL syntax
   - Update seed data logic

3. **Add environment variable in Render**:
   - Go to your web service → Environment
   - Add: `DATABASE_URL` = (paste the Internal Database URL)
   - Click "Save Changes"

**Would you like me to implement PostgreSQL support?** Just ask!

---

## 🌐 Custom Domain (Optional)

After deployment, you can add a custom domain:

1. Go to your Render web service → Settings → Custom Domain
2. Add your domain (e.g., `myrecipes.com`)
3. Update your domain's DNS records as instructed
4. Render provides free SSL/HTTPS automatically

---

## 🔄 Continuous Deployment

With Auto-Deploy enabled (recommended):
1. Make changes to your code locally
2. Commit and push to GitHub:
   ```bash
   git add .
   git commit -m "Updated recipe card styling"
   git push
   ```
3. Render automatically detects the push and redeploys (2-3 minutes)

---

## 📊 Monitoring Your App

**Check health status:**
- Visit: `https://your-app.onrender.com/health`
- Should return: `{"status":"ok","timestamp":"..."}`

**View logs:**
- Render Dashboard → Your service → Logs tab
- Real-time logs show all server activity

**Free tier limitations:**
- App sleeps after 15 minutes of inactivity
- First request after sleep takes ~30 seconds to wake up
- 750 hours/month of runtime (enough for always-on if it's your only service)

---

## 🆘 Troubleshooting

### Problem: Build fails with "Cannot find module"
**Solution:** Ensure all dependencies are in package.json, then push again

### Problem: App crashes on startup
**Solution:** Check logs in Render dashboard. Usually caused by:
- Missing dependencies
- Database connection issues
- Port configuration (ensure using `process.env.PORT`)

### Problem: Routes return 404
**Solution:** Ensure your start command is `npm start` not `node server.js`

### Problem: "This site can't be reached"
**Solution:** App is sleeping (free tier). Wait 30 seconds and refresh.

---

## 💡 Alternative Free Platforms

If you want to try other platforms:

### Railway.app
- Similar to Render
- $5 free credit/month (good for ~1 month)
- Deploy: https://railway.app → New Project → Deploy from GitHub

### Fly.io
- 3 small VMs free forever
- Can use persistent volumes with SQLite
- More complex setup (requires Dockerfile)

### Vercel/Netlify
- ❌ Not suitable - they're for static sites/serverless, not traditional Node.js servers

---

## 🎉 Next Steps

1. Share your live URL! `https://your-app.onrender.com`
2. Add it to your portfolio or resume
3. Continue developing - changes auto-deploy on git push
4. Consider adding features:
   - User authentication
   - Image uploads for recipes
   - Recipe categories/tags
   - Search functionality

---

## 📞 Support

- Render Docs: https://render.com/docs
- Your email: samsadch@gmail.com
- GitHub Issues: Create issues in your repository

---

## 📝 Summary

**Your deployment URL will be:** `https://recipe-app-XXXX.onrender.com` (Render assigns the XXXX)

**Time to deploy:** ~10 minutes total
**Cost:** $0 (FREE tier)
**Auto-updates:** Yes (on git push)

Happy deploying! 🚀
