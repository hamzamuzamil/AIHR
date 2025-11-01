import React, { useState, useEffect } from 'react';
import api from '../services/api';
import CandidateForm from '../components/CandidateForm';
import BulkImportModal from '../components/BulkImportModal';
import { useTheme } from '../contexts/ThemeContext';

const Candidates = () => {
  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [showBulkImport, setShowBulkImport] = useState(false);
  const [editingCandidate, setEditingCandidate] = useState(null);

  useEffect(() => {
    fetchCandidates();
  }, []);

  const fetchCandidates = async () => {
    try {
      const response = await api.get('/candidates');
      setCandidates(response.data.candidates || []);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching candidates:', error);
      setLoading(false);
    }
  };

  const handleCreate = () => {
    setEditingCandidate(null);
    setShowForm(true);
  };

  const handleEdit = (candidate) => {
    setEditingCandidate(candidate);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this candidate?')) {
      return;
    }

    try {
      await api.delete(`/candidates/${id}`);
      fetchCandidates();
    } catch (error) {
      console.error('Error deleting candidate:', error);
      alert('Failed to delete candidate');
    }
  };

  const handleFormClose = () => {
    setShowForm(false);
    setEditingCandidate(null);
    fetchCandidates();
  };

  const handleBulkImportClose = () => {
    setShowBulkImport(false);
    fetchCandidates();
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
          }`}>Candidates</h1>
          <p className={`mt-2 ${
            theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
          }`}>Manage candidate profiles and import data in bulk</p>
        </div>
        <div className="flex space-x-3">
          <button
            onClick={() => setShowBulkImport(true)}
            className={`px-4 py-2 rounded-lg transition-colors shadow-sm ${
              theme === 'dark'
                ? 'bg-gray-700 text-white hover:bg-gray-600'
                : 'bg-gray-600 text-white hover:bg-gray-700'
            }`}
          >
            📥 Bulk Import
          </button>
          <button
            onClick={handleCreate}
            className={`px-4 py-2 rounded-lg transition-colors shadow-sm ${
              theme === 'dark'
                ? 'bg-gradient-to-br from-luxury-gold to-amber-600 text-white hover:opacity-90'
                : 'bg-primary-600 text-white hover:bg-primary-700'
            }`}
          >
            + Add Candidate
          </button>
        </div>
      </div>

      {showForm && (
        <CandidateForm
          candidate={editingCandidate}
          onClose={handleFormClose}
          onSuccess={handleFormClose}
        />
      )}

      {showBulkImport && (
        <BulkImportModal
          onClose={handleBulkImportClose}
          onSuccess={handleBulkImportClose}
        />
      )}

      {candidates.length === 0 ? (
        <div className={`luxury-card p-12 text-center ${
          theme === 'dark' ? 'shadow-luxury-dark' : 'shadow-luxury'
        }`}>
          <p className={`mb-4 ${
            theme === 'dark' ? 'text-gray-400' : 'text-gray-500'
          }`}>No candidates added yet</p>
          <div className="flex justify-center space-x-3">
            <button
              onClick={() => setShowBulkImport(true)}
              className={`px-6 py-2 rounded-lg transition-colors ${
                theme === 'dark'
                  ? 'bg-gray-700 text-white hover:bg-gray-600'
                  : 'bg-gray-600 text-white hover:bg-gray-700'
              }`}
            >
              Bulk Import
            </button>
            <button
              onClick={handleCreate}
              className={`px-6 py-2 rounded-lg transition-colors ${
                theme === 'dark'
                  ? 'bg-gradient-to-br from-luxury-gold to-amber-600 text-white hover:opacity-90'
                  : 'bg-primary-600 text-white hover:bg-primary-700'
              }`}
            >
              Add First Candidate
            </button>
          </div>
        </div>
      ) : (
        <div className={`luxury-card overflow-hidden ${
          theme === 'dark' ? 'shadow-luxury-dark' : 'shadow-luxury'
        }`}>
          <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
            <thead className={`${
              theme === 'dark' ? 'bg-gray-800/50' : 'bg-gray-50'
            }`}>
              <tr>
                <th className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${
                  theme === 'dark' ? 'text-gray-300' : 'text-gray-500'
                }`}>
                  Name
                </th>
                <th className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${
                  theme === 'dark' ? 'text-gray-300' : 'text-gray-500'
                }`}>
                  Email
                </th>
                <th className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${
                  theme === 'dark' ? 'text-gray-300' : 'text-gray-500'
                }`}>
                  Skills
                </th>
                <th className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${
                  theme === 'dark' ? 'text-gray-300' : 'text-gray-500'
                }`}>
                  Experience
                </th>
                <th className={`px-6 py-3 text-right text-xs font-medium uppercase tracking-wider ${
                  theme === 'dark' ? 'text-gray-300' : 'text-gray-500'
                }`}>
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className={`${
              theme === 'dark' ? 'bg-gray-800/30 divide-gray-700' : 'bg-white divide-gray-200'
            }`}>
              {candidates.map((candidate) => (
                <tr key={candidate.id} className={`${
                  theme === 'dark' ? 'hover:bg-gray-800/50' : 'hover:bg-gray-50'
                }`}>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className={`text-sm font-medium ${
                      theme === 'dark' ? 'text-white' : 'text-gray-900'
                    }`}>{candidate.name}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className={`text-sm ${
                      theme === 'dark' ? 'text-gray-400' : 'text-gray-500'
                    }`}>{candidate.email || '-'}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className={`text-sm max-w-xs truncate ${
                      theme === 'dark' ? 'text-gray-400' : 'text-gray-500'
                    }`}>
                      {candidate.skills || '-'}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className={`text-sm max-w-xs truncate ${
                      theme === 'dark' ? 'text-gray-400' : 'text-gray-500'
                    }`}>
                      {candidate.experience || '-'}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button
                      onClick={() => handleEdit(candidate)}
                      className={`mr-4 ${
                        theme === 'dark'
                          ? 'text-luxury-gold hover:text-amber-400'
                          : 'text-primary-600 hover:text-primary-900'
                      }`}
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(candidate.id)}
                      className={theme === 'dark' ? 'text-red-400 hover:text-red-300' : 'text-red-600 hover:text-red-900'}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Candidates;

