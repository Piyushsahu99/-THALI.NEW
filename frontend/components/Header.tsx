export default function Header() {
  return (
    <header className="bg-white shadow-sm border-b">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">AI</span>
            </div>
            <span className="text-xl font-bold">AITD.Events</span>
          </div>
          
          <div className="hidden md:flex items-center space-x-6">
            <a href="#" className="text-gray-600 hover:text-blue-600 transition-colors">Events</a>
            <a href="#" className="text-gray-600 hover:text-blue-600 transition-colors">Hackathons</a>
            <a href="#" className="text-gray-600 hover:text-blue-600 transition-colors">Scholarships</a>
            <a href="#" className="text-gray-600 hover:text-blue-600 transition-colors">Internships</a>
            <a href="/admin" className="text-gray-600 hover:text-blue-600 transition-colors">Admin</a>
          </div>

          <div className="flex items-center space-x-4">
            <button className="px-4 py-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
              Sign In
            </button>
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              Get Started
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
}
