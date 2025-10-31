from fastapi import APIRouter, HTTPException
from app.models.chat import ChatRequest, ChatResponse
from app.services.gemini_service import gemini_service
from datetime import datetime

router = APIRouter()


@router.post("/", response_model=ChatResponse)
async def chat(request: ChatRequest):
    """
    Handle chat requests with AI assistant
    
    Args:
        request: Chat request with message and conversation history
        
    Returns:
        AI-generated response with optional event suggestions
    """
    
    try:
        # Get AI response from Gemini
        response_text = await gemini_service.chat(
            message=request.message,
            conversation_history=[msg.dict() for msg in request.conversation_history]
        )
        
        # Analyze query to suggest relevant events
        suggested_events = await _get_relevant_events(request.message)
        
        return ChatResponse(
            response=response_text,
            suggested_events=suggested_events,
            timestamp=datetime.utcnow()
        )
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Chat error: {str(e)}")


async def _get_relevant_events(query: str) -> list:
    """
    Analyze query and return relevant events
    
    Args:
        query: User's query
        
    Returns:
        List of relevant events
    """
    query_lower = query.lower()
    
    # Simple keyword matching - in production, use vector similarity
    events = []
    
    if "ai" in query_lower or "machine learning" in query_lower or "ml" in query_lower:
        events.append({
            "id": "1",
            "title": "AI Innovation Hackathon 2025",
            "category": "AI/ML",
            "deadline": "2025-11-30",
            "prize": "$50,000"
        })
    
    if "web3" in query_lower or "blockchain" in query_lower:
        events.append({
            "id": "2",
            "title": "Web3 Builder Challenge",
            "category": "Web3",
            "deadline": "2025-12-15",
            "prize": "$30,000"
        })
    
    if "scholarship" in query_lower:
        events.append({
            "id": "3",
            "title": "Tech Scholarship Program 2025",
            "category": "Scholarship",
            "deadline": "2025-12-01",
            "prize": "Full Tuition"
        })
    
    if "internship" in query_lower:
        events.append({
            "id": "4",
            "title": "Summer Internship Program",
            "category": "Internship",
            "deadline": "2025-11-20",
            "prize": "Stipend + PPO"
        })
    
    return events[:3]  # Return top 3 relevant events


@router.post("/summarize")
async def summarize_event(event_data: dict):
    """
    Generate a summary for an event
    
    Args:
        event_data: Event information
        
    Returns:
        Summarized event description
    """
    
    try:
        summary = await gemini_service.summarize_event(event_data)
        return {"summary": summary}
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Summarization error: {str(e)}")


@router.post("/categorize")
async def categorize_event(title: str, description: str):
    """
    Use AI to categorize an event
    
    Args:
        title: Event title
        description: Event description
        
    Returns:
        Category, difficulty, and tags
    """
    
    try:
        categorization = await gemini_service.categorize_event(title, description)
        return categorization
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Categorization error: {str(e)}")
