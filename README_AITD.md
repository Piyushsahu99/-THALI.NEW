# AITD.Events - AI-Powered Community Platform

An intelligent, automated hub for students providing real-time updates on hackathons, tech events, scholarships, internships, and innovation challenges across India and globally.

## 🚀 Features

### Core Functionality
- **AI-Powered Chat Assistant**: Natural language queries powered by Google Gemini API
- **Automated Event Aggregation**: Scrapes and collects events from Devpost, Unstop, Gitcoin, and more
- **Smart Categorization**: AI-based event categorization and tagging
- **Personalized Recommendations**: User-specific event suggestions based on interests
- **Social Media Automation**: Auto-generate and schedule posts for Instagram, X, LinkedIn
- **Weekly Newsletters**: AI-generated highlights and trending events
- **Admin Dashboard**: Comprehensive analytics and engagement metrics
- **Real-time Updates**: Automated daily data refresh

### AI Capabilities
- Natural language event search
- Intelligent event summarization
- Content generation for multiple platforms
- Automated categorization and tagging
- Personalized recommendation engine

## 🏗️ Architecture

### Frontend (Next.js 14 + TypeScript + Tailwind CSS)
```
frontend/
├── app/
│   ├── page.tsx              # Main landing page
│   ├── admin/
│   │   └── page.tsx          # Admin dashboard
│   ├── layout.tsx            # Root layout
│   └── globals.css           # Global styles
├── components/
│   ├── Header.tsx            # Navigation header
│   ├── EventCard.tsx         # Event display card
│   ├── FilterBar.tsx         # Search and filters
│   └── ChatBot.tsx           # AI chatbot widget
└── package.json
```

### Backend (FastAPI + Python)
```
backend/
├── main.py                   # FastAPI application entry
├── app/
│   ├── routes/
│   │   ├── events.py         # Event endpoints
│   │   ├── chat.py           # AI chat endpoints
│   │   ├── admin.py          # Admin endpoints
│   │   └── automation.py     # Automation endpoints
│   ├── services/
│   │   ├── gemini_service.py # Gemini API integration
│   │   └── scheduler.py      # Background job scheduler
│   ├── scrapers/
│   │   ├── devpost_scraper.py
│   │   ├── unstop_scraper.py
│   │   └── gitcoin_scraper.py
│   ├── models/
│   │   ├── event.py          # Event data models
│   │   └── chat.py           # Chat data models
│   └── database.py           # MongoDB connection
└── requirements.txt
```

## 🛠️ Setup Instructions

### Prerequisites
- Node.js 18+ and pnpm
- Python 3.9+
- MongoDB (local or cloud)
- Google Gemini API key

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
pnpm install
```

3. Run development server:
```bash
pnpm dev
```

Frontend will be available at `http://localhost:3000`

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Create virtual environment:
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

3. Install dependencies:
```bash
pip install -r requirements.txt
```

4. Create `.env` file:
```bash
cp .env.example .env
```

5. Configure environment variables in `.env`:
```env
GEMINI_API_KEY=your_gemini_api_key_here
MONGODB_URI=mongodb://localhost:27017
DATABASE_NAME=aitd_events
API_HOST=0.0.0.0
API_PORT=8000
CORS_ORIGINS=http://localhost:3000
```

6. Run the backend:
```bash
python main.py
```

Backend API will be available at `http://localhost:8000`

## 🔑 API Endpoints

### Events
- `GET /api/events` - Get all events with filters
- `GET /api/events/{id}` - Get specific event
- `POST /api/events` - Create new event (admin)
- `PUT /api/events/{id}` - Update event (admin)
- `DELETE /api/events/{id}` - Delete event (admin)

### Chat
- `POST /api/chat` - Send message to AI assistant
- `POST /api/chat/summarize` - Summarize event
- `POST /api/chat/categorize` - Categorize event

### Admin
- `GET /api/admin/stats` - Get platform statistics
- `GET /api/admin/analytics` - Get detailed analytics
- `GET /api/admin/events/recent` - Get recent events
- `GET /api/admin/logs` - Get system logs

### Automation
- `GET /api/automation/status` - Get automation status
- `POST /api/automation/scrape/trigger` - Trigger manual scraping
- `POST /api/automation/content/generate` - Generate social content
- `POST /api/automation/newsletter/generate` - Generate newsletter

## 🤖 AI Agent Features

### Gemini API Integration
The platform uses Google Gemini API for:
- **Conversational AI**: Natural language understanding and responses
- **Event Summarization**: Generate concise, engaging summaries
- **Content Generation**: Create platform-specific social media posts
- **Categorization**: Intelligent event classification and tagging
- **Recommendations**: Personalized event suggestions

### Automated Workflows
- **Daily Scraping**: Automatically fetch new events every 24 hours
- **Content Generation**: Create social media posts every 6 hours
- **Weekly Newsletter**: Generate and send newsletters every Monday
- **Ranking Updates**: Refresh event relevance scores every 12 hours

## 📊 Database Schema

### Events Collection
```javascript
{
  _id: ObjectId,
  title: String,
  description: String,
  category: String,
  platform: String,
  url: String,
  deadline: DateTime,
  prize: String,
  location: String,
  difficulty: String,
  tags: [String],
  status: String,
  views: Number,
  applications: Number,
  relevance_score: Number,
  created_at: DateTime,
  updated_at: DateTime,
  scraped_from: String,
  verified: Boolean
}
```

## 🎨 Frontend Features

### Main Dashboard
- Event listing with filters
- Search functionality
- Category-based filtering
- Trending events section
- Platform statistics

### AI Chatbot
- Floating chat widget
- Natural language queries
- Event recommendations
- Quick question suggestions
- Conversation history

### Admin Dashboard
- Platform statistics
- Recent events table
- Trending topics
- Automation status
- System logs
- Analytics charts

## 🔄 Automation Pipeline

1. **Event Scraping**
   - Scrape Devpost, Unstop, Gitcoin
   - Parse and normalize data
   - AI categorization
   - Store in database

2. **Content Generation**
   - Fetch trending events
   - Generate summaries
   - Create platform-specific posts
   - Schedule for posting

3. **Recommendations**
   - Analyze user preferences
   - Calculate relevance scores
   - Send personalized suggestions
   - Track engagement

4. **Analytics**
   - Collect user interactions
   - Generate insights
   - Update dashboards
   - Create reports

## 🚀 Deployment

### Frontend (Vercel)
```bash
cd frontend
vercel deploy
```

### Backend (Google Cloud Run / Railway / Render)
```bash
cd backend
# Build Docker image
docker build -t aitd-events-backend .
# Deploy to your platform
```

### Database (MongoDB Atlas)
- Create cluster on MongoDB Atlas
- Update `MONGODB_URI` in environment variables
- Configure network access

## 🔐 Environment Variables

### Frontend
```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

### Backend
```env
GEMINI_API_KEY=your_key
MONGODB_URI=your_mongodb_uri
DATABASE_NAME=aitd_events
API_HOST=0.0.0.0
API_PORT=8000
CORS_ORIGINS=http://localhost:3000
```

## 📝 Usage Examples

### Query AI Assistant
```
User: "Show me AI hackathons in India"
AI: "Here are the top AI hackathons in India..."
```

### Filter Events
```javascript
GET /api/events?category=AI/ML&location=India&difficulty=Beginner
```

### Generate Social Post
```javascript
POST /api/automation/content/generate
{
  "event_id": "123",
  "platforms": ["twitter", "linkedin"]
}
```

## 🤝 Contributing

This is a demonstration project. For production use:
1. Implement proper authentication
2. Add rate limiting
3. Set up monitoring
4. Configure CDN
5. Add comprehensive tests

## 📄 License

MIT License - Feel free to use this project as a template for your own AI-powered platform.

## 🙏 Acknowledgments

- Google Gemini API for AI capabilities
- Devpost, Unstop, Gitcoin for event data
- Next.js and FastAPI communities

## 📧 Contact

For questions or support, please open an issue on GitHub.

---

Built with ❤️ for the student community
