// API client for AITD.Events backend

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export interface Event {
  id: string;
  title: string;
  description: string;
  category: string;
  platform: string;
  url: string;
  deadline: string;
  prize: string;
  location: string;
  difficulty: string;
  tags: string[];
  status?: string;
  views?: number;
  applications?: number;
}

export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

export interface ChatResponse {
  response: string;
  suggested_events?: Event[];
  timestamp: string;
}

// Events API
export const eventsApi = {
  async getAll(filters?: {
    category?: string;
    difficulty?: string;
    location?: string;
    search?: string;
  }): Promise<Event[]> {
    const params = new URLSearchParams();
    if (filters?.category) params.append("category", filters.category);
    if (filters?.difficulty) params.append("difficulty", filters.difficulty);
    if (filters?.location) params.append("location", filters.location);
    if (filters?.search) params.append("search", filters.search);

    const response = await fetch(`${API_BASE_URL}/api/events?${params}`);
    if (!response.ok) throw new Error("Failed to fetch events");
    return response.json();
  },

  async getById(id: string): Promise<Event> {
    const response = await fetch(`${API_BASE_URL}/api/events/${id}`);
    if (!response.ok) throw new Error("Failed to fetch event");
    return response.json();
  },

  async incrementView(id: string): Promise<void> {
    await fetch(`${API_BASE_URL}/api/events/${id}/view`, { method: "POST" });
  },

  async recordApplication(id: string): Promise<void> {
    await fetch(`${API_BASE_URL}/api/events/${id}/apply`, { method: "POST" });
  },
};

// Chat API
export const chatApi = {
  async sendMessage(
    message: string,
    conversationHistory: ChatMessage[] = []
  ): Promise<ChatResponse> {
    const response = await fetch(`${API_BASE_URL}/api/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        message,
        conversation_history: conversationHistory,
      }),
    });

    if (!response.ok) throw new Error("Failed to send message");
    return response.json();
  },

  async summarizeEvent(eventData: Partial<Event>): Promise<string> {
    const response = await fetch(`${API_BASE_URL}/api/chat/summarize`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(eventData),
    });

    if (!response.ok) throw new Error("Failed to summarize event");
    const data = await response.json();
    return data.summary;
  },
};

// Admin API
export const adminApi = {
  async getStats(): Promise<any> {
    const response = await fetch(`${API_BASE_URL}/api/admin/stats`);
    if (!response.ok) throw new Error("Failed to fetch stats");
    return response.json();
  },

  async getAnalytics(days: number = 30): Promise<any> {
    const response = await fetch(
      `${API_BASE_URL}/api/admin/analytics?days=${days}`
    );
    if (!response.ok) throw new Error("Failed to fetch analytics");
    return response.json();
  },

  async getRecentEvents(limit: number = 10): Promise<any> {
    const response = await fetch(
      `${API_BASE_URL}/api/admin/events/recent?limit=${limit}`
    );
    if (!response.ok) throw new Error("Failed to fetch recent events");
    return response.json();
  },
};

// Automation API
export const automationApi = {
  async getStatus(): Promise<any> {
    const response = await fetch(`${API_BASE_URL}/api/automation/status`);
    if (!response.ok) throw new Error("Failed to fetch automation status");
    return response.json();
  },

  async triggerScraping(): Promise<any> {
    const response = await fetch(
      `${API_BASE_URL}/api/automation/scrape/trigger`,
      { method: "POST" }
    );
    if (!response.ok) throw new Error("Failed to trigger scraping");
    return response.json();
  },

  async generateContent(
    eventId: string,
    platforms: string[]
  ): Promise<any> {
    const response = await fetch(
      `${API_BASE_URL}/api/automation/content/generate`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ event_id: eventId, platforms }),
      }
    );
    if (!response.ok) throw new Error("Failed to generate content");
    return response.json();
  },
};
