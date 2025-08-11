import React, { useState, useEffect } from 'react';
import { FiCode, FiEye, FiStar, FiClock, FiTrendingUp } from 'react-icons/fi';
import axios from 'axios';
import LoadingSpinner from '../common/LoadingSpinner';

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await axios.get('/api/user/stats');
      setStats(response.data.stats);
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-text-primary mb-6">Dashboard</h1>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="card">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-primary-color bg-opacity-20 rounded-lg flex items-center justify-center">
              <FiCode className="text-primary-color" size={24} />
            </div>
            <div>
              <p className="text-text-secondary text-sm">Total Snippets</p>
              <p className="text-text-primary text-2xl font-bold">{stats?.totalCodes || 0}</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-success-color bg-opacity-20 rounded-lg flex items-center justify-center">
              <FiEye className="text-success-color" size={24} />
            </div>
            <div>
              <p className="text-text-secondary text-sm">Public Snippets</p>
              <p className="text-text-primary text-2xl font-bold">{stats?.publicCodes || 0}</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-warning-color bg-opacity-20 rounded-lg flex items-center justify-center">
              <FiStar className="text-warning-color" size={24} />
            </div>
            <div>
              <p className="text-text-secondary text-sm">Favorites</p>
              <p className="text-text-primary text-2xl font-bold">{stats?.favoriteCodes || 0}</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-secondary-color bg-opacity-20 rounded-lg flex items-center justify-center">
              <FiTrendingUp className="text-secondary-color" size={24} />
            </div>
            <div>
              <p className="text-text-secondary text-sm">Languages Used</p>
              <p className="text-text-primary text-2xl font-bold">{stats?.languageStats?.length || 0}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Language Distribution */}
        <div className="card">
          <h2 className="card-title mb-4">Language Distribution</h2>
          {stats?.languageStats?.length > 0 ? (
            <div className="space-y-3">
              {stats.languageStats.map((lang, index) => (
                <div key={lang._id} className="flex items-center justify-between">
                  <span className="text-text-primary font-medium capitalize">{lang._id}</span>
                  <div className="flex items-center gap-2">
                    <div className="w-24 bg-surface-dark rounded-full h-2">
                      <div
                        className="bg-primary-color h-2 rounded-full"
                        style={{
                          width: `${(lang.count / stats.totalCodes) * 100}%`
                        }}
                      ></div>
                    </div>
                    <span className="text-text-secondary text-sm w-8 text-right">{lang.count}</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-text-secondary text-center py-8">No code snippets yet</p>
          )}
        </div>

        {/* Recent Activity */}
        <div className="card">
          <h2 className="card-title mb-4">Recent Activity</h2>
          {stats?.recentCodes?.length > 0 ? (
            <div className="space-y-3">
              {stats.recentCodes.map((code) => (
                <div key={code._id} className="flex items-center justify-between p-3 bg-surface-dark rounded-lg">
                  <div className="flex-1">
                    <p className="text-text-primary font-medium">{code.title}</p>
                    <p className="text-text-secondary text-sm capitalize">{code.language}</p>
                  </div>
                  <div className="flex items-center gap-2 text-text-secondary text-sm">
                    <FiClock size={14} />
                    {new Date(code.updatedAt).toLocaleDateString()}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-text-secondary text-center py-8">No recent activity</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard; 