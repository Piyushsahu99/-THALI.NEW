import aiohttp
from bs4 import BeautifulSoup
from typing import List, Dict
from datetime import datetime
import asyncio


class DevpostScraper:
    """Scraper for Devpost hackathons"""
    
    BASE_URL = "https://devpost.com/hackathons"
    
    async def scrape_events(self) -> List[Dict]:
        """
        Scrape hackathons from Devpost
        
        Returns:
            List of event dictionaries
        """
        events = []
        
        try:
            async with aiohttp.ClientSession() as session:
                async with session.get(self.BASE_URL, timeout=30) as response:
                    if response.status != 200:
                        print(f"Failed to fetch Devpost: {response.status}")
                        return events
                    
                    html = await response.text()
                    soup = BeautifulSoup(html, 'html.parser')
                    
                    # Find hackathon cards
                    hackathon_cards = soup.find_all('div', class_='hackathon-tile')
                    
                    for card in hackathon_cards[:20]:  # Limit to 20 events
                        try:
                            event = self._parse_hackathon_card(card)
                            if event:
                                events.append(event)
                        except Exception as e:
                            print(f"Error parsing Devpost card: {e}")
                            continue
                    
                    print(f"✓ Scraped {len(events)} events from Devpost")
                    
        except asyncio.TimeoutError:
            print("Timeout while scraping Devpost")
        except Exception as e:
            print(f"Error scraping Devpost: {e}")
        
        return events
    
    def _parse_hackathon_card(self, card) -> Dict:
        """Parse individual hackathon card"""
        try:
            # Extract title
            title_elem = card.find('h3')
            title = title_elem.text.strip() if title_elem else "Untitled Hackathon"
            
            # Extract URL
            link_elem = card.find('a', href=True)
            url = f"https://devpost.com{link_elem['href']}" if link_elem else ""
            
            # Extract description
            desc_elem = card.find('p', class_='hackathon-description')
            description = desc_elem.text.strip() if desc_elem else ""
            
            # Extract deadline
            deadline_elem = card.find('span', class_='submission-deadline')
            deadline_str = deadline_elem.text.strip() if deadline_elem else ""
            
            # Extract prize
            prize_elem = card.find('span', class_='prize-amount')
            prize = prize_elem.text.strip() if prize_elem else "N/A"
            
            # Extract location
            location_elem = card.find('span', class_='hackathon-location')
            location = location_elem.text.strip() if location_elem else "Online"
            
            return {
                "title": title,
                "description": description or "Exciting hackathon opportunity",
                "url": url,
                "deadline": self._parse_deadline(deadline_str),
                "prize": prize,
                "location": location,
                "platform": "Devpost",
                "category": "Hackathon",
                "difficulty": "Intermediate",
                "tags": ["hackathon", "coding", "innovation"],
                "scraped_from": "devpost"
            }
            
        except Exception as e:
            print(f"Error parsing hackathon card: {e}")
            return None
    
    def _parse_deadline(self, deadline_str: str) -> str:
        """Parse deadline string to ISO format"""
        try:
            # This is a simplified parser - in production, use proper date parsing
            if deadline_str:
                # Try to extract date information
                return datetime.utcnow().isoformat()
            return datetime.utcnow().isoformat()
        except:
            return datetime.utcnow().isoformat()


# Sample data generator for demo purposes
async def get_sample_devpost_events() -> List[Dict]:
    """Generate sample Devpost events for demo"""
    return [
        {
            "title": "AI Innovation Hackathon 2025",
            "description": "Build innovative AI solutions that solve real-world problems. $50,000 in prizes!",
            "url": "https://devpost.com/hackathons",
            "deadline": "2025-11-30T23:59:59",
            "prize": "$50,000",
            "location": "Online",
            "platform": "Devpost",
            "category": "AI/ML",
            "difficulty": "Intermediate",
            "tags": ["AI", "Machine Learning", "Innovation"],
            "scraped_from": "devpost"
        },
        {
            "title": "Web3 Builder Challenge",
            "description": "Create the next generation of decentralized applications",
            "url": "https://devpost.com/hackathons",
            "deadline": "2025-12-15T23:59:59",
            "prize": "$30,000",
            "location": "Global",
            "platform": "Devpost",
            "category": "Web3",
            "difficulty": "Advanced",
            "tags": ["Web3", "Blockchain", "DeFi"],
            "scraped_from": "devpost"
        }
    ]
