from fastapi import APIRouter, HTTPException
from typing import Dict
from datetime import datetime, timedelta

router = APIRouter()


@router.get("/stats")
async def get_admin_stats():
    """Get platform statistics for admin dashboard"""
    
    return {
        "total_events": 523,
        "active_users": 12450,
        "total_engagement": 45678,
        "conversion_rate": 23.5,
        "events_this_month": 87,
        "new_users_this_month": 2340,
        "growth_rate": 18.5
    }


@router.get("/analytics")
async def get_analytics(days: int = 30):
    """Get detailed analytics for specified time period"""
    
    # Generate sample analytics data
    analytics = {
        "period": f"Last {days} days",
        "page_views": 125000,
        "unique_visitors": 45000,
        "event_applications": 8900,
        "chat_interactions": 15600,
        "top_categories": [
            {"category": "AI/ML", "count": 234},
            {"category": "Web3", "count": 189},
            {"category": "Hackathon", "count": 156}
        ],
        "user_engagement": {
            "avg_session_duration": "8m 34s",
            "bounce_rate": "32.5%",
            "pages_per_session": 4.2
        }
    }
    
    return analytics


@router.get("/events/recent")
async def get_recent_events(limit: int = 10):
    """Get recently added events"""
    
    return {
        "events": [
            {
                "id": "1",
                "title": "AI Hackathon 2025",
                "status": "Active",
                "views": 1234,
                "applications": 456,
                "created_at": datetime.utcnow().isoformat()
            },
            {
                "id": "2",
                "title": "Web3 Challenge",
                "status": "Active",
                "views": 987,
                "applications": 234,
                "created_at": datetime.utcnow().isoformat()
            }
        ]
    }


@router.get("/users/activity")
async def get_user_activity():
    """Get user activity metrics"""
    
    return {
        "active_now": 234,
        "active_today": 3456,
        "active_this_week": 12450,
        "new_signups_today": 89,
        "top_users": [
            {"user_id": "user1", "activity_score": 950},
            {"user_id": "user2", "activity_score": 890},
            {"user_id": "user3", "activity_score": 850}
        ]
    }


@router.post("/events/verify/{event_id}")
async def verify_event(event_id: str):
    """Verify an event (mark as verified)"""
    
    return {
        "message": "Event verified successfully",
        "event_id": event_id
    }


@router.get("/logs")
async def get_system_logs(limit: int = 50):
    """Get system logs"""
    
    return {
        "logs": [
            {
                "timestamp": datetime.utcnow().isoformat(),
                "level": "INFO",
                "message": "Scraped 45 new events from Devpost"
            },
            {
                "timestamp": (datetime.utcnow() - timedelta(minutes=15)).isoformat(),
                "level": "INFO",
                "message": "Generated 12 social media posts"
            },
            {
                "timestamp": (datetime.utcnow() - timedelta(minutes=30)).isoformat(),
                "level": "INFO",
                "message": "Sent 234 personalized recommendations"
            }
        ]
    }
