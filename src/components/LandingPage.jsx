import { SignInButton } from '@clerk/clerk-react';

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center px-4">
      <div className="max-w-4xl mx-auto text-center">
        <div className="mb-8">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            GitHub Repository
            <span className="text-blue-600 block">Search & Store</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Discover, search, and save GitHub repositories to your personal database. 
            Track your favorite projects and explore new technologies.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="text-3xl mb-4">🔍</div>
            <h3 className="text-xl font-semibold mb-2">Smart Search</h3>
            <p className="text-gray-600">
              Search GitHub repositories by keywords and discover trending projects
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="text-3xl mb-4">💾</div>
            <h3 className="text-xl font-semibold mb-2">Save & Organize</h3>
            <p className="text-gray-600">
              Store your search results and build your personal repository collection
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="text-3xl mb-4">📊</div>
            <h3 className="text-xl font-semibold mb-2">Dashboard View</h3>
            <p className="text-gray-600">
              View all your saved repositories with detailed information and stats
            </p>
          </div>
        </div>

        <div className="space-y-4">
          <SignInButton mode="modal">
            <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 px-8 rounded-lg text-lg transition-colors duration-200 shadow-lg hover:shadow-xl">
              Get Started - Sign In
            </button>
          </SignInButton>
          <p className="text-gray-500">
            Sign in to start searching and saving repositories
          </p>
        </div>

        <div className="mt-16 grid md:grid-cols-2 gap-8 text-left">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h4 className="font-semibold text-lg mb-3 text-gray-900">Features</h4>
            <ul className="space-y-2 text-gray-600">
              <li className="flex items-center">
                <span className="text-green-500 mr-2">✓</span>
                Real-time GitHub API integration
              </li>
              <li className="flex items-center">
                <span className="text-green-500 mr-2">✓</span>
                Persistent data storage
              </li>
              <li className="flex items-center">
                <span className="text-green-500 mr-2">✓</span>
                Responsive design
              </li>
              <li className="flex items-center">
                <span className="text-green-500 mr-2">✓</span>
                Pagination support
              </li>
            </ul>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h4 className="font-semibold text-lg mb-3 text-gray-900">Tech Stack</h4>
            <ul className="space-y-2 text-gray-600">
              <li className="flex items-center">
                <span className="text-blue-500 mr-2">⚛️</span>
                React with modern hooks
              </li>
              <li className="flex items-center">
                <span className="text-green-500 mr-2">🟢</span>
                Node.js & Express backend
              </li>
              <li className="flex items-center">
                <span className="text-green-600 mr-2">🍃</span>
                MongoDB database
              </li>
              <li className="flex items-center">
                <span className="text-purple-500 mr-2">🎨</span>
                Tailwind CSS styling
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;