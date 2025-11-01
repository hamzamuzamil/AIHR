import React, { useState, useEffect } from 'react';
import api from '../services/api';
import JobForm from '../components/JobForm';
import { useTheme } from '../contexts/ThemeContext';

const Jobs = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingJob, setEditingJob] = useState(null);

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      const response = await api.get('/jobs');
      setJobs(response.data.jobs || []);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching jobs:', error);
      setLoading(false);
    }
  };

  const handleCreate = () => {
    setEditingJob(null);
    setShowForm(true);
  };

  const handleEdit = (job) => {
    setEditingJob(job);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this job?')) {
      return;
    }

    try {
      await api.delete(`/jobs/${id}`);
      fetchJobs();
    } catch (error) {
      console.error('Error deleting job:', error);
      alert('Failed to delete job');
    }
  };

  const handleFormClose = () => {
    setShowForm(false);
    setEditingJob(null);
    fetchJobs();
  };

  const { theme } = useTheme();

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className={`animate-spin rounded-full h-12 w-12 border-b-2 ${
          theme === 'dark' ? 'border-luxury-gold' : 'border-primary-600'
        }`}></div>
      </div>
    );
  }

  return (
    <div className={`px-4 py-6 sm:px-0 ${
      theme === 'dark' ? 'bg-[#1A1A1A]' : ''
    }`}>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className={`text-3xl font-bold ${
            theme === 'dark' ? 'text-white' : 'text-gray-900'
          }`}>Job Postings</h1>
          <p className={`mt-2 ${
            theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
          }`}>Manage your job postings and find the perfect candidates</p>
        </div>
        <button
          onClick={handleCreate}
          className={`px-4 py-2 rounded-lg transition-colors shadow-sm ${
            theme === 'dark'
              ? 'bg-gradient-to-br from-luxury-gold to-amber-600 text-white hover:opacity-90'
              : 'bg-primary-600 text-white hover:bg-primary-700'
          }`}
        >
          + New Job
        </button>
      </div>

      {showForm && (
        <JobForm
          job={editingJob}
          onClose={handleFormClose}
          onSuccess={handleFormClose}
        />
      )}

      {jobs.length === 0 ? (
        <div className={`luxury-card p-12 text-center ${
          theme === 'dark' ? 'shadow-luxury-dark' : 'shadow-luxury'
        }`}>
          <p className={`mb-4 ${
            theme === 'dark' ? 'text-gray-400' : 'text-gray-500'
          }`}>No jobs posted yet</p>
          <button
            onClick={handleCreate}
            className={`px-6 py-2 rounded-lg transition-colors ${
              theme === 'dark'
                ? 'bg-gradient-to-br from-luxury-gold to-amber-600 text-white hover:opacity-90'
                : 'bg-primary-600 text-white hover:bg-primary-700'
            }`}
          >
            Create Your First Job
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {jobs.map((job) => (
            <div key={job.id} className={`luxury-card p-6 hover:shadow-lg transition-shadow ${
              theme === 'dark' ? 'shadow-luxury-dark' : 'shadow-luxury'
            }`}>
              <div className="flex justify-between items-start mb-4">
                <h3 className={`text-xl font-semibold ${
                  theme === 'dark' ? 'text-white' : 'text-gray-900'
                }`}>{job.title}</h3>
                <div className="flex space-x-2">
                  <button
                    onClick={() => handleEdit(job)}
                    className={`text-sm font-medium ${
                      theme === 'dark'
                        ? 'text-luxury-gold hover:text-amber-400'
                        : 'text-primary-600 hover:text-primary-700'
                    }`}
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(job.id)}
                    className={`text-sm font-medium ${
                      theme === 'dark' ? 'text-red-400 hover:text-red-300' : 'text-red-600 hover:text-red-700'
                    }`}
                  >
                    Delete
                  </button>
                </div>
              </div>
              <p className={`text-sm mb-2 ${
                theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
              }`}>{job.location || 'Location not specified'}</p>
              <p className={`mb-4 line-clamp-3 ${
                theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
              }`}>{job.description}</p>
              <div className="flex items-center justify-between">
                <a
                  href={`/matches/${job.id}`}
                  className={`text-sm font-medium ${
                    theme === 'dark'
                      ? 'text-luxury-gold hover:text-amber-400'
                      : 'text-primary-600 hover:text-primary-700'
                  }`}
                >
                  View Matches →
                </a>
                <span className={`text-xs ${
                  theme === 'dark' ? 'text-gray-500' : 'text-gray-500'
                }`}>
                  {new Date(job.created_at).toLocaleDateString()}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Jobs;

