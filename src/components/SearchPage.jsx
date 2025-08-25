import { useState } from 'react';
import { useAuth } from '@clerk/clerk-react';
import axios from '../utils/axios';
import RepositoryCard from './RepositoryCard';
import { HeroHeader } from './header';
import { Button } from '@/components/ui/button';
import { Search, BookmarkCheck, X } from 'lucide-react';

const SearchPage = () => {
  const { getToken } = useAuth();
  const [keyword, setKeyword] = useState('');
  const [repositories, setRepositories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [searchInfo, setSearchInfo] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);

  const handleSearch = async (e, page = 1) => {
    e?.preventDefault();
    
    if (!keyword.trim()) {
      setError('Please enter a keyword');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const token = await getToken();
      const response = await axios.post('/search', {
        keyword: keyword.trim(),
        page,
        perPage: 12
      }, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      if (page === 1) {
        setRepositories(response.data.repositories);
      } else {
        setRepositories(prev => [...prev, ...response.data.repositories]);
      }
      
      setSearchInfo({
        keyword: response.data.keyword,
        totalCount: response.data.totalCount,
        page: response.data.page,
        perPage: response.data.perPage
      });
      setCurrentPage(page);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to search repositories');
      console.error('Search error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleStar = async (repo) => {
    try {
      const token = await getToken();
      const response = await axios.post('/repositories/star', repo, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      // Update the repository's starred status in the search results
      setRepositories(prev => 
        prev.map(r => 
          r.html_url === repo.html_url 
            ? { ...r, isStarred: response.data.starred }
            : r
        )
      );
    } catch (error) {
      console.error('Error starring repository:', error);
      setError('Failed to star/unstar repository');
    }
  };

  const loadMore = () => {
    handleSearch(null, currentPage + 1);
  };

  return (
    <>
      <HeroHeader />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pt-24">
        <div className="text-center mb-8 px-4 sm:px-6">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Search GitHub Repositories
          </h1>
          <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto">
            Discover and star amazing open-source projects
          </p>
        </div>



        <form onSubmit={handleSearch} className="max-w-4xl mx-auto mb-8 px-4 sm:px-6">
          <div className="relative">
            {/* Google-like search bar */}
            <div className="relative bg-white rounded-full shadow-lg border border-gray-200 hover:shadow-xl transition-shadow duration-200 focus-within:shadow-xl focus-within:border-blue-500">
              <div className="flex items-center">
                <div className="pl-4 sm:pl-6 pr-2 sm:pr-3">
                  <Search className="h-4 w-4 sm:h-5 sm:w-5 text-gray-400" />
                </div>
                <input
                  type="text"
                  value={keyword}
                  onChange={(e) => setKeyword(e.target.value)}
                  placeholder="Search GitHub repositories..."
                  className="flex-1 py-3 sm:py-4 pr-2 sm:pr-4 text-base sm:text-lg bg-transparent border-none outline-none placeholder-gray-500"
                  disabled={loading}
                  autoComplete="off"
                />
                {keyword && (
                  <button
                    type="button"
                    onClick={() => setKeyword('')}
                    className="p-1.5 sm:p-2 mr-1 sm:mr-2 hover:bg-gray-100 rounded-full transition-colors"
                  >
                    <X className="h-3 w-3 sm:h-4 sm:w-4 text-gray-400" />
                  </button>
                )}
                <div className="pr-1 sm:pr-2">
                  <Button 
                    type="submit" 
                    size="sm"
                    className="rounded-full px-4 sm:px-6 py-1.5 sm:py-2 text-sm sm:text-base"
                    disabled={loading || !keyword.trim()}
                  >
                    {loading ? (
                      <div className="flex items-center">
                        <div className="animate-spin rounded-full h-3 w-3 sm:h-4 sm:w-4 border-b-2 border-white mr-1 sm:mr-2"></div>
                        <span className="hidden sm:inline">Searching</span>
                        <span className="sm:hidden">...</span>
                      </div>
                    ) : (
                      'Search'
                    )}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </form>

        {error && (
          <div className="max-w-2xl mx-auto mb-6 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mx-4 sm:mx-auto">
            {error}
          </div>
        )}

        {searchInfo && (
          <div className="max-w-2xl mx-auto mb-6 bg-blue-50 border border-blue-200 text-blue-800 px-4 py-3 rounded-lg text-center mx-4 sm:mx-auto">
            <p className="text-sm sm:text-base">
              Found {searchInfo.totalCount.toLocaleString()} repositories for "{searchInfo.keyword}"
              {searchInfo.totalCount > repositories.length && 
                ` (showing ${repositories.length})`
              }
            </p>
          </div>
        )}

        {loading && repositories.length === 0 && (
          <div className="flex justify-center items-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-8 px-4 sm:px-0">
          {repositories.map((repo, index) => (
            <RepositoryCard 
              key={`${repo.full_name}-${index}`} 
              repository={repo} 
              onStar={handleStar}
              showStarButton={true}
            />
          ))}
        </div>

        {searchInfo && repositories.length < searchInfo.totalCount && (
          <div className="text-center px-4 sm:px-0">
            <Button 
              onClick={loadMore} 
              variant="outline"
              size="lg"
              className="w-full sm:w-auto"
              disabled={loading}
            >
              {loading ? 'Loading...' : 'Load More'}
            </Button>
          </div>
        )}

        {repositories.length === 0 && !loading && !searchInfo && (
          <div className="text-center py-12 px-4 sm:px-0">
            <Search className="mx-auto h-10 w-10 sm:h-12 sm:w-12 text-gray-400 mb-4" />
            <h3 className="text-base sm:text-lg font-medium text-gray-900 mb-2">Start exploring repositories</h3>
            <p className="text-sm sm:text-base text-gray-500">Enter a keyword above to search for GitHub repositories</p>
          </div>
        )}
      </div>
    </>
  );
};

export default SearchPage;