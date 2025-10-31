# AITD.Events - Complete Setup Guide

This guide will walk you through setting up the AITD.Events platform from scratch.

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- **pnpm** - Install with `npm install -g pnpm`
- **Python** (v3.9 or higher) - [Download](https://www.python.org/)
- **MongoDB** - [Download](https://www.mongodb.com/try/download/community) or use [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- **Git** - [Download](https://git-scm.com/)

## 🔑 Getting API Keys

### 1. Google Gemini API Key

1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy the API key (you'll need this later)

### 2. MongoDB Setup

**Option A: Local MongoDB**
1. Install MongoDB Community Edition
2. Start MongoDB service: `mongod`
3. Your connection string: `mongodb://localhost:27017`

**Option B: MongoDB Atlas (Cloud)**
1. Create account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free cluster
3. Create database user
4. Whitelist your IP address
5. Get connection string (looks like: `mongodb+srv://username:password@cluster.mongodb.net/`)

## 🚀 Installation Steps

### Step 1: Clone or Navigate to Project

```bash
cd /vercel/sandbox
```

### Step 2: Frontend Setup

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
pnpm install

# Create environment file
echo "NEXT_PUBLIC_API_URL=http://localhost:8000" > .env.local

# Start development server (in a new terminal)
pnpm dev
```

The frontend will be available at `http://localhost:3000`

### Step 3: Backend Setup

```bash
# Navigate to backend directory (from project root)
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# On macOS/Linux:
source venv/bin/activate
# On Windows:
venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Create environment file
cp .env.example .env

# Edit .env file with your credentials
nano .env  # or use any text editor
```

**Edit the `.env` file:**
```env
# Required
GEMINI_API_KEY=your_gemini_api_key_here
MONGODB_URI=mongodb://localhost:27017
DATABASE_NAME=aitd_events

# API Configuration
API_HOST=0.0.0.0
API_PORT=8000
CORS_ORIGINS=http://localhost:3000

# Optional: Social Media APIs
TWITTER_API_KEY=
TWITTER_API_SECRET=
INSTAGRAM_ACCESS_TOKEN=
LINKEDIN_ACCESS_TOKEN=

# Optional: Notifications
SENDGRID_API_KEY=
TWILIO_ACCOUNT_SID=
TWILIO_AUTH_TOKEN=
```

```bash
# Start the backend server
python main.py
```

The backend API will be available at `http://localhost:8000`

### Step 4: Verify Installation

1. **Check Backend API:**
   - Open browser: `http://localhost:8000`
   - You should see: `{"message": "AITD.Events API", "version": "1.0.0", "status": "running"}`

2. **Check API Documentation:**
   - Open browser: `http://localhost:8000/docs`
   - You'll see interactive API documentation

3. **Check Frontend:**
   - Open browser: `http://localhost:3000`
   - You should see the AITD.Events homepage

## 🧪 Testing the Platform

### Test AI Chat

1. Go to `http://localhost:3000`
2. Click the chat button (💬) in the bottom right
3. Try queries like:
   - "Show me AI hackathons in India"
   - "When is the next Gitcoin round?"
   - "Beginner-friendly hackathons this week"

### Test Event Filtering

1. Use the search bar to search for events
2. Click category filters (AI/ML, Web3, etc.)
3. Use dropdown filters for location and difficulty

### Test Admin Dashboard

1. Go to `http://localhost:3000/admin`
2. View platform statistics
3. Check automation status
4. Review recent events

## 🐳 Docker Setup (Alternative)

If you prefer using Docker:

```bash
# Make sure Docker is installed and running

# Create .env file in project root
echo "GEMINI_API_KEY=your_key_here" > .env

# Start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

Services will be available at:
- Frontend: `http://localhost:3000`
- Backend: `http://localhost:8000`
- MongoDB: `localhost:27017`

## 🔧 Troubleshooting

### Frontend Issues

**Problem: "Module not found" errors**
```bash
cd frontend
rm -rf node_modules .next
pnpm install
pnpm dev
```

**Problem: Port 3000 already in use**
```bash
# Use different port
pnpm dev -- -p 3001
```

### Backend Issues

**Problem: "ModuleNotFoundError"**
```bash
# Make sure virtual environment is activated
source venv/bin/activate  # or venv\Scripts\activate on Windows
pip install -r requirements.txt
```

**Problem: "Connection refused" to MongoDB**
- Check if MongoDB is running: `mongod --version`
- Start MongoDB service
- Verify connection string in `.env`

**Problem: Gemini API errors**
- Verify API key is correct in `.env`
- Check API quota at [Google AI Studio](https://makersuite.google.com/)
- Ensure no extra spaces in the API key

### Database Issues

**Problem: Cannot connect to MongoDB**
```bash
# Check MongoDB status
# On macOS:
brew services list

# On Linux:
sudo systemctl status mongod

# Start MongoDB
# On macOS:
brew services start mongodb-community

# On Linux:
sudo systemctl start mongod
```

## 📊 Populating Sample Data

The platform includes sample data by default. To add more events:

1. **Trigger Manual Scraping:**
```bash
curl -X POST http://localhost:8000/api/automation/scrape/trigger
```

2. **Add Event via API:**
```bash
curl -X POST http://localhost:8000/api/events \
  -H "Content-Type: application/json" \
  -d '{
    "title": "My Hackathon",
    "description": "Amazing hackathon",
    "category": "Hackathon",
    "platform": "Custom",
    "url": "https://example.com",
    "deadline": "2025-12-31T23:59:59",
    "location": "Online",
    "difficulty": "Intermediate",
    "tags": ["tech", "innovation"]
  }'
```

## 🚀 Deployment

### Frontend Deployment (Vercel)

```bash
cd frontend

# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Set environment variable
vercel env add NEXT_PUBLIC_API_URL
```

### Backend Deployment (Railway/Render)

1. Push code to GitHub
2. Connect repository to Railway/Render
3. Set environment variables
4. Deploy

### Database (MongoDB Atlas)

1. Already set up in prerequisites
2. Update `MONGODB_URI` in backend environment variables
3. Ensure IP whitelist includes deployment server

## 📝 Next Steps

1. **Customize the Platform:**
   - Update branding in `frontend/app/layout.tsx`
   - Modify color scheme in `frontend/tailwind.config.ts`
   - Add your logo to `frontend/public/`

2. **Add Authentication:**
   - Implement user authentication (NextAuth.js, Auth0, etc.)
   - Protect admin routes
   - Add user profiles

3. **Enhance AI Features:**
   - Fine-tune Gemini prompts
   - Add more event sources
   - Implement vector search for better recommendations

4. **Set Up Social Media:**
   - Get API keys for Twitter, LinkedIn, Instagram
   - Configure posting schedules
   - Test content generation

5. **Monitor and Optimize:**
   - Set up error tracking (Sentry)
   - Add analytics (Google Analytics, Mixpanel)
   - Monitor API usage and costs

## 🆘 Getting Help

- Check the main README: `README_AITD.md`
- Review API documentation: `http://localhost:8000/docs`
- Check logs:
  - Frontend: Terminal where `pnpm dev` is running
  - Backend: Terminal where `python main.py` is running

## ✅ Verification Checklist

- [ ] Frontend running on port 3000
- [ ] Backend running on port 8000
- [ ] MongoDB connected successfully
- [ ] Gemini API key configured
- [ ] Can view events on homepage
- [ ] AI chatbot responds to queries
- [ ] Admin dashboard loads
- [ ] Event filtering works
- [ ] No console errors

Congratulations! Your AITD.Events platform is now set up and running! 🎉
