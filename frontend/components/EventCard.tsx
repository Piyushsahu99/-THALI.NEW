interface Event {
  id: string;
  title: string;
  description: string;
  category: string;
  platform: string;
  deadline: string;
  prize: string;
  location: string;
  difficulty: string;
  tags: string[];
}

interface EventCardProps {
  event: Event;
}

export default function EventCard({ event }: EventCardProps) {
  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty.toLowerCase()) {
      case "beginner":
        return "bg-green-100 text-green-700";
      case "intermediate":
        return "bg-yellow-100 text-yellow-700";
      case "advanced":
        return "bg-red-100 text-red-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "AI/ML":
        return "bg-blue-100 text-blue-700";
      case "Web3":
        return "bg-purple-100 text-purple-700";
      case "Scholarship":
        return "bg-green-100 text-green-700";
      case "Internship":
        return "bg-orange-100 text-orange-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow p-6 border border-gray-100">
      {/* Header */}
      <div className="flex justify-between items-start mb-4">
        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getCategoryColor(event.category)}`}>
          {event.category}
        </span>
        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getDifficultyColor(event.difficulty)}`}>
          {event.difficulty}
        </span>
      </div>

      {/* Title & Description */}
      <h3 className="text-xl font-bold mb-2 text-gray-800">{event.title}</h3>
      <p className="text-gray-600 mb-4 line-clamp-2">{event.description}</p>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mb-4">
        {event.tags.map((tag, index) => (
          <span key={index} className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded">
            {tag}
          </span>
        ))}
      </div>

      {/* Details */}
      <div className="space-y-2 mb-4 text-sm">
        <div className="flex justify-between">
          <span className="text-gray-500">Platform:</span>
          <span className="font-semibold text-gray-700">{event.platform}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-500">Prize:</span>
          <span className="font-semibold text-green-600">{event.prize}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-500">Location:</span>
          <span className="font-semibold text-gray-700">{event.location}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-500">Deadline:</span>
          <span className="font-semibold text-red-600">{new Date(event.deadline).toLocaleDateString()}</span>
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-2">
        <button className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
          View Details
        </button>
        <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
          Save
        </button>
      </div>
    </div>
  );
}
