import { useState } from 'react';

const RepositoryCard = ({ 
  repository, 
  onStar, 
  showStarButton = false, 
  isStarred: initialStarred = false,
  isDashboard = false 
}) => {
  const [isStarred, setIsStarred] = useState(initialStarred || repository.isStarred);
  const [isLoading, setIsLoading] = useState(false);

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const formatNumber = (num) => {
    if (!num && num !== 0) return '0';
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'k';
    }
    return num.toString();
  };

  const handleStar = async () => {
    if (!onStar) return;
    
    setIsLoading(true);
    try {
      await onStar(repository);
      if (!isDashboard) {
        setIsStarred(!isStarred);
      }
    } catch (error) {
      console.error('Error starring repository:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Get repository data based on whether it's from search or dashboard
  const repoData = {
    name: repository.name,
    fullName: repository.fullName || repository.full_name,
    description: repository.description,
    htmlUrl: repository.htmlUrl || repository.html_url,
    stargazersCount: repository.stargazersCount || repository.stargazers_count || 0,
    language: repository.language,
    owner: repository.owner?.login || repository.owner,
    starredAt: repository.starredAt
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-lg hover:-translate-y-1 transition-all duration-200">
      <div className="flex justify-between items-start mb-3">
        <h3 className="text-lg font-semibold flex-1 mr-3">
          <a 
            href={repoData.htmlUrl} 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-blue-600 hover:text-blue-800 hover:underline transition-colors"
          >
            {repoData.name}
          </a>
        </h3>
        {showStarButton && (
          <button
            onClick={handleStar}
            disabled={isLoading}
            className={`flex items-center px-3 py-1 rounded-full text-sm font-medium transition-colors ${
              isStarred || isDashboard
                ? 'bg-yellow-500 hover:bg-yellow-600 text-white' 
                : 'bg-gray-200 hover:bg-gray-300 text-gray-700'
            } ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            <svg 
              className={`w-4 h-4 mr-1 ${isStarred || isDashboard ? 'fill-current' : 'stroke-current fill-none'}`} 
              viewBox="0 0 24 24"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" 
              />
            </svg>
            {isLoading ? '...' : (isStarred || isDashboard ? 'Starred' : 'Star')}
          </button>
        )}
      </div>
      
      <p className="text-gray-600 text-sm font-mono mb-3">{repoData.fullName}</p>
      
      {repoData.description && (
        <p className="text-gray-700 text-sm line-clamp-3 mb-4 leading-relaxed">
          {repoData.description}
        </p>
      )}
      
      <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
        <div className="flex items-center gap-1">
          <span className="text-yellow-500">⭐</span>
          <span className="font-medium text-gray-900">{formatNumber(repoData.stargazersCount)}</span>
        </div>
        
        {repoData.language && (
          <div className="flex items-center gap-2">
            <span 
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: getLanguageColor(repoData.language) }}
            ></span>
            <span className="font-medium text-gray-900">{repoData.language}</span>
          </div>
        )}
        
        {repoData.starredAt && (
          <div className="flex items-center gap-1 text-xs">
            <span className="text-gray-500">Starred:</span>
            <span className="font-medium text-gray-700">{formatDate(repoData.starredAt)}</span>
          </div>
        )}
      </div>
    </div>
  );
};

// Simple language color mapping
const getLanguageColor = (language) => {
  const colors = {
    JavaScript: '#f1e05a',
    TypeScript: '#2b7489',
    Python: '#3572A5',
    Java: '#b07219',
    'C++': '#f34b7d',
    C: '#555555',
    'C#': '#239120',
    PHP: '#4F5D95',
    Ruby: '#701516',
    Go: '#00ADD8',
    Rust: '#dea584',
    Swift: '#ffac45',
    Kotlin: '#F18E33',
    Dart: '#00B4AB',
    HTML: '#e34c26',
    CSS: '#1572B6',
    Shell: '#89e051',
    Vue: '#2c3e50',
    React: '#61dafb'
  };
  
  return colors[language] || '#586069';
};

export default RepositoryCard;