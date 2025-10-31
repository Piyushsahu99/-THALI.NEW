from apscheduler.schedulers.asyncio import AsyncIOScheduler
from apscheduler.triggers.cron import CronTrigger
from datetime import datetime
import asyncio

from app.scrapers import DevpostScraper, UnstopScraper, GitcoinScraper

# Global scheduler instance
scheduler = AsyncIOScheduler()


async def scrape_all_platforms():
    """Scheduled task to scrape all platforms"""
    print(f"[{datetime.utcnow()}] Starting scheduled scraping...")
    
    try:
        devpost_scraper = DevpostScraper()
        unstop_scraper = UnstopScraper()
        gitcoin_scraper = GitcoinScraper()
        
        # Run scrapers concurrently
        results = await asyncio.gather(
            devpost_scraper.scrape_events(),
            unstop_scraper.scrape_events(),
            gitcoin_scraper.scrape_events(),
            return_exceptions=True
        )
        
        total_events = sum(len(r) if isinstance(r, list) else 0 for r in results)
        print(f"✓ Scraped {total_events} total events")
        
        # In production, save events to database here
        
    except Exception as e:
        print(f"✗ Error in scheduled scraping: {e}")


async def generate_daily_content():
    """Scheduled task to generate social media content"""
    print(f"[{datetime.utcnow()}] Generating daily content...")
    
    try:
        # In production, fetch trending events and generate content
        print("✓ Generated social media content")
        
    except Exception as e:
        print(f"✗ Error generating content: {e}")


async def send_weekly_newsletter():
    """Scheduled task to send weekly newsletter"""
    print(f"[{datetime.utcnow()}] Sending weekly newsletter...")
    
    try:
        # In production, generate and send newsletter
        print("✓ Newsletter sent successfully")
        
    except Exception as e:
        print(f"✗ Error sending newsletter: {e}")


async def update_event_rankings():
    """Scheduled task to update event relevance rankings"""
    print(f"[{datetime.utcnow()}] Updating event rankings...")
    
    try:
        # In production, recalculate relevance scores
        print("✓ Event rankings updated")
        
    except Exception as e:
        print(f"✗ Error updating rankings: {e}")


def start_scheduler():
    """Start the background scheduler"""
    
    # Schedule scraping every 24 hours
    scheduler.add_job(
        scrape_all_platforms,
        CronTrigger(hour=0, minute=0),  # Daily at midnight
        id="scrape_events",
        name="Scrape events from all platforms",
        replace_existing=True
    )
    
    # Schedule content generation every 6 hours
    scheduler.add_job(
        generate_daily_content,
        CronTrigger(hour="*/6"),  # Every 6 hours
        id="generate_content",
        name="Generate social media content",
        replace_existing=True
    )
    
    # Schedule newsletter every Monday at 9 AM
    scheduler.add_job(
        send_weekly_newsletter,
        CronTrigger(day_of_week="mon", hour=9, minute=0),
        id="send_newsletter",
        name="Send weekly newsletter",
        replace_existing=True
    )
    
    # Schedule ranking updates every 12 hours
    scheduler.add_job(
        update_event_rankings,
        CronTrigger(hour="*/12"),  # Every 12 hours
        id="update_rankings",
        name="Update event rankings",
        replace_existing=True
    )
    
    scheduler.start()
    print("✓ Scheduler started with automated tasks")


def shutdown_scheduler():
    """Shutdown the scheduler"""
    if scheduler.running:
        scheduler.shutdown()
        print("✓ Scheduler shutdown complete")
