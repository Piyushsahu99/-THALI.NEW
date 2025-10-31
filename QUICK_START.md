# AITD.Events - Quick Start Guide

Get up and running with AITD.Events in 5 minutes!

## 🎯 What You're Building

An AI-powered platform that helps students discover hackathons, scholarships, and tech events using Google Gemini API for intelligent automation.

## ⚡ Prerequisites (2 minutes)

1. **Get Gemini API Key** (FREE)
   - Visit: https://makersuite.google.com/app/apikey
   - Sign in with Google
   - Click "Create API Key"
   - Copy the key

2. **Install Requirements**
   ```bash
   # Check if installed:
   node --version    # Need 18+
   python --version  # Need 3.9+
   pnpm --version    # If not: npm install -g pnpm
   ```

## 🚀 Installation (3 minutes)

### Step 1: Setup Backend

```bash
cd backend

# Create virtual environment
python -m venv venv

# Activate it
source venv/bin/activate  # Mac/Linux
# OR
venv\Scripts\activate     # Windows

# Install dependencies
pip install -r requirements.txt

# Configure environment
cp .env.example .env
```

**Edit `.env` file - Add your Gemini API key:**
```env
GEMINI_API_KEY=your_gemini_api_key_here
MONGODB_URI=mongodb://localhost:27017
DATABASE_NAME=aitd_events
```

**Note:** MongoDB is optional for demo. The app works without it using sample data.

### Step 2: Setup Frontend

```bash
cd ../frontend

# Install dependencies
pnpm install

# Create environment file
echo "NEXT_PUBLIC_API_URL=http://localhost:8000" > .env.local
```

## ▶️ Run the Platform

### Option 1: Quick Start Script (Recommended)

```bash
# From project root
./start.sh
```

This starts both frontend and backend automatically!

### Option 2: Manual Start

**Terminal 1 - Backend:**
```bash
cd backend
source venv/bin/activate  # or venv\Scripts\activate on Windows
python main.py
```

**Terminal 2 - Frontend:**
```bash
cd frontend
pnpm dev
```

## 🎉 Access the Platform

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8000
- **API Docs**: http://localhost:8000/docs

## ✅ Test It Out

### 1. View Events
- Open http://localhost:3000
- Browse events on the homepage
- Use filters to search

### 2. Try AI Chat
- Click the chat button (💬) in bottom right
- Ask: "Show me AI hackathons in India"
- Get personalized recommendations

### 3. Check Admin Dashboard
- Visit http://localhost:3000/admin
- View platform statistics
- Monitor automation status

### 4. Test API
```bash
# Get events
curl http://localhost:8000/api/events

# Chat with AI
curl -X POST http://localhost:8000/api/chat \
  -H "Content-Type: application/json" \
  -d '{"message": "Show me beginner hackathons"}'
```

## 🛑 Stop the Platform

```bash
# If using start script:
./stop.sh

# If manual:
# Press Ctrl+C in both terminals
```

## 🐛 Troubleshooting

### "Port already in use"
```bash
# Kill processes on ports
lsof -ti:3000 | xargs kill -9
lsof -ti:8000 | xargs kill -9
```

### "Module not found"
```bash
# Backend
cd backend
pip install -r requirements.txt

# Frontend
cd frontend
rm -rf node_modules .next
pnpm install
```

### "Cannot connect to MongoDB"
**Don't worry!** The app works without MongoDB using sample data. For production, set up MongoDB Atlas (free tier available).

### Gemini API Errors
- Verify API key in `backend/.env`
- Check no extra spaces
- Ensure API is enabled at https://makersuite.google.com/

## 📚 Next Steps

1. **Explore Features**
   - Try different search queries
   - Filter by category
   - Check admin dashboard

2. **Customize**
   - Update branding in `frontend/app/layout.tsx`
   - Modify colors in `frontend/tailwind.config.ts`
   - Add your logo

3. **Deploy**
   - Frontend: Deploy to Vercel
   - Backend: Deploy to Railway/Render
   - Database: Use MongoDB Atlas

## 📖 Documentation

- **Full README**: `README_AITD.md`
- **Setup Guide**: `SETUP_GUIDE.md`
- **API Docs**: `API_DOCUMENTATION.md`
- **Project Summary**: `PROJECT_SUMMARY.md`

## 🎯 Key Features to Try

### AI Chat Queries
```
"Show me AI hackathons in India"
"When is the next Gitcoin round?"
"Beginner-friendly hackathons this week"
"Scholarships for CS students"
```

### API Endpoints
```bash
# Get all events
GET http://localhost:8000/api/events

# Filter events
GET http://localhost:8000/api/events?category=AI/ML&difficulty=Beginner

# Chat with AI
POST http://localhost:8000/api/chat

# Get platform stats
GET http://localhost:8000/api/admin/stats

# Trigger scraping
POST http://localhost:8000/api/automation/scrape/trigger
```

## 🎨 Frontend Pages

- **/** - Main dashboard with events
- **/admin** - Admin dashboard with analytics
- More pages can be added easily!

## 🤖 AI Capabilities

The platform uses Gemini API for:
- Natural language chat
- Event summarization
- Content generation
- Smart categorization
- Personalized recommendations

## 📊 Sample Data

The platform includes sample events from:
- Devpost (hackathons)
- Unstop (competitions, scholarships)
- Gitcoin (Web3 grants)

In production, these are automatically scraped daily.

## 🔄 Automation Features

The platform automatically:
- Scrapes events daily
- Generates social media content
- Sends weekly newsletters
- Updates event rankings
- Monitors trending topics

## 💡 Tips

1. **Development**
   - Frontend auto-reloads on changes
   - Backend needs restart for code changes
   - Check logs in terminal for errors

2. **API Testing**
   - Use http://localhost:8000/docs for interactive testing
   - All endpoints documented with examples

3. **Customization**
   - Frontend components in `frontend/components/`
   - Backend routes in `backend/app/routes/`
   - Easy to modify and extend

## 🆘 Need Help?

1. Check the error message in terminal
2. Review documentation files
3. Visit http://localhost:8000/docs for API help
4. Ensure all prerequisites are installed

## ✨ What Makes This Special?

- **AI-Powered**: Uses Gemini for intelligent automation
- **Fully Automated**: Scrapes, categorizes, and posts automatically
- **Modern Stack**: Next.js, FastAPI, TypeScript
- **Production Ready**: Docker, deployment configs included
- **Well Documented**: Comprehensive guides and examples

## 🎊 You're All Set!

Your AI-powered event platform is now running. Start exploring and customizing!

**Happy Building! 🚀**

---

For detailed information, see:
- `README_AITD.md` - Complete documentation
- `SETUP_GUIDE.md` - Detailed setup instructions
- `API_DOCUMENTATION.md` - Full API reference
- `PROJECT_SUMMARY.md` - Project overview
