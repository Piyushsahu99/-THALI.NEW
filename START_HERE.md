# 🚀 START HERE - AITD.Events

Welcome to **AITD.Events** - Your AI-Powered Community Platform!

## 📖 What is This?

AITD.Events is a complete, production-ready platform that helps students discover:
- 🎯 Hackathons
- 💰 Scholarships  
- 💼 Internships
- 🎓 Tech Events
- 🏆 Innovation Challenges

**Powered by Google Gemini AI** for intelligent automation and natural language interactions.

## ⚡ Quick Start (Choose Your Path)

### 🏃 Path 1: I Want to Run It NOW! (5 minutes)

```bash
# 1. Get Gemini API Key (FREE)
# Visit: https://makersuite.google.com/app/apikey
# Copy your API key

# 2. Setup Backend
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env
# Edit .env and add: GEMINI_API_KEY=your_key_here

# 3. Start Backend
python main.py

# 4. In NEW terminal - Setup Frontend
cd frontend
pnpm install
pnpm dev

# 5. Open Browser
# http://localhost:3000 - Frontend
# http://localhost:8000/docs - API Docs
```

### 📚 Path 2: I Want to Understand First

Read these in order:
1. **[QUICK_START.md](QUICK_START.md)** - Detailed 5-minute guide
2. **[README_AITD.md](README_AITD.md)** - Complete documentation
3. **[PROJECT_SUMMARY.md](PROJECT_SUMMARY.md)** - Architecture overview

### 🔧 Path 3: I'm a Developer

1. Read **[INDEX.md](INDEX.md)** - Documentation navigation
2. Check **[API_DOCUMENTATION.md](API_DOCUMENTATION.md)** - API reference
3. Explore the code:
   - Frontend: `frontend/app/` and `frontend/components/`
   - Backend: `backend/app/routes/` and `backend/app/services/`

## 🎯 What Can You Do?

### Try the AI Chat
Open http://localhost:3000 and click the chat button (💬):
- "Show me AI hackathons in India"
- "When is the next Gitcoin round?"
- "Beginner-friendly hackathons this week"

### Explore the Dashboard
- **Main Page**: Browse and filter events
- **Admin Dashboard**: http://localhost:3000/admin
- **API Docs**: http://localhost:8000/docs

### Test the API
```bash
# Get events
curl http://localhost:8000/api/events

# Chat with AI
curl -X POST http://localhost:8000/api/chat \
  -H "Content-Type: application/json" \
  -d '{"message": "Show me hackathons"}'
```

## 📁 Project Structure

```
/vercel/sandbox/
├── 📄 START_HERE.md          ← You are here!
├── 📖 INDEX.md               ← Documentation index
├── ⚡ QUICK_START.md         ← 5-minute setup
├── 📚 README_AITD.md         ← Full documentation
├── 🎨 frontend/              ← Next.js app
└── 🔧 backend/               ← FastAPI server
```

## ✨ Key Features

- 🤖 **AI-Powered Chat** - Natural language queries with Gemini
- 🔄 **Auto-Scraping** - Daily updates from Devpost, Unstop, Gitcoin
- 📊 **Admin Dashboard** - Analytics and monitoring
- 🎨 **Modern UI** - Responsive design with Tailwind CSS
- 🔌 **RESTful API** - Complete backend API
- 📱 **Mobile Ready** - Works on all devices

## 🆘 Need Help?

### Quick Fixes

**"Port already in use"**
```bash
lsof -ti:3000 | xargs kill -9
lsof -ti:8000 | xargs kill -9
```

**"Module not found"**
```bash
# Backend
cd backend && pip install -r requirements.txt

# Frontend  
cd frontend && pnpm install
```

**"Can't connect to MongoDB"**
Don't worry! The app works without MongoDB using sample data.

### Documentation

- **Setup Issues**: [SETUP_GUIDE.md](SETUP_GUIDE.md)
- **API Questions**: [API_DOCUMENTATION.md](API_DOCUMENTATION.md)
- **General Info**: [README_AITD.md](README_AITD.md)

## 🎊 What's Included?

✅ **Frontend** (Next.js + TypeScript + Tailwind)
- Landing page with event listings
- AI chatbot widget
- Admin dashboard
- Search and filters

✅ **Backend** (FastAPI + Python)
- RESTful API
- Gemini AI integration
- Event scrapers
- Automation scheduler

✅ **Documentation** (6 comprehensive guides)
- Quick start guide
- Setup instructions
- API reference
- Project overview

✅ **Deployment Ready**
- Docker configuration
- Environment templates
- Start/stop scripts

## 🚀 Next Steps

1. **Run the platform** (see Quick Start above)
2. **Explore features** (chat, filters, admin dashboard)
3. **Read documentation** (start with QUICK_START.md)
4. **Customize** (update branding, colors, features)
5. **Deploy** (Vercel for frontend, Railway for backend)

## 📊 Tech Stack

- **Frontend**: Next.js 14, React, TypeScript, Tailwind CSS
- **Backend**: FastAPI, Python, Gemini API
- **Database**: MongoDB (optional for demo)
- **Deployment**: Docker, Vercel, Google Cloud Run

## 💡 Pro Tips

1. **No MongoDB?** The app works with sample data - perfect for testing!
2. **Free Gemini API** Get it at https://makersuite.google.com/app/apikey
3. **Interactive API Docs** Visit http://localhost:8000/docs to test endpoints
4. **Hot Reload** Frontend auto-reloads on changes

## 🎯 Your First 5 Minutes

```bash
# 1. Get Gemini API key from https://makersuite.google.com/app/apikey

# 2. Start backend
cd backend
python -m venv venv && source venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
# Add GEMINI_API_KEY to .env
python main.py

# 3. Start frontend (new terminal)
cd frontend
pnpm install && pnpm dev

# 4. Visit http://localhost:3000
# 5. Try the AI chat! 💬
```

## 🎉 You're Ready!

Your AI-powered event platform is ready to explore. Start with the Quick Start guide or dive right in!

**Choose your next step:**
- 🏃 [QUICK_START.md](QUICK_START.md) - Get running fast
- 📚 [README_AITD.md](README_AITD.md) - Learn everything
- 🔧 [API_DOCUMENTATION.md](API_DOCUMENTATION.md) - API reference
- 📖 [INDEX.md](INDEX.md) - Navigate all docs

---

**Built with ❤️ for the student community**

Happy Building! 🚀
