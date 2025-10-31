from pydantic import BaseModel, Field
from typing import List, Optional
from datetime import datetime
from enum import Enum


class EventCategory(str, Enum):
    HACKATHON = "Hackathon"
    SCHOLARSHIP = "Scholarship"
    INTERNSHIP = "Internship"
    CONFERENCE = "Conference"
    WORKSHOP = "Workshop"
    COMPETITION = "Competition"
    AI_ML = "AI/ML"
    WEB3 = "Web3"
    OTHER = "Other"


class EventDifficulty(str, Enum):
    BEGINNER = "Beginner"
    INTERMEDIATE = "Intermediate"
    ADVANCED = "Advanced"


class EventStatus(str, Enum):
    UPCOMING = "Upcoming"
    ACTIVE = "Active"
    ENDED = "Ended"
    CANCELLED = "Cancelled"


class Event(BaseModel):
    id: Optional[str] = None
    title: str
    description: str
    category: EventCategory
    platform: str
    url: str
    deadline: datetime
    start_date: Optional[datetime] = None
    end_date: Optional[datetime] = None
    prize: Optional[str] = None
    location: str
    difficulty: EventDifficulty
    tags: List[str] = []
    status: EventStatus = EventStatus.UPCOMING
    views: int = 0
    applications: int = 0
    relevance_score: float = 0.0
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)
    scraped_from: str
    verified: bool = False


class EventCreate(BaseModel):
    title: str
    description: str
    category: EventCategory
    platform: str
    url: str
    deadline: datetime
    prize: Optional[str] = None
    location: str
    difficulty: EventDifficulty
    tags: List[str] = []


class EventUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    category: Optional[EventCategory] = None
    status: Optional[EventStatus] = None
    verified: Optional[bool] = None
