import { useState, useEffect } from 'react';
import { useAuth } from '@clerk/clerk-react';
import axios from '../utils/axios';
import RepositoryCard from './RepositoryCard';
import { HeroHeader } from './header';

const Dashboard = () => {
  const { getToken } = useAuth();
  const [repositories, setRepositories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [pagination, setPagination] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);

  const fetchRepositories = async (page = 1) => {
    setLoading(true);
    setError('');

    try {
      const token = await getToken();
      const response = await axios.get('/repositories', {
        params: { page, limit: 20 },
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      setRepositories(response.data.repositories);
      setPagination(response.data.pagination);
      setCurrentPage(page);
    } catch (err) {
      setError('Failed to fetch starred repositories');
      console.error('Fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleUnstar = async (repo) => {
    try {
      const token = await getToken();
      await axios.post('/repositories/star', {
        name: repo.name,
        full_name: repo.fullName,
        description: repo.description,
        html_url: repo.htmlUrl,
        stargazers_count: repo.stargazersCount,
        language: repo.language,
        owner: { login: repo.owner }
      }, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      // Remove from local state
      setRepositories(prev => prev.filter(r => r._id !== repo._id));
      
      // Update pagination if needed
      if (pagination) {
        setPagination(prev => ({
          ...prev,
          total: prev.total - 1
        }));
      }
    } catch (error) {
      console.error('Error unstarring repository:', error);
      setError('Failed to unstar repository');
    }
  };

  useEffect(() => {
    fetchRepositories();
  }, []);

  const handlePageChange = (page) => {
    fetchRepositories(page);
  };

  const renderPagination = () => {
    if (!pagination || pagination.pages <= 1) return null;

    const pages = [];
    const maxVisiblePages = 5;
    let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
    let endPage = Math.min(pagination.pages, startPage + maxVisiblePages - 1);

    if (endPage - startPage + 1 < maxVisiblePages) {
      startPage = Math.max(1, endPage - maxVisiblePages + 1);
    }

    for (let i = startPage; i <= endPage; i++) {
      pages.push(
        <button
          key={i}
          onClick={() => handlePageChange(i)}
          className={`px-2 sm:px-3 py-1 sm:py-2 mx-0.5 sm:mx-1 rounded-md text-xs sm:text-sm font-medium transition-colors ${
            i === currentPage 
              ? 'bg-blue-600 text-white' 
              : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
          }`}
          disabled={loading}
        >
          {i}
        </button>
      );
    }

    return (
      <div className="flex flex-col sm:flex-row justify-center items-center space-y-2 sm:space-y-0 sm:space-x-2 mt-8 px-4 sm:px-0">
        <button
          onClick={() => handlePageChange(currentPage - 1)}
          disabled={currentPage === 1 || loading}
          className="w-full sm:w-auto px-4 py-2 bg-white text-gray-700 border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-sm sm:text-base"
        >
          Previous
        </button>
        <div className="flex flex-wrap justify-center gap-1 sm:gap-0">
          {pages}
        </div>
        <button
          onClick={() => handlePageChange(currentPage + 1)}
          disabled={currentPage === pagination.pages || loading}
          className="w-full sm:w-auto px-4 py-2 bg-white text-gray-700 border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-sm sm:text-base"
        >
          Next
        </button>
      </div>
    );
  };

  if (loading && repositories.length === 0) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <>
      <HeroHeader />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pt-24">
        <div className="text-center mb-8 px-4 sm:px-6">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Starred Repositories
          </h1>
          <p className="text-lg sm:text-xl text-gray-600">
            Your collection of starred GitHub repositories
          </p>
        </div>

      {error && (
        <div className="max-w-2xl mx-auto mb-6 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mx-4 sm:mx-auto">
          {error}
        </div>
      )}

      {pagination && (
        <div className="text-center mb-6 bg-blue-50 border border-blue-200 text-blue-800 px-4 py-3 rounded-lg mx-4 sm:mx-auto max-w-2xl">
          <p className="text-sm sm:text-base">
            Total: {pagination.total} repositories 
            (Page {pagination.page} of {pagination.pages})
          </p>
        </div>
      )}

      {repositories.length === 0 && !loading ? (
        <div className="text-center py-12 px-4 sm:px-6">
          <div className="text-5xl sm:text-6xl mb-4">⭐</div>
          <h3 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-2">No starred repositories yet</h3>
          <p className="text-base sm:text-lg text-gray-600 mb-6">Start by searching and starring some repositories!</p>
          <a 
            href="/search" 
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-medium px-6 py-3 rounded-lg transition-colors w-full sm:w-auto"
          >
            Search Repositories
          </a>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 px-4 sm:px-0">
            {repositories.map((repo, index) => (
              <RepositoryCard 
                key={`${repo.fullName}-${index}`} 
                repository={repo} 
                onStar={handleUnstar}
                showStarButton={true}
                isStarred={true}
                isDashboard={true}
              />
            ))}
          </div>
          {renderPagination()}
        </>
      )}
      </div>
    </>
  );
};

export default Dashboard;