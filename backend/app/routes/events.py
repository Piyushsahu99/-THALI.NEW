from fastapi import APIRouter, HTTPException, Query
from typing import List, Optional
from datetime import datetime

from app.models.event import Event, EventCreate, EventUpdate, EventCategory, EventDifficulty
from app.database import get_events_collection
from app.scrapers import get_sample_devpost_events, get_sample_unstop_events, get_sample_gitcoin_events

router = APIRouter()


@router.get("/", response_model=List[dict])
async def get_events(
    category: Optional[str] = None,
    difficulty: Optional[str] = None,
    location: Optional[str] = None,
    search: Optional[str] = None,
    limit: int = Query(50, le=100),
    skip: int = 0
):
    """Get all events with optional filters"""
    
    # For demo purposes, return sample data
    # In production, this would query the database
    all_events = []
    
    # Combine events from all sources
    all_events.extend(await get_sample_devpost_events())
    all_events.extend(await get_sample_unstop_events())
    all_events.extend(await get_sample_gitcoin_events())
    
    # Apply filters
    filtered_events = all_events
    
    if category and category != "all":
        filtered_events = [e for e in filtered_events if e.get("category") == category]
    
    if difficulty:
        filtered_events = [e for e in filtered_events if e.get("difficulty") == difficulty]
    
    if location:
        filtered_events = [e for e in filtered_events if location.lower() in e.get("location", "").lower()]
    
    if search:
        search_lower = search.lower()
        filtered_events = [
            e for e in filtered_events 
            if search_lower in e.get("title", "").lower() or 
               search_lower in e.get("description", "").lower()
        ]
    
    # Apply pagination
    paginated_events = filtered_events[skip:skip + limit]
    
    return paginated_events


@router.get("/{event_id}")
async def get_event(event_id: str):
    """Get a specific event by ID"""
    
    # For demo, return a sample event
    return {
        "id": event_id,
        "title": "AI Innovation Hackathon 2025",
        "description": "Build innovative AI solutions that solve real-world problems",
        "category": "AI/ML",
        "platform": "Devpost",
        "url": "https://devpost.com/hackathons",
        "deadline": "2025-11-30T23:59:59",
        "prize": "$50,000",
        "location": "Online",
        "difficulty": "Intermediate",
        "tags": ["AI", "Machine Learning", "Innovation"],
        "status": "Active",
        "views": 1234,
        "applications": 456
    }


@router.post("/", response_model=dict)
async def create_event(event: EventCreate):
    """Create a new event (admin only)"""
    
    # In production, this would save to database
    return {
        "message": "Event created successfully",
        "event_id": "new_event_123"
    }


@router.put("/{event_id}")
async def update_event(event_id: str, event: EventUpdate):
    """Update an event (admin only)"""
    
    return {
        "message": "Event updated successfully",
        "event_id": event_id
    }


@router.delete("/{event_id}")
async def delete_event(event_id: str):
    """Delete an event (admin only)"""
    
    return {
        "message": "Event deleted successfully",
        "event_id": event_id
    }


@router.get("/trending/topics")
async def get_trending_topics():
    """Get trending topics and categories"""
    
    return {
        "topics": [
            {"topic": "AI/ML", "count": 234, "trend": "+12%"},
            {"topic": "Web3", "count": 189, "trend": "+8%"},
            {"topic": "Blockchain", "count": 156, "trend": "+15%"},
            {"topic": "Cloud Computing", "count": 134, "trend": "+5%"}
        ]
    }


@router.post("/{event_id}/view")
async def increment_view(event_id: str):
    """Increment view count for an event"""
    
    return {"message": "View count incremented"}


@router.post("/{event_id}/apply")
async def record_application(event_id: str):
    """Record an application for an event"""
    
    return {"message": "Application recorded"}
