# AITD.Events - Documentation Index

Welcome to AITD.Events! This index will help you navigate all documentation.

## 🚀 Getting Started

**New to the project? Start here:**

1. **[QUICK_START.md](QUICK_START.md)** ⚡
   - 5-minute setup guide
   - Essential steps only
   - Perfect for first-time users

2. **[SETUP_GUIDE.md](SETUP_GUIDE.md)** 📋
   - Detailed installation instructions
   - Troubleshooting tips
   - Docker setup
   - Deployment guide

## 📖 Understanding the Project

3. **[README_AITD.md](README_AITD.md)** 📚
   - Complete project documentation
   - Feature overview
   - Architecture details
   - Usage examples

4. **[PROJECT_SUMMARY.md](PROJECT_SUMMARY.md)** 📊
   - High-level overview
   - Technology stack
   - Key features
   - Future enhancements

## 🔌 API Reference

5. **[API_DOCUMENTATION.md](API_DOCUMENTATION.md)** 🔧
   - Complete API reference
   - All endpoints documented
   - Request/response examples
   - SDK examples (Python, JavaScript, cURL)

## 📁 Project Structure

```
/vercel/sandbox/
│
├── 📄 Documentation Files
│   ├── INDEX.md                    # This file - Documentation index
│   ├── QUICK_START.md              # 5-minute quick start
│   ├── SETUP_GUIDE.md              # Detailed setup instructions
│   ├── README_AITD.md              # Complete documentation
│   ├── PROJECT_SUMMARY.md          # Project overview
│   └── API_DOCUMENTATION.md        # API reference
│
├── 🎨 Frontend (Next.js + TypeScript + Tailwind)
│   └── frontend/
│       ├── app/                    # Next.js app directory
│       │   ├── page.tsx           # Main landing page
│       │   ├── admin/page.tsx     # Admin dashboard
│       │   ├── layout.tsx         # Root layout
│       │   └── globals.css        # Global styles
│       ├── components/            # React components
│       │   ├── Header.tsx         # Navigation header
│       │   ├── EventCard.tsx      # Event display card
│       │   ├── FilterBar.tsx      # Search and filters
│       │   └── ChatBot.tsx        # AI chatbot widget
│       ├── lib/                   # Utilities
│       │   ├── api.ts            # API client
│       │   └── utils.ts          # Helper functions
│       ├── types/                 # TypeScript types
│       │   └── index.ts
│       └── package.json
│
├── 🔧 Backend (FastAPI + Python)
│   └── backend/
│       ├── main.py                # Application entry point
│       ├── app/
│       │   ├── routes/           # API endpoints
│       │   │   ├── events.py     # Event management
│       │   │   ├── chat.py       # AI chat
│       │   │   ├── admin.py      # Admin functions
│       │   │   └── automation.py # Automation tasks
│       │   ├── services/         # Business logic
│       │   │   ├── gemini_service.py  # Gemini API integration
│       │   │   └── scheduler.py       # Background jobs
│       │   ├── scrapers/         # Web scrapers
│       │   │   ├── devpost_scraper.py
│       │   │   ├── unstop_scraper.py
│       │   │   └── gitcoin_scraper.py
│       │   ├── models/           # Data models
│       │   │   ├── event.py
│       │   │   └── chat.py
│       │   ├── utils/            # Utilities
│       │   │   ├── social_media.py
│       │   │   └── notifications.py
│       │   └── database.py       # MongoDB connection
│       ├── requirements.txt
│       └── .env.example
│
├── 🐳 Deployment
│   ├── Dockerfile                 # Backend container
│   ├── docker-compose.yml         # Multi-container setup
│   ├── start.sh                   # Quick start script
│   └── stop.sh                    # Stop script
│
└── 📝 Configuration
    ├── .gitignore
    └── .env.example

```

## 🎯 Quick Navigation

### For Developers

**Setting Up:**
- [Quick Start](QUICK_START.md) - Get running in 5 minutes
- [Setup Guide](SETUP_GUIDE.md) - Detailed installation

**Understanding the Code:**
- [Project Summary](PROJECT_SUMMARY.md) - Architecture overview
- [API Documentation](API_DOCUMENTATION.md) - API reference

**Building Features:**
- Frontend: `frontend/components/` - React components
- Backend: `backend/app/routes/` - API endpoints
- AI: `backend/app/services/gemini_service.py` - Gemini integration

### For Users

**Using the Platform:**
- Browse events at http://localhost:3000
- Chat with AI assistant (💬 button)
- Admin dashboard at http://localhost:3000/admin

**API Access:**
- Interactive docs: http://localhost:8000/docs
- API reference: [API_DOCUMENTATION.md](API_DOCUMENTATION.md)

### For Deployers

**Deployment:**
- [Setup Guide - Deployment Section](SETUP_GUIDE.md#-deployment)
- Docker: `docker-compose up -d`
- Vercel: `vercel deploy`

## 🔑 Key Concepts

### AI Agent
The platform uses Google Gemini API for:
- Natural language chat
- Event summarization
- Content generation
- Smart categorization
- Personalized recommendations

### Automation
Automated workflows include:
- Daily event scraping
- Content generation (every 6 hours)
- Weekly newsletters (Mondays at 9 AM)
- Ranking updates (every 12 hours)

### Event Sources
- **Devpost**: Hackathons
- **Unstop**: Competitions, scholarships, internships
- **Gitcoin**: Web3 grants and hackathons

## 📚 Documentation by Topic

### Installation & Setup
- [QUICK_START.md](QUICK_START.md) - Fast setup
- [SETUP_GUIDE.md](SETUP_GUIDE.md) - Detailed guide

### Features & Usage
- [README_AITD.md](README_AITD.md) - Complete features
- [PROJECT_SUMMARY.md](PROJECT_SUMMARY.md) - Overview

### Development
- [API_DOCUMENTATION.md](API_DOCUMENTATION.md) - API reference
- Frontend code: `frontend/`
- Backend code: `backend/`

### Deployment
- [SETUP_GUIDE.md - Deployment](SETUP_GUIDE.md#-deployment)
- Docker files: `Dockerfile`, `docker-compose.yml`

## 🎓 Learning Path

**Beginner:**
1. Read [QUICK_START.md](QUICK_START.md)
2. Follow setup instructions
3. Explore the running platform
4. Try the AI chat feature

**Intermediate:**
1. Read [README_AITD.md](README_AITD.md)
2. Understand the architecture
3. Explore the codebase
4. Modify components

**Advanced:**
1. Read [PROJECT_SUMMARY.md](PROJECT_SUMMARY.md)
2. Study [API_DOCUMENTATION.md](API_DOCUMENTATION.md)
3. Add new features
4. Deploy to production

## 🔧 Common Tasks

### Running the Platform
```bash
./start.sh                    # Quick start
# OR
cd backend && python main.py  # Backend
cd frontend && pnpm dev       # Frontend
```

### Testing Features
- Events: http://localhost:3000
- Admin: http://localhost:3000/admin
- API: http://localhost:8000/docs

### Making Changes
- Frontend: Edit files in `frontend/`
- Backend: Edit files in `backend/app/`
- Restart backend after changes

### Deployment
```bash
# Frontend (Vercel)
cd frontend && vercel deploy

# Backend (Docker)
docker-compose up -d
```

## 🆘 Getting Help

### Troubleshooting
1. Check [SETUP_GUIDE.md - Troubleshooting](SETUP_GUIDE.md#-troubleshooting)
2. Review error messages in terminal
3. Verify environment variables
4. Check API documentation

### Resources
- **API Docs**: http://localhost:8000/docs
- **Frontend**: http://localhost:3000
- **Backend**: http://localhost:8000

## 📊 File Sizes & Complexity

| File | Purpose | Complexity |
|------|---------|------------|
| QUICK_START.md | Fast setup | ⭐ Beginner |
| SETUP_GUIDE.md | Detailed setup | ⭐⭐ Intermediate |
| README_AITD.md | Complete docs | ⭐⭐⭐ Advanced |
| PROJECT_SUMMARY.md | Overview | ⭐⭐ Intermediate |
| API_DOCUMENTATION.md | API reference | ⭐⭐⭐ Advanced |

## 🎯 Next Steps

1. **First Time?**
   - Start with [QUICK_START.md](QUICK_START.md)
   - Get the platform running
   - Explore features

2. **Want to Understand?**
   - Read [README_AITD.md](README_AITD.md)
   - Review [PROJECT_SUMMARY.md](PROJECT_SUMMARY.md)
   - Study the architecture

3. **Ready to Build?**
   - Check [API_DOCUMENTATION.md](API_DOCUMENTATION.md)
   - Explore the codebase
   - Start customizing

4. **Deploying?**
   - Follow [SETUP_GUIDE.md](SETUP_GUIDE.md)
   - Use Docker setup
   - Deploy to cloud

## ✨ Features Highlights

- 🤖 **AI-Powered**: Gemini API integration
- 🔄 **Automated**: Daily scraping and updates
- 📱 **Responsive**: Works on all devices
- 🎨 **Modern UI**: Tailwind CSS design
- 📊 **Analytics**: Admin dashboard
- 🔌 **API-First**: RESTful API
- 🐳 **Docker Ready**: Easy deployment
- 📚 **Well Documented**: Comprehensive guides

## 🎊 You're Ready!

Choose your path:
- **Quick Start**: [QUICK_START.md](QUICK_START.md)
- **Deep Dive**: [README_AITD.md](README_AITD.md)
- **API Reference**: [API_DOCUMENTATION.md](API_DOCUMENTATION.md)

Happy building! 🚀

---

**AITD.Events** - AI-Powered Community Platform for Students
