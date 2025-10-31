import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export function formatDeadline(dateString: string): string {
  const deadline = new Date(dateString);
  const now = new Date();
  const diffTime = deadline.getTime() - now.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays < 0) return "Expired";
  if (diffDays === 0) return "Today";
  if (diffDays === 1) return "Tomorrow";
  if (diffDays < 7) return `${diffDays} days left`;
  if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks left`;
  return formatDate(dateString);
}

export function getCategoryColor(category: string): string {
  const colors: Record<string, string> = {
    "AI/ML": "bg-blue-100 text-blue-700",
    "Web3": "bg-purple-100 text-purple-700",
    "Scholarship": "bg-green-100 text-green-700",
    "Internship": "bg-orange-100 text-orange-700",
    "Hackathon": "bg-red-100 text-red-700",
    "Competition": "bg-yellow-100 text-yellow-700",
    "Workshop": "bg-pink-100 text-pink-700",
  };
  return colors[category] || "bg-gray-100 text-gray-700";
}

export function getDifficultyColor(difficulty: string): string {
  const colors: Record<string, string> = {
    "Beginner": "bg-green-100 text-green-700",
    "Intermediate": "bg-yellow-100 text-yellow-700",
    "Advanced": "bg-red-100 text-red-700",
  };
  return colors[difficulty] || "bg-gray-100 text-gray-700";
}

export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + "...";
}
