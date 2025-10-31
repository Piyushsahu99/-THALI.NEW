"use client";

import { useState } from "react";
import EventCard from "@/components/EventCard";
import ChatBot from "@/components/ChatBot";
import Header from "@/components/Header";
import FilterBar from "@/components/FilterBar";

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");

  // Sample events data - will be replaced with API calls
  const sampleEvents = [
    {
      id: "1",
      title: "AI Hackathon 2025",
      description: "Build innovative AI solutions for real-world problems",
      category: "AI/ML",
      platform: "Devpost",
      deadline: "2025-11-15",
      prize: "$10,000",
      location: "Online",
      difficulty: "Intermediate",
      tags: ["AI", "Machine Learning", "Innovation"],
    },
    {
      id: "2",
      title: "Web3 Innovation Challenge",
      description: "Create decentralized applications for the future",
      category: "Web3",
      platform: "Gitcoin",
      deadline: "2025-11-20",
      prize: "$15,000",
      location: "Global",
      difficulty: "Advanced",
      tags: ["Blockchain", "DeFi", "Smart Contracts"],
    },
    {
      id: "3",
      title: "Student Scholarship Program",
      description: "Full scholarship for computer science students",
      category: "Scholarship",
      platform: "Unstop",
      deadline: "2025-12-01",
      prize: "Full Tuition",
      location: "India",
      difficulty: "Beginner",
      tags: ["Education", "Scholarship", "CS"],
    },
  ];

  const filteredEvents = sampleEvents.filter((event) => {
    const matchesCategory = selectedCategory === "all" || event.category === selectedCategory;
    const matchesSearch = event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         event.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <section className="text-center mb-12 py-12">
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            AITD.Events
          </h1>
          <p className="text-xl text-gray-600 mb-6 max-w-2xl mx-auto">
            Your AI-powered hub for hackathons, tech events, scholarships, and innovation challenges
          </p>
          <div className="flex gap-4 justify-center">
            <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              Explore Events
            </button>
            <button className="px-6 py-3 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors">
              Get Personalized Recommendations
            </button>
          </div>
        </section>

        {/* Filter Bar */}
        <FilterBar
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />

        {/* Events Grid */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6">Trending Events</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredEvents.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
          {filteredEvents.length === 0 && (
            <div className="text-center py-12 text-gray-500">
              No events found matching your criteria
            </div>
          )}
        </section>

        {/* Stats Section */}
        <section className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <div className="text-3xl font-bold text-blue-600 mb-2">500+</div>
            <div className="text-gray-600">Active Events</div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <div className="text-3xl font-bold text-purple-600 mb-2">50K+</div>
            <div className="text-gray-600">Students</div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <div className="text-3xl font-bold text-green-600 mb-2">$2M+</div>
            <div className="text-gray-600">Prize Money</div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <div className="text-3xl font-bold text-orange-600 mb-2">100+</div>
            <div className="text-gray-600">Partners</div>
          </div>
        </section>
      </main>

      {/* AI ChatBot */}
      <ChatBot />
    </div>
  );
}
