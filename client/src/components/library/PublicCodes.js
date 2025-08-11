import React, { useState, useEffect } from 'react';
import { FiSearch, FiUser, FiClock, FiEye, FiStar } from 'react-icons/fi';
import axios from 'axios';
import toast from 'react-hot-toast';
import LoadingSpinner from '../common/LoadingSpinner';

const PublicCodes = () => {
  const [codes, setCodes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [language, setLanguage] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    fetchCodes();
  }, [currentPage, language, search]);

  const fetchCodes = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams({
        page: currentPage,
        limit: 10,
        search,
        language
      });

      const response = await axios.get(`/api/code/public?${params}`);
      setCodes(response.data.codes);
      setTotalPages(response.data.pagination.total);
    } catch (error) {
      console.error('Error fetching public codes:', error);
      toast.error('Failed to load public code snippets');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-text-primary mb-2">Public Code Snippets</h1>
        <p className="text-text-secondary">Discover and explore code shared by the community</p>
      </div>

      {/* Filters */}
      <div className="card mb-6">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search */}
          <div className="flex-1">
            <div className="relative">
              <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-muted" size={18} />
              <input
                type="text"
                placeholder="Search public snippets..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="input pl-10"
              />
            </div>
          </div>

          {/* Language Filter */}
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="input w-full md:w-48"
          >
            <option value="all">All Languages</option>
            <option value="javascript">JavaScript</option>
            <option value="python">Python</option>
            <option value="java">Java</option>
            <option value="cpp">C++</option>
            <option value="c">C</option>
            <option value="csharp">C#</option>
            <option value="php">PHP</option>
            <option value="ruby">Ruby</option>
            <option value="go">Go</option>
            <option value="rust">Rust</option>
            <option value="swift">Swift</option>
            <option value="kotlin">Kotlin</option>
            <option value="typescript">TypeScript</option>
            <option value="html">HTML</option>
            <option value="css">CSS</option>
            <option value="sql">SQL</option>
            <option value="bash">Bash</option>
            <option value="powershell">PowerShell</option>
          </select>
        </div>
      </div>

      {/* Code Snippets */}
      {codes.length > 0 ? (
        <div className="space-y-4">
          {codes.map((code) => (
            <div key={code._id} className="card">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="text-text-primary font-semibold">{code.title}</h3>
                    <FiEye className="text-success-color" size={16} />
                  </div>
                  <p className="text-text-secondary text-sm mb-3">{code.description}</p>
                  
                  {/* Author Info */}
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-6 h-6 bg-primary-color rounded-full flex items-center justify-center">
                      <span className="text-white text-xs font-medium">
                        {code.user?.username?.charAt(0).toUpperCase()}
                      </span>
                    </div>
                    <span className="text-text-secondary text-sm">{code.user?.username}</span>
                    <span className="text-text-muted">•</span>
                    <span className="text-text-secondary text-sm capitalize">{code.language}</span>
                    <span className="text-text-muted">•</span>
                    <span className="text-text-secondary text-sm">{code.code.split('\n').length} lines</span>
                    <span className="text-text-muted">•</span>
                    <div className="flex items-center gap-1 text-text-secondary text-sm">
                      <FiClock size={12} />
                      <span>{new Date(code.updatedAt).toLocaleDateString()}</span>
                    </div>
                  </div>

                  {/* Tags */}
                  {code.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1">
                      {code.tags.map((tag, index) => (
                        <span
                          key={index}
                          className="px-2 py-1 bg-surface-dark text-text-secondary text-xs rounded"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
                
                <div className="flex items-center gap-2 ml-4">
                  <button className="btn btn-primary btn-sm">
                    <FiEye />
                    View
                  </button>
                  <button className="p-2 text-text-secondary hover:text-warning-color hover:bg-warning-color hover:bg-opacity-10 rounded transition-colors">
                    <FiStar size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="card text-center py-12">
          <FiEye className="text-text-muted mx-auto mb-4" size={48} />
          <h3 className="text-text-primary font-semibold mb-2">No public code snippets found</h3>
          <p className="text-text-secondary mb-4">
            {search || language !== 'all'
              ? 'Try adjusting your search or language filter'
              : 'Be the first to share a code snippet with the community'}
          </p>
          {!search && language === 'all' && (
            <button className="btn btn-primary">
              Share Your Code
            </button>
          )}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 mt-6">
          <button
            onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
            disabled={currentPage === 1}
            className="btn btn-secondary btn-sm"
          >
            Previous
          </button>
          <span className="text-text-secondary">
            Page {currentPage} of {totalPages}
          </span>
          <button
            onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
            disabled={currentPage === totalPages}
            className="btn btn-secondary btn-sm"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default PublicCodes; 