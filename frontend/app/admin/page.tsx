"use client";

import { useState } from "react";
import Header from "@/components/Header";

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("overview");

  // Sample analytics data
  const stats = {
    totalEvents: 523,
    activeUsers: 12450,
    totalEngagement: 45678,
    conversionRate: 23.5,
  };

  const recentEvents = [
    { id: 1, title: "AI Hackathon 2025", status: "Active", views: 1234, applications: 456 },
    { id: 2, title: "Web3 Challenge", status: "Active", views: 987, applications: 234 },
    { id: 3, title: "Student Scholarship", status: "Pending", views: 2345, applications: 789 },
  ];

  const trendingTopics = [
    { topic: "AI/ML", count: 234, trend: "+12%" },
    { topic: "Web3", count: 189, trend: "+8%" },
    { topic: "Blockchain", count: 156, trend: "+15%" },
    { topic: "Cloud Computing", count: 134, trend: "+5%" },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Admin Dashboard</h1>
          <p className="text-gray-600">Manage and monitor AITD.Events platform</p>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-8 border-b">
          {["overview", "events", "analytics", "automation", "settings"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 font-semibold capitalize transition-colors ${
                activeTab === tab
                  ? "text-blue-600 border-b-2 border-blue-600"
                  : "text-gray-600 hover:text-blue-600"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Overview Tab */}
        {activeTab === "overview" && (
          <div className="space-y-6">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="bg-white p-6 rounded-lg shadow-md">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-600">Total Events</span>
                  <span className="text-2xl">📅</span>
                </div>
                <div className="text-3xl font-bold text-blue-600">{stats.totalEvents}</div>
                <div className="text-sm text-green-600 mt-2">+12% from last month</div>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-md">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-600">Active Users</span>
                  <span className="text-2xl">👥</span>
                </div>
                <div className="text-3xl font-bold text-purple-600">{stats.activeUsers.toLocaleString()}</div>
                <div className="text-sm text-green-600 mt-2">+18% from last month</div>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-md">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-600">Total Engagement</span>
                  <span className="text-2xl">📊</span>
                </div>
                <div className="text-3xl font-bold text-green-600">{stats.totalEngagement.toLocaleString()}</div>
                <div className="text-sm text-green-600 mt-2">+25% from last month</div>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-md">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-600">Conversion Rate</span>
                  <span className="text-2xl">🎯</span>
                </div>
                <div className="text-3xl font-bold text-orange-600">{stats.conversionRate}%</div>
                <div className="text-sm text-green-600 mt-2">+3% from last month</div>
              </div>
            </div>

            {/* Recent Events */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-bold mb-4">Recent Events</h2>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3 px-4">Event Title</th>
                      <th className="text-left py-3 px-4">Status</th>
                      <th className="text-left py-3 px-4">Views</th>
                      <th className="text-left py-3 px-4">Applications</th>
                      <th className="text-left py-3 px-4">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentEvents.map((event) => (
                      <tr key={event.id} className="border-b hover:bg-gray-50">
                        <td className="py-3 px-4 font-semibold">{event.title}</td>
                        <td className="py-3 px-4">
                          <span className={`px-3 py-1 rounded-full text-xs ${
                            event.status === "Active" 
                              ? "bg-green-100 text-green-700" 
                              : "bg-yellow-100 text-yellow-700"
                          }`}>
                            {event.status}
                          </span>
                        </td>
                        <td className="py-3 px-4">{event.views.toLocaleString()}</td>
                        <td className="py-3 px-4">{event.applications.toLocaleString()}</td>
                        <td className="py-3 px-4">
                          <button className="text-blue-600 hover:underline">Edit</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Trending Topics */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-bold mb-4">Trending Topics</h2>
              <div className="space-y-4">
                {trendingTopics.map((item, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center font-bold text-blue-600">
                        #{index + 1}
                      </div>
                      <div>
                        <div className="font-semibold">{item.topic}</div>
                        <div className="text-sm text-gray-600">{item.count} mentions</div>
                      </div>
                    </div>
                    <div className="text-green-600 font-semibold">{item.trend}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Automation Tab */}
        {activeTab === "automation" && (
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-bold mb-4">Automation Status</h2>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg border border-green-200">
                  <div className="flex items-center gap-4">
                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                    <div>
                      <div className="font-semibold">Event Scraping Agent</div>
                      <div className="text-sm text-gray-600">Last run: 2 hours ago</div>
                    </div>
                  </div>
                  <span className="text-green-600 font-semibold">Active</span>
                </div>

                <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg border border-green-200">
                  <div className="flex items-center gap-4">
                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                    <div>
                      <div className="font-semibold">AI Content Generator</div>
                      <div className="text-sm text-gray-600">Last run: 1 hour ago</div>
                    </div>
                  </div>
                  <span className="text-green-600 font-semibold">Active</span>
                </div>

                <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <div className="flex items-center gap-4">
                    <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                    <div>
                      <div className="font-semibold">Social Media Scheduler</div>
                      <div className="text-sm text-gray-600">Next run: in 3 hours</div>
                    </div>
                  </div>
                  <span className="text-blue-600 font-semibold">Scheduled</span>
                </div>

                <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <div className="flex items-center gap-4">
                    <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                    <div>
                      <div className="font-semibold">Newsletter Generator</div>
                      <div className="text-sm text-gray-600">Next run: Tomorrow at 9 AM</div>
                    </div>
                  </div>
                  <span className="text-blue-600 font-semibold">Scheduled</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-bold mb-4">Recent Automation Logs</h2>
              <div className="space-y-2 text-sm font-mono">
                <div className="p-2 bg-gray-50 rounded">[2025-10-31 10:30] ✓ Scraped 45 new events from Devpost</div>
                <div className="p-2 bg-gray-50 rounded">[2025-10-31 10:15] ✓ Generated 12 social media posts</div>
                <div className="p-2 bg-gray-50 rounded">[2025-10-31 09:45] ✓ Sent 234 personalized recommendations</div>
                <div className="p-2 bg-gray-50 rounded">[2025-10-31 09:30] ✓ Updated event rankings</div>
              </div>
            </div>
          </div>
        )}

        {/* Other tabs placeholder */}
        {activeTab !== "overview" && activeTab !== "automation" && (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <h2 className="text-2xl font-bold mb-4 capitalize">{activeTab} Section</h2>
            <p className="text-gray-600">This section is under development</p>
          </div>
        )}
      </div>
    </div>
  );
}
