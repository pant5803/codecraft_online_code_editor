import React, { useState, useEffect } from 'react';
import { FiSearch, FiFilter, FiPlus, FiEdit, FiTrash2, FiStar, FiEye, FiGlobe } from 'react-icons/fi';
import axios from 'axios';
import toast from 'react-hot-toast';
import LoadingSpinner from '../common/LoadingSpinner';

const CodeLibrary = () => {
  const [codes, setCodes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [language, setLanguage] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    fetchCodes();
  }, [currentPage, filter, language, search]);

  const fetchCodes = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams({
        page: currentPage,
        limit: 10,
        search,
        folder: filter,
        language
      });

      const response = await axios.get(`/api/code/my-codes?${params}`);
      setCodes(response.data.codes);
      setTotalPages(response.data.pagination.total);
    } catch (error) {
      console.error('Error fetching codes:', error);
      toast.error('Failed to load code snippets');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this code snippet?')) {
      return;
    }

    try {
      await axios.delete(`/api/code/${id}`);
      toast.success('Code snippet deleted successfully');
      fetchCodes();
    } catch (error) {
      console.error('Error deleting code:', error);
      toast.error('Failed to delete code snippet');
    }
  };

  const toggleFavorite = async (id) => {
    try {
      await axios.patch(`/api/code/${id}/favorite`);
      fetchCodes();
    } catch (error) {
      console.error('Error toggling favorite:', error);
      toast.error('Failed to update favorite status');
    }
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold text-text-primary">My Library</h1>
        <button className="btn btn-primary">
          <FiPlus />
          New Snippet
        </button>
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
                placeholder="Search snippets..."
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

          {/* Folder Filter */}
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="input w-full md:w-48"
          >
            <option value="all">All Folders</option>
            <option value="root">Root</option>
            <option value="favorites">Favorites</option>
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
                    {code.isPublic && <FiGlobe className="text-success-color" size={16} />}
                    {code.favorite && <FiStar className="text-warning-color" size={16} />}
                  </div>
                  <p className="text-text-secondary text-sm mb-3">{code.description}</p>
                  <div className="flex items-center gap-4 text-sm text-text-muted">
                    <span className="capitalize">{code.language}</span>
                    <span>•</span>
                    <span>{code.code.split('\n').length} lines</span>
                    <span>•</span>
                    <span>{new Date(code.updatedAt).toLocaleDateString()}</span>
                    {code.folder !== 'root' && (
                      <>
                        <span>•</span>
                        <span>{code.folder}</span>
                      </>
                    )}
                  </div>
                  {code.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-2">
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
                  <button
                    onClick={() => toggleFavorite(code._id)}
                    className={`p-2 rounded transition-colors ${
                      code.favorite
                        ? 'text-warning-color hover:bg-warning-color hover:bg-opacity-10'
                        : 'text-text-secondary hover:text-text-primary hover:bg-surface-dark'
                    }`}
                  >
                    <FiStar size={16} />
                  </button>
                  <button className="p-2 text-text-secondary hover:text-text-primary hover:bg-surface-dark rounded transition-colors">
                    <FiEdit size={16} />
                  </button>
                  <button
                    onClick={() => handleDelete(code._id)}
                    className="p-2 text-text-secondary hover:text-error-color hover:bg-error-color hover:bg-opacity-10 rounded transition-colors"
                  >
                    <FiTrash2 size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="card text-center py-12">
          <FiBook className="text-text-muted mx-auto mb-4" size={48} />
          <h3 className="text-text-primary font-semibold mb-2">No code snippets found</h3>
          <p className="text-text-secondary mb-4">
            {search || filter !== 'all' || language !== 'all'
              ? 'Try adjusting your search or filters'
              : 'Start by creating your first code snippet'}
          </p>
          <button className="btn btn-primary">
            <FiPlus />
            Create First Snippet
          </button>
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

export default CodeLibrary; 