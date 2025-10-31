import google.generativeai as genai
import os
from typing import List, Dict, Optional
from dotenv import load_dotenv

load_dotenv()


class GeminiService:
    """Service for interacting with Google Gemini API"""
    
    def __init__(self):
        api_key = os.getenv("GEMINI_API_KEY")
        if api_key:
            genai.configure(api_key=api_key)
            self.model = genai.GenerativeModel('gemini-pro')
            self.enabled = True
        else:
            print("⚠ Gemini API key not found. AI features will use fallback responses.")
            self.enabled = False
    
    async def chat(self, message: str, conversation_history: List[Dict] = None) -> str:
        """
        Send a chat message to Gemini and get a response
        
        Args:
            message: User's message
            conversation_history: Previous conversation messages
            
        Returns:
            AI-generated response
        """
        if not self.enabled:
            return self._fallback_response(message)
        
        try:
            # Build context from conversation history
            context = self._build_context(conversation_history)
            
            # Create prompt with context
            prompt = f"""{context}

User Query: {message}

You are an AI assistant for AITD.Events, a platform that helps students find hackathons, tech events, scholarships, and internships. 
Provide helpful, accurate, and concise responses. If the user asks about specific events, provide relevant recommendations.
"""
            
            response = self.model.generate_content(prompt)
            return response.text
            
        except Exception as e:
            print(f"Error in Gemini chat: {e}")
            return self._fallback_response(message)
    
    async def summarize_event(self, event_data: Dict) -> str:
        """
        Generate a concise summary of an event for social media
        
        Args:
            event_data: Event information
            
        Returns:
            Summarized event description
        """
        if not self.enabled:
            return f"🚀 {event_data.get('title', 'Event')} - {event_data.get('description', '')[:100]}..."
        
        try:
            prompt = f"""Summarize this event in 2-3 engaging sentences for social media:

Title: {event_data.get('title')}
Description: {event_data.get('description')}
Prize: {event_data.get('prize', 'N/A')}
Deadline: {event_data.get('deadline')}

Make it exciting and include relevant emojis."""
            
            response = self.model.generate_content(prompt)
            return response.text
            
        except Exception as e:
            print(f"Error in event summarization: {e}")
            return f"🚀 {event_data.get('title', 'Event')}"
    
    async def categorize_event(self, title: str, description: str) -> Dict:
        """
        Use AI to categorize and tag an event
        
        Args:
            title: Event title
            description: Event description
            
        Returns:
            Dictionary with category, difficulty, and tags
        """
        if not self.enabled:
            return {
                "category": "Other",
                "difficulty": "Intermediate",
                "tags": ["tech", "event"]
            }
        
        try:
            prompt = f"""Analyze this event and provide categorization:

Title: {title}
Description: {description}

Provide response in this exact format:
Category: [Hackathon/Scholarship/Internship/Conference/Workshop/AI/ML/Web3/Other]
Difficulty: [Beginner/Intermediate/Advanced]
Tags: [comma-separated relevant tags, max 5]
"""
            
            response = self.model.generate_content(prompt)
            return self._parse_categorization(response.text)
            
        except Exception as e:
            print(f"Error in event categorization: {e}")
            return {
                "category": "Other",
                "difficulty": "Intermediate",
                "tags": ["tech"]
            }
    
    async def generate_social_post(self, event_data: Dict, platform: str) -> str:
        """
        Generate platform-specific social media post
        
        Args:
            event_data: Event information
            platform: Social media platform (twitter, linkedin, instagram)
            
        Returns:
            Generated post content
        """
        if not self.enabled:
            return f"Check out {event_data.get('title')}! 🚀"
        
        try:
            char_limits = {
                "twitter": 280,
                "linkedin": 3000,
                "instagram": 2200
            }
            
            limit = char_limits.get(platform, 280)
            
            prompt = f"""Create an engaging {platform} post for this event (max {limit} characters):

Title: {event_data.get('title')}
Description: {event_data.get('description')}
Prize: {event_data.get('prize', 'N/A')}
Deadline: {event_data.get('deadline')}
URL: {event_data.get('url')}

Include relevant hashtags and emojis. Make it compelling!"""
            
            response = self.model.generate_content(prompt)
            return response.text[:limit]
            
        except Exception as e:
            print(f"Error generating social post: {e}")
            return f"🚀 {event_data.get('title')} - Apply now!"
    
    def _build_context(self, conversation_history: List[Dict]) -> str:
        """Build conversation context from history"""
        if not conversation_history:
            return ""
        
        context = "Previous conversation:\n"
        for msg in conversation_history[-5:]:  # Last 5 messages
            role = msg.get("role", "user")
            content = msg.get("content", "")
            context += f"{role.capitalize()}: {content}\n"
        
        return context
    
    def _fallback_response(self, message: str) -> str:
        """Provide fallback response when Gemini is not available"""
        message_lower = message.lower()
        
        if "hackathon" in message_lower:
            return "I can help you find hackathons! We have various AI, Web3, and general tech hackathons available. Would you like to see beginner-friendly options or advanced challenges?"
        elif "scholarship" in message_lower:
            return "We have several scholarship opportunities for students. I can show you scholarships based on your field of study and location. What are you interested in?"
        elif "internship" in message_lower:
            return "Looking for internships? We have listings from top tech companies. Let me know your preferred domain (AI/ML, Web Development, etc.) and I'll find relevant opportunities."
        else:
            return "I'm here to help you find hackathons, events, scholarships, and internships. What are you looking for today?"
    
    def _parse_categorization(self, response_text: str) -> Dict:
        """Parse AI categorization response"""
        try:
            lines = response_text.strip().split("\n")
            result = {
                "category": "Other",
                "difficulty": "Intermediate",
                "tags": []
            }
            
            for line in lines:
                if "Category:" in line:
                    result["category"] = line.split(":")[-1].strip()
                elif "Difficulty:" in line:
                    result["difficulty"] = line.split(":")[-1].strip()
                elif "Tags:" in line:
                    tags_str = line.split(":")[-1].strip()
                    result["tags"] = [tag.strip() for tag in tags_str.split(",")]
            
            return result
        except:
            return {
                "category": "Other",
                "difficulty": "Intermediate",
                "tags": ["tech"]
            }


# Singleton instance
gemini_service = GeminiService()
