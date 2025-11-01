import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import api from '../services/api';

const Matches = () => {
  const { jobId } = useParams();
  const [jobs, setJobs] = useState([]);
  const [selectedJobId, setSelectedJobId] = useState(jobId || null);
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [matching, setMatching] = useState(false);

  useEffect(() => {
    fetchJobs();
    if (jobId) {
      fetchMatches(jobId);
    }
  }, [jobId]);

  const fetchJobs = async () => {
    try {
      const response = await api.get('/jobs');
      setJobs(response.data.jobs || []);
      if (response.data.jobs.length > 0 && !selectedJobId) {
        setSelectedJobId(response.data.jobs[0].id);
        fetchMatches(response.data.jobs[0].id);
      }
      setLoading(false);
    } catch (error) {
      console.error('Error fetching jobs:', error);
      setLoading(false);
    }
  };

  const fetchMatches = async (id) => {
    try {
      setLoading(true);
      const response = await api.get(`/matches/job/${id}`);
      setMatches(response.data.matches || []);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching matches:', error);
      setLoading(false);
    }
  };

  const handleJobChange = (e) => {
    const jobId = e.target.value;
    setSelectedJobId(jobId);
    if (jobId) {
      fetchMatches(jobId);
    } else {
      setMatches([]);
    }
  };

  const handleMatchNow = async () => {
    if (!selectedJobId) return;

    setMatching(true);
    try {
      await api.post(`/matches/job/${selectedJobId}/match`);
      fetchMatches(selectedJobId);
    } catch (error) {
      console.error('Error matching:', error);
      alert('Failed to run matching. Please try again.');
    } finally {
      setMatching(false);
    }
  };

  const selectedJob = jobs.find(j => j.id === parseInt(selectedJobId));

  return (
    <div className="px-4 py-6 sm:px-0">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Candidate Matches</h1>
          <p className="mt-2 text-gray-600">View and analyze candidate-job matches</p>
        </div>
        {selectedJobId && (
          <button
            onClick={handleMatchNow}
            disabled={matching}
            className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-sm"
          >
            {matching ? 'Matching...' : '🔄 Match Now'}
          </button>
        )}
      </div>

      {/* Job Selector */}
      <div className="bg-white shadow rounded-lg p-6 mb-6">
        <label htmlFor="jobSelect" className="block text-sm font-medium text-gray-700 mb-2">
          Select Job
        </label>
        <select
          id="jobSelect"
          value={selectedJobId || ''}
          onChange={handleJobChange}
          className="w-full md:w-1/3 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary-500 focus:border-primary-500"
        >
          <option value="">-- Select a job --</option>
          {jobs.map((job) => (
            <option key={job.id} value={job.id}>
              {job.title} {job.location ? `(${job.location})` : ''}
            </option>
          ))}
        </select>
      </div>

      {!selectedJobId ? (
        <div className="bg-white shadow rounded-lg p-12 text-center">
          <p className="text-gray-500">Please select a job to view matches</p>
        </div>
      ) : loading ? (
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
        </div>
      ) : matches.length === 0 ? (
        <div className="bg-white shadow rounded-lg p-12 text-center">
          <p className="text-gray-500 mb-4">No matches found for this job yet.</p>
          <button
            onClick={handleMatchNow}
            disabled={matching}
            className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 disabled:opacity-50 transition-colors"
          >
            {matching ? 'Matching...' : 'Run Matching Now'}
          </button>
        </div>
      ) : (
        <div>
          {/* Job Info */}
          {selectedJob && (
            <div className="bg-white shadow rounded-lg p-6 mb-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-2">{selectedJob.title}</h2>
              <p className="text-gray-600 mb-4">{selectedJob.description}</p>
              <div className="mt-4">
                <h3 className="text-sm font-medium text-gray-700 mb-2">Requirements:</h3>
                <p className="text-sm text-gray-600">{selectedJob.requirements}</p>
              </div>
            </div>
          )}

          {/* Matches List */}
          <div className="space-y-4">
            {matches.map((match, index) => (
              <div
                key={match.matchId || index}
                className="bg-white shadow rounded-lg p-6 hover:shadow-lg transition-shadow"
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      {match.candidate.name}
                    </h3>
                    {match.candidate.email && (
                      <p className="text-sm text-gray-600 mb-2">{match.candidate.email}</p>
                    )}
                  </div>
                  <div className="ml-4">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-primary-600">
                        {Math.round(match.relevanceScore)}%
                      </div>
                      <div className="text-xs text-gray-500 mt-1">Match Score</div>
                    </div>
                  </div>
                </div>

                {match.candidate.skills && (
                  <div className="mb-3">
                    <h4 className="text-sm font-medium text-gray-700 mb-1">Skills:</h4>
                    <p className="text-sm text-gray-600">{match.candidate.skills}</p>
                  </div>
                )}

                {match.candidate.experience && (
                  <div className="mb-3">
                    <h4 className="text-sm font-medium text-gray-700 mb-1">Experience:</h4>
                    <p className="text-sm text-gray-600">{match.candidate.experience}</p>
                  </div>
                )}

                {match.matchedKeywords && match.matchedKeywords.length > 0 && (
                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <h4 className="text-sm font-medium text-gray-700 mb-2">Matched Keywords:</h4>
                    <div className="flex flex-wrap gap-2">
                      {match.matchedKeywords.slice(0, 10).map((keyword, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-1 bg-primary-100 text-primary-700 text-xs rounded"
                        >
                          {keyword}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Progress Bar */}
                <div className="mt-4">
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-primary-600 h-2 rounded-full transition-all"
                      style={{ width: `${match.relevanceScore}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Matches;

