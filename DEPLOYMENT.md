# 🚀 Deployment Guide - Recipe App

## Quick Start: Deploy to Railway.app (100% FREE)

Your app is now ready to deploy! Railway offers $5 free credit monthly - enough to run your app 24/7 for free. Easiest deployment option with just 3 clicks!

---

## ✅ Pre-Deployment Checklist

Your app has been configured with:
- ✅ Node.js version requirement (>=18.0.0) in package.json
- ✅ Health check endpoint at `/health`
- ✅ Railway.json configuration file
- ✅ Render.yaml configuration file (alternative)
- ✅ PORT environment variable support
- ✅ Database auto-initialization with seed data

---

## 📋 Step-by-Step Deployment Instructions

### Option A: Railway.app (RECOMMENDED - Easiest)

**Step 1: Sign up on Railway**
1. Go to https://railway.app
2. Click "Login" → Sign in with GitHub
3. Email: samsadch@gmail.com

**Step 2: Deploy from GitHub**
1. From Railway dashboard, click "New Project"
2. Select "Deploy from GitHub repo"
3. Choose `samsadch/recipe` repository
4. Railway automatically:
   - Detects Node.js
   - Runs `npm install`
   - Starts with `npm start`
   - Configures PORT

**Step 3: Get Your URL**
1. After deployment (2-3 minutes), go to "Settings" tab
2. Click "Generate Domain"
3. Your app is live at: `https://recipe-production-XXXX.up.railway.app`

**That's it! 🎉**

---

### Option B: Render.com (Alternative)

**Note:** Render's free tier was discontinued. Use Railway instead or upgrade to a paid plan on Render.

---

### Option C: Other Free Platforms

See [FREE_DEPLOYMENT.md](FREE_DEPLOYMENT.md) for additional free hosting options:
- Fly.io (3 free VMs forever)
- Glitch.com (instant deploy)
- Cyclic.sh (free serverless)

---

## 🧪 Test Your Deployed App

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

**Your SQLite database resets on every deploy/restart**. This is normal for file-based databases on Railway and other free platforms because:
- Railway uses ephemeral storage (files don't persist between deploys)
- Good news: Your seed data **automatically recreates 10 demo recipes** on each restart
- This is perfect for demos and testing

**If you need persistent data**, see "Upgrade to PostgreSQL" below.

---

## 🎯 Platform Comparison

### Railway.app (Recommended) ⭐
✅ **Pros:**
- $5/month free credit (enough for 24/7 operation)
- Easiest setup (3 clicks)
- Auto-deploys from GitHub
- No credit card required
- Great developer experience

❌ **Cons:**
- Data resets on deploy (use PostgreSQL for persistence)

### Other Free Options
See [FREE_DEPLOYMENT.md](FREE_DEPLOYMENT.md) for:
- Fly.io (3 free VMs forever)
- Glitch.com (instant deploy, sleeps after 5 min)
- Cyclic.sh (free serverless with limitations)

**Best for:** Demos, workshops, portfolio projects

---

## 🔄 Upgrade to PostgreSQL (Persistent Data)

If you need data to persist across deploys:

### On Railway:

1. **Add PostgreSQL database:**
   - In your Railway project, click "New"
   - Select "Database" → "Add PostgreSQL"
   - Railway creates a free database and connects it automatically

2. **Update your app** (I can help with this):
   - Install `pg` package: `npm install pg`
   - Update `src/database/connection.js` to use PostgreSQL
   - Update schema for PostgreSQL syntax
   - Push changes to GitHub (auto-deploys)

3. **Environment variable is automatic:**
   - Railway automatically sets `DATABASE_URL`
   - Your app can detect and use it

**Would you like me to implement PostgreSQL support?** Just ask!

---

## 🌐 Custom Domain (Optional)

After deployment on Railway, you can add a custom domain:

1. Go to your Railway project → Settings → Domains
2. Click "Add Custom Domain"
3. Enter your domain (e.g., `myrecipes.com`)
4. Update your domain's DNS records as instructed
5. Railway provides free SSL/HTTPS automatically

---

## 🔄 Continuous Deployment

With Railway's auto-deploy (enabled by default):
1. Make changes to your code locally
2. Commit and push to GitHub:
   ```bash
   git add .
   git commit -m "Updated recipe card styling"
   git push
   ```
3. Railway automatically detects the push and redeploys (1-2 minutes)

---

## 📊 Monitoring Your App

**Check health status:**
- Visit: `https://your-app.up.railway.app/health`
- Should return: `{"status":"ok","timestamp":"..."}`

**View logs:**
- Railway Dashboard → Your project → Deployments → View Logs
- Real-time logs show all server activity

**Railway free tier:**
- $5 free credit per month
- Enough for 24/7 operation of small apps
- No sleep/wake delays (unlike some other free platforms)
- 500GB outbound bandwidth included

---

## 🆘 Troubleshooting

### Problem: Build fails with "Cannot find module"
**Solution:** Ensure all dependencies are in package.json, commit and push again

### Problem: App crashes on startup
**Solution:** Check logs in Railway dashboard. Usually caused by:
- Missing dependencies
- Database connection issues
- Port configuration (ensure using `process.env.PORT`)

### Problem: Routes return 404
**Solution:** Ensure your start command is `npm start` in Railway settings

### Problem: Can't find repository in Railway
**Solution:** Click "Configure GitHub App" to grant Railway access to your repos

---

## 💡 Alternative Free Platforms

See [FREE_DEPLOYMENT.md](FREE_DEPLOYMENT.md) for detailed guides on:

### Fly.io
- 3 small VMs free forever
- Persistent volumes available
- More complex setup (requires CLI)
- Deploy: https://fly.io

### Glitch.com
- Instant deploy (30 seconds)
- No signup needed for public projects
- Sleeps after 5 minutes of inactivity
- Deploy: https://glitch.com

### Cyclic.sh
- Free serverless hosting
- Limited requests per month
- Easy GitHub integration
- Deploy: https://cyclic.sh

---

## 🎉 Next Steps

1. Share your live URL! `https://your-app.up.railway.app`
2. Add it to your portfolio or resume
3. Continue developing - changes auto-deploy on git push
4. Consider adding features:
   - User authentication
   - Image uploads for recipes
   - Recipe categories/tags
   - Search functionality

---

## 📞 Support

- Railway Docs: https://docs.railway.app
- Railway Discord: https://discord.gg/railway
- Your GitHub repo: https://github.com/samsadch/recipe
- Your email: samsadch@gmail.com

---

## 📝 Summary

**Your deployment URL will be:** `https://recipe-production-XXXX.up.railway.app` (Railway assigns the XXXX)

**Time to deploy:** ~3 minutes total
**Cost:** $0 (FREE - $5 monthly credit included)
**Auto-updates:** Yes (on git push to main branch)
**GitHub repo:** https://github.com/samsadch/recipe

Happy deploying! 🚀
