import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';
import api from '../services/api';
import { motion } from 'framer-motion';
import { 
  FiBriefcase, FiUsers, FiTarget, FiPlus, FiUser, FiUpload, 
  FiSearch, FiTrendingUp, FiArrowRight 
} from 'react-icons/fi';

const Dashboard = () => {
  const { theme } = useTheme();
  const [stats, setStats] = useState({
    jobs: 0,
    candidates: 0,
    matches: 0
  });
  const [loading, setLoading] = useState(true);
  const [recentJobs, setRecentJobs] = useState([]);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [jobsRes, candidatesRes, matchesRes] = await Promise.all([
          api.get('/jobs'),
          api.get('/candidates'),
          api.get('/matches')
        ]);

        setStats({
          jobs: jobsRes.data.jobs?.length || 0,
          candidates: candidatesRes.data.candidates?.length || 0,
          matches: matchesRes.data.matches?.length || 0
        });

        setRecentJobs(jobsRes.data.jobs?.slice(0, 5) || []);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching stats:', error);
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className={`animate-spin rounded-full h-12 w-12 border-b-2 ${
          theme === 'dark' ? 'border-luxury-gold' : 'border-primary-600'
        }`}></div>
      </div>
    );
  }

  const statCards = [
    { 
      title: 'Active Jobs', 
      value: stats.jobs, 
      icon: FiBriefcase, 
      color: 'blue',
      gradient: 'from-blue-500 to-cyan-500',
      darkGradient: 'from-blue-600 to-blue-800'
    },
    { 
      title: 'Candidates', 
      value: stats.candidates, 
      icon: FiUsers, 
      color: 'green',
      gradient: 'from-green-500 to-emerald-500',
      darkGradient: 'from-green-600 to-green-800'
    },
    { 
      title: 'Total Matches', 
      value: stats.matches, 
      icon: FiTarget, 
      color: 'purple',
      gradient: 'from-purple-500 to-pink-500',
      darkGradient: 'from-purple-600 to-purple-800'
    },
  ];

  const quickActions = [
    { path: '/jobs', label: 'Post New Job', icon: FiPlus, color: 'primary' },
    { path: '/candidates', label: 'Add Candidate', icon: FiUser, color: 'green' },
    { path: '/matches', label: 'View Matches', icon: FiSearch, color: 'purple' },
    { path: '/candidates', label: 'Bulk Import', icon: FiUpload, color: 'orange' },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className={`text-4xl font-display font-bold text-gradient mb-2`}>
          Dashboard
        </h1>
        <p className={`${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
          Welcome back! Here's your recruitment overview.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {statCards.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className={`luxury-card p-6 group cursor-pointer ${
                theme === 'dark' ? 'shadow-luxury-dark' : 'shadow-luxury'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <p className={`text-sm font-semibold mb-2 ${
                    theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                  }`}>
                    {stat.title}
                  </p>
                  <p className={`text-4xl font-display font-bold ${
                    theme === 'dark' ? 'text-white' : 'text-gray-900'
                  }`}>
                    {stat.value}
                  </p>
                </div>
                <div className={`p-4 rounded-2xl bg-gradient-to-br ${
                  theme === 'dark' ? stat.darkGradient : stat.gradient
                } shadow-lg transform group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
              </div>
              <div className={`mt-4 pt-4 border-t ${
                theme === 'dark' ? 'border-gray-700' : 'border-gray-200'
              }`}>
                <div className="flex items-center space-x-2 text-sm">
                  <FiTrendingUp className={`w-4 h-4 ${
                    theme === 'dark' ? 'text-green-400' : 'text-green-600'
                  }`} />
                  <span className={theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}>
                    Active and growing
                  </span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className={`luxury-card p-6 ${theme === 'dark' ? 'shadow-luxury-dark' : 'shadow-luxury'}`}
      >
        <h2 className={`text-2xl font-display font-bold mb-6 ${
          theme === 'dark' ? 'text-white' : 'text-gray-900'
        }`}>
          Quick Actions
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickActions.map((action, index) => {
            const Icon = action.icon;
            return (
              <Link
                key={action.label}
                to={action.path}
                className={`group p-6 rounded-xl transition-all duration-300 transform hover:scale-105 ${
                  theme === 'dark'
                    ? 'bg-gray-800/50 hover:bg-gray-800 border border-gray-700 hover:border-gray-600'
                    : 'bg-gray-50 hover:bg-gray-100 border border-gray-200 hover:border-primary-200'
                }`}
              >
                <div className={`inline-flex p-3 rounded-xl mb-4 bg-gradient-to-br ${
                  action.color === 'primary'
                    ? theme === 'dark'
                      ? 'from-luxury-gold to-amber-600'
                      : 'from-primary-500 to-primary-600'
                    : action.color === 'green'
                    ? 'from-green-500 to-emerald-500'
                    : action.color === 'purple'
                    ? 'from-purple-500 to-pink-500'
                    : 'from-orange-500 to-red-500'
                } shadow-lg`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className={`font-semibold ${
                  theme === 'dark' ? 'text-white' : 'text-gray-900'
                }`}>
                  {action.label}
                </h3>
              </Link>
            );
          })}
        </div>
      </motion.div>

      {/* Recent Jobs */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className={`luxury-card p-6 ${theme === 'dark' ? 'shadow-luxury-dark' : 'shadow-luxury'}`}
      >
        <div className="flex justify-between items-center mb-6">
          <h2 className={`text-2xl font-display font-bold ${
            theme === 'dark' ? 'text-white' : 'text-gray-900'
          }`}>
            Recent Jobs
          </h2>
          <Link
            to="/jobs"
            className={`flex items-center space-x-2 text-sm font-semibold transition-colors ${
              theme === 'dark'
                ? 'text-luxury-gold hover:text-amber-400'
                : 'text-primary-600 hover:text-primary-700'
            }`}
          >
            <span>View all</span>
            <FiArrowRight className="w-4 h-4" />
          </Link>
        </div>
        {recentJobs.length === 0 ? (
          <div className={`text-center py-12 rounded-xl ${
            theme === 'dark' ? 'bg-gray-800/30' : 'bg-gray-50'
          }`}>
            <p className={`mb-4 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
              No jobs yet.
            </p>
            <Link
              to="/jobs"
              className={`inline-flex items-center space-x-2 luxury-button-primary`}
            >
              <FiPlus className="w-4 h-4" />
              <span>Create your first job</span>
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {recentJobs.map((job, index) => (
              <motion.div
                key={job.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + index * 0.1 }}
              >
                <Link
                  to="/jobs"
                  className={`block p-5 rounded-xl transition-all duration-300 transform hover:scale-[1.02] ${
                    theme === 'dark'
                      ? 'bg-gray-800/50 hover:bg-gray-800 border border-gray-700 hover:border-gray-600'
                      : 'bg-gray-50 hover:bg-gray-100 border border-gray-200 hover:border-primary-200'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className={`font-semibold text-lg mb-2 ${
                        theme === 'dark' ? 'text-white' : 'text-gray-900'
                      }`}>
                        {job.title}
                      </h3>
                      <p className={`text-sm mb-2 ${
                        theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                      }`}>
                        {job.location || 'Remote'}
                      </p>
                      <p className={`text-xs ${
                        theme === 'dark' ? 'text-gray-500' : 'text-gray-500'
                      }`}>
                        Created {new Date(job.created_at).toLocaleDateString()}
                      </p>
                    </div>
                    <FiArrowRight className={`w-5 h-5 mt-1 ${
                      theme === 'dark' ? 'text-gray-500' : 'text-gray-400'
                    }`} />
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        )}
      </motion.div>
    </div>
  );
};

export default Dashboard;
