// Type definitions for AITD.Events

export interface Event {
  id: string;
  title: string;
  description: string;
  category: EventCategory;
  platform: string;
  url: string;
  deadline: string;
  start_date?: string;
  end_date?: string;
  prize?: string;
  location: string;
  difficulty: EventDifficulty;
  tags: string[];
  status?: EventStatus;
  views?: number;
  applications?: number;
  relevance_score?: number;
  created_at?: string;
  updated_at?: string;
  scraped_from?: string;
  verified?: boolean;
}

export enum EventCategory {
  HACKATHON = "Hackathon",
  SCHOLARSHIP = "Scholarship",
  INTERNSHIP = "Internship",
  CONFERENCE = "Conference",
  WORKSHOP = "Workshop",
  COMPETITION = "Competition",
  AI_ML = "AI/ML",
  WEB3 = "Web3",
  OTHER = "Other",
}

export enum EventDifficulty {
  BEGINNER = "Beginner",
  INTERMEDIATE = "Intermediate",
  ADVANCED = "Advanced",
}

export enum EventStatus {
  UPCOMING = "Upcoming",
  ACTIVE = "Active",
  ENDED = "Ended",
  CANCELLED = "Cancelled",
}

export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  timestamp?: string;
}

export interface ChatResponse {
  response: string;
  suggested_events?: Event[];
  timestamp: string;
}

export interface AdminStats {
  total_events: number;
  active_users: number;
  total_engagement: number;
  conversion_rate: number;
  events_this_month?: number;
  new_users_this_month?: number;
  growth_rate?: number;
}

export interface Analytics {
  period: string;
  page_views: number;
  unique_visitors: number;
  event_applications: number;
  chat_interactions: number;
  top_categories: Array<{
    category: string;
    count: number;
  }>;
  user_engagement: {
    avg_session_duration: string;
    bounce_rate: string;
    pages_per_session: number;
  };
}

export interface AutomationStatus {
  scrapers: {
    [key: string]: {
      status: string;
      last_run: string;
      next_run: string;
      events_scraped: number;
    };
  };
  content_generator: {
    status: string;
    posts_generated_today: number;
    next_run: string;
  };
  social_scheduler: {
    status: string;
    posts_scheduled: number;
    next_post: string;
  };
  newsletter: {
    status: string;
    next_send: string;
    subscribers: number;
  };
}
