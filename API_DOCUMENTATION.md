# AITD.Events API Documentation

Complete API reference for the AITD.Events platform.

## Base URL

```
Development: http://localhost:8000
Production: https://api.aitd.events
```

## Authentication

Currently, the API is open for demo purposes. In production, implement JWT-based authentication.

## Events API

### Get All Events

```http
GET /api/events
```

**Query Parameters:**
- `category` (optional): Filter by category (AI/ML, Web3, Scholarship, etc.)
- `difficulty` (optional): Filter by difficulty (Beginner, Intermediate, Advanced)
- `location` (optional): Filter by location
- `search` (optional): Search in title and description
- `limit` (optional): Number of results (default: 50, max: 100)
- `skip` (optional): Pagination offset (default: 0)

**Example:**
```bash
curl "http://localhost:8000/api/events?category=AI/ML&difficulty=Beginner&limit=10"
```

**Response:**
```json
[
  {
    "id": "1",
    "title": "AI Innovation Hackathon 2025",
    "description": "Build innovative AI solutions",
    "category": "AI/ML",
    "platform": "Devpost",
    "url": "https://devpost.com/hackathons",
    "deadline": "2025-11-30T23:59:59",
    "prize": "$50,000",
    "location": "Online",
    "difficulty": "Intermediate",
    "tags": ["AI", "Machine Learning", "Innovation"]
  }
]
```

### Get Event by ID

```http
GET /api/events/{event_id}
```

**Example:**
```bash
curl "http://localhost:8000/api/events/1"
```

### Create Event (Admin)

```http
POST /api/events
```

**Request Body:**
```json
{
  "title": "My Hackathon",
  "description": "Amazing hackathon event",
  "category": "Hackathon",
  "platform": "Custom",
  "url": "https://example.com",
  "deadline": "2025-12-31T23:59:59",
  "location": "Online",
  "difficulty": "Intermediate",
  "tags": ["tech", "innovation"]
}
```

### Update Event (Admin)

```http
PUT /api/events/{event_id}
```

### Delete Event (Admin)

```http
DELETE /api/events/{event_id}
```

### Get Trending Topics

```http
GET /api/events/trending/topics
```

**Response:**
```json
{
  "topics": [
    {"topic": "AI/ML", "count": 234, "trend": "+12%"},
    {"topic": "Web3", "count": 189, "trend": "+8%"}
  ]
}
```

## Chat API

### Send Message to AI

```http
POST /api/chat
```

**Request Body:**
```json
{
  "message": "Show me AI hackathons in India",
  "conversation_history": [
    {
      "role": "user",
      "content": "Hello"
    },
    {
      "role": "assistant",
      "content": "Hi! How can I help you?"
    }
  ],
  "user_id": "user123"
}
```

**Response:**
```json
{
  "response": "Here are the top AI hackathons in India...",
  "suggested_events": [
    {
      "id": "1",
      "title": "AI Innovation Hackathon",
      "category": "AI/ML",
      "deadline": "2025-11-30",
      "prize": "$50,000"
    }
  ],
  "timestamp": "2025-10-31T10:30:00"
}
```

### Summarize Event

```http
POST /api/chat/summarize
```

**Request Body:**
```json
{
  "title": "AI Hackathon",
  "description": "Build AI solutions...",
  "prize": "$50,000",
  "deadline": "2025-11-30"
}
```

**Response:**
```json
{
  "summary": "🚀 AI Hackathon: Build innovative AI solutions and win $50,000! Deadline: Nov 30, 2025"
}
```

### Categorize Event

```http
POST /api/chat/categorize
```

**Request Body:**
```json
{
  "title": "Machine Learning Workshop",
  "description": "Learn ML fundamentals..."
}
```

**Response:**
```json
{
  "category": "AI/ML",
  "difficulty": "Beginner",
  "tags": ["machine learning", "workshop", "education"]
}
```

## Admin API

### Get Platform Statistics

```http
GET /api/admin/stats
```

**Response:**
```json
{
  "total_events": 523,
  "active_users": 12450,
  "total_engagement": 45678,
  "conversion_rate": 23.5,
  "events_this_month": 87,
  "new_users_this_month": 2340,
  "growth_rate": 18.5
}
```

### Get Analytics

```http
GET /api/admin/analytics?days=30
```

**Response:**
```json
{
  "period": "Last 30 days",
  "page_views": 125000,
  "unique_visitors": 45000,
  "event_applications": 8900,
  "chat_interactions": 15600,
  "top_categories": [
    {"category": "AI/ML", "count": 234}
  ],
  "user_engagement": {
    "avg_session_duration": "8m 34s",
    "bounce_rate": "32.5%",
    "pages_per_session": 4.2
  }
}
```

### Get Recent Events

```http
GET /api/admin/events/recent?limit=10
```

### Get User Activity

```http
GET /api/admin/users/activity
```

### Verify Event

```http
POST /api/admin/events/verify/{event_id}
```

### Get System Logs

```http
GET /api/admin/logs?limit=50
```

## Automation API

### Get Automation Status

```http
GET /api/automation/status
```

**Response:**
```json
{
  "scrapers": {
    "devpost": {
      "status": "active",
      "last_run": "2025-10-31T10:00:00",
      "next_run": "in 2 hours",
      "events_scraped": 45
    }
  },
  "content_generator": {
    "status": "active",
    "posts_generated_today": 12,
    "next_run": "in 1 hour"
  }
}
```

### Trigger Manual Scraping

```http
POST /api/automation/scrape/trigger
```

**Response:**
```json
{
  "message": "Scraping completed successfully",
  "events_scraped": {
    "devpost": 45,
    "unstop": 32,
    "gitcoin": 18,
    "total": 95
  }
}
```

### Generate Social Media Content

```http
POST /api/automation/content/generate
```

**Request Body:**
```json
{
  "event_id": "123",
  "platforms": ["twitter", "linkedin", "instagram"]
}
```

**Response:**
```json
{
  "message": "Content generated successfully",
  "content": {
    "twitter": "🚀 AI Innovation Hackathon 2025...",
    "linkedin": "Exciting opportunity for AI enthusiasts...",
    "instagram": "Build the future with AI! 🤖..."
  }
}
```

### Generate Newsletter

```http
POST /api/automation/newsletter/generate
```

### Get Automation Logs

```http
GET /api/automation/logs?limit=50
```

### Update Schedule

```http
POST /api/automation/schedule/update
```

**Request Body:**
```json
{
  "task": "scraping",
  "interval_hours": 12
}
```

## Error Responses

All endpoints return standard HTTP status codes:

- `200 OK`: Success
- `201 Created`: Resource created
- `400 Bad Request`: Invalid request
- `404 Not Found`: Resource not found
- `500 Internal Server Error`: Server error

**Error Response Format:**
```json
{
  "detail": "Error message here"
}
```

## Rate Limiting

Currently no rate limiting in demo. In production:
- 100 requests per minute for authenticated users
- 20 requests per minute for unauthenticated users

## Interactive Documentation

Visit `http://localhost:8000/docs` for interactive Swagger UI documentation where you can test all endpoints directly.

## WebSocket Support (Future)

Real-time updates will be available via WebSocket:
```
ws://localhost:8000/ws
```

## SDK Examples

### Python

```python
import requests

# Get events
response = requests.get("http://localhost:8000/api/events", params={
    "category": "AI/ML",
    "limit": 10
})
events = response.json()

# Chat with AI
response = requests.post("http://localhost:8000/api/chat", json={
    "message": "Show me hackathons",
    "conversation_history": []
})
chat_response = response.json()
```

### JavaScript/TypeScript

```typescript
// Get events
const events = await fetch('http://localhost:8000/api/events?category=AI/ML')
  .then(res => res.json());

// Chat with AI
const chatResponse = await fetch('http://localhost:8000/api/chat', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    message: 'Show me hackathons',
    conversation_history: []
  })
}).then(res => res.json());
```

### cURL

```bash
# Get events
curl "http://localhost:8000/api/events?category=AI/ML&limit=10"

# Chat with AI
curl -X POST "http://localhost:8000/api/chat" \
  -H "Content-Type: application/json" \
  -d '{"message": "Show me hackathons", "conversation_history": []}'

# Trigger scraping
curl -X POST "http://localhost:8000/api/automation/scrape/trigger"
```

## Support

For API support or questions:
- Check interactive docs: `http://localhost:8000/docs`
- Review main README: `README_AITD.md`
- Setup guide: `SETUP_GUIDE.md`
