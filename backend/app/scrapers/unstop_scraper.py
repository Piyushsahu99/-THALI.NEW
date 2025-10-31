import aiohttp
from typing import List, Dict
from datetime import datetime


class UnstopScraper:
    """Scraper for Unstop (formerly Dare2Compete) opportunities"""
    
    BASE_URL = "https://unstop.com/api/public"
    
    async def scrape_events(self) -> List[Dict]:
        """
        Scrape opportunities from Unstop
        
        Returns:
            List of event dictionaries
        """
        events = []
        
        try:
            # Note: Unstop requires authentication for API access
            # This is a placeholder implementation
            print("⚠ Unstop scraping requires API authentication")
            
            # Return sample data for demo
            events = await get_sample_unstop_events()
            print(f"✓ Loaded {len(events)} sample events from Unstop")
            
        except Exception as e:
            print(f"Error scraping Unstop: {e}")
        
        return events


async def get_sample_unstop_events() -> List[Dict]:
    """Generate sample Unstop events for demo"""
    return [
        {
            "title": "National Coding Championship 2025",
            "description": "Compete with the best coders across India. Win exciting prizes and internship opportunities.",
            "url": "https://unstop.com/competitions",
            "deadline": "2025-11-25T23:59:59",
            "prize": "₹5,00,000",
            "location": "India",
            "platform": "Unstop",
            "category": "Competition",
            "difficulty": "Intermediate",
            "tags": ["coding", "competition", "india"],
            "scraped_from": "unstop"
        },
        {
            "title": "Tech Scholarship Program 2025",
            "description": "Full scholarship for undergraduate students pursuing computer science",
            "url": "https://unstop.com/scholarships",
            "deadline": "2025-12-01T23:59:59",
            "prize": "Full Tuition",
            "location": "India",
            "platform": "Unstop",
            "category": "Scholarship",
            "difficulty": "Beginner",
            "tags": ["scholarship", "education", "CS"],
            "scraped_from": "unstop"
        },
        {
            "title": "Summer Internship Program - Tech Giants",
            "description": "Internship opportunities at leading tech companies for 2025 summer",
            "url": "https://unstop.com/internships",
            "deadline": "2025-11-20T23:59:59",
            "prize": "Stipend + PPO",
            "location": "Multiple Cities",
            "platform": "Unstop",
            "category": "Internship",
            "difficulty": "Intermediate",
            "tags": ["internship", "tech", "career"],
            "scraped_from": "unstop"
        }
    ]
