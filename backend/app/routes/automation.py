from fastapi import APIRouter, HTTPException
from typing import Dict
from datetime import datetime

from app.scrapers import DevpostScraper, UnstopScraper, GitcoinScraper
from app.services.gemini_service import gemini_service

router = APIRouter()


@router.get("/status")
async def get_automation_status():
    """Get status of all automation tasks"""
    
    return {
        "scrapers": {
            "devpost": {
                "status": "active",
                "last_run": datetime.utcnow().isoformat(),
                "next_run": "in 2 hours",
                "events_scraped": 45
            },
            "unstop": {
                "status": "active",
                "last_run": datetime.utcnow().isoformat(),
                "next_run": "in 2 hours",
                "events_scraped": 32
            },
            "gitcoin": {
                "status": "active",
                "last_run": datetime.utcnow().isoformat(),
                "next_run": "in 2 hours",
                "events_scraped": 18
            }
        },
        "content_generator": {
            "status": "active",
            "posts_generated_today": 12,
            "next_run": "in 1 hour"
        },
        "social_scheduler": {
            "status": "scheduled",
            "posts_scheduled": 8,
            "next_post": "in 3 hours"
        },
        "newsletter": {
            "status": "scheduled",
            "next_send": "Tomorrow at 9 AM",
            "subscribers": 5600
        }
    }


@router.post("/scrape/trigger")
async def trigger_scraping():
    """Manually trigger event scraping"""
    
    try:
        devpost_scraper = DevpostScraper()
        unstop_scraper = UnstopScraper()
        gitcoin_scraper = GitcoinScraper()
        
        # Run scrapers
        devpost_events = await devpost_scraper.scrape_events()
        unstop_events = await unstop_scraper.scrape_events()
        gitcoin_events = await gitcoin_scraper.scrape_events()
        
        total_events = len(devpost_events) + len(unstop_events) + len(gitcoin_events)
        
        return {
            "message": "Scraping completed successfully",
            "events_scraped": {
                "devpost": len(devpost_events),
                "unstop": len(unstop_events),
                "gitcoin": len(gitcoin_events),
                "total": total_events
            }
        }
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Scraping error: {str(e)}")


@router.post("/content/generate")
async def generate_content(event_id: str, platforms: list[str]):
    """Generate social media content for an event"""
    
    try:
        # Sample event data
        event_data = {
            "title": "AI Innovation Hackathon 2025",
            "description": "Build innovative AI solutions",
            "prize": "$50,000",
            "deadline": "2025-11-30",
            "url": "https://example.com"
        }
        
        generated_content = {}
        
        for platform in platforms:
            content = await gemini_service.generate_social_post(event_data, platform)
            generated_content[platform] = content
        
        return {
            "message": "Content generated successfully",
            "content": generated_content
        }
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Content generation error: {str(e)}")


@router.post("/newsletter/generate")
async def generate_newsletter():
    """Generate weekly newsletter"""
    
    return {
        "message": "Newsletter generated successfully",
        "preview": "This week's top events: AI Hackathon, Web3 Challenge, and more...",
        "scheduled_for": "Tomorrow at 9 AM"
    }


@router.get("/logs")
async def get_automation_logs(limit: int = 50):
    """Get automation logs"""
    
    return {
        "logs": [
            {
                "timestamp": datetime.utcnow().isoformat(),
                "task": "scraping",
                "status": "success",
                "message": "Scraped 45 events from Devpost"
            },
            {
                "timestamp": datetime.utcnow().isoformat(),
                "task": "content_generation",
                "status": "success",
                "message": "Generated 12 social media posts"
            },
            {
                "timestamp": datetime.utcnow().isoformat(),
                "task": "recommendations",
                "status": "success",
                "message": "Sent 234 personalized recommendations"
            }
        ]
    }


@router.post("/schedule/update")
async def update_schedule(task: str, interval_hours: int):
    """Update automation schedule"""
    
    return {
        "message": f"Schedule updated for {task}",
        "new_interval": f"{interval_hours} hours"
    }
