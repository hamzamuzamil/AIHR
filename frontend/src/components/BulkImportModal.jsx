import React, { useState } from 'react';
import api from '../services/api';

const BulkImportModal = ({ onClose, onSuccess }) => {
  const [csvText, setCsvText] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    setResult(null);

    try {
      // Parse CSV text
      const lines = csvText.trim().split('\n');
      if (lines.length < 2) {
        throw new Error('CSV must have at least a header and one data row');
      }

      const headers = lines[0].split(',').map(h => h.trim());
      const candidates = [];

      for (let i = 1; i < lines.length; i++) {
        const values = lines[i].split(',').map(v => v.trim());
        if (values.length === 0 || !values[0]) continue;

        const candidate = {};
        headers.forEach((header, index) => {
          const key = header.toLowerCase().replace(/\s+/g, '_');
          candidate[key] = values[index] || '';
        });

        // Map common column names
        if (candidate.name || candidate.full_name) {
          candidates.push({
            name: candidate.name || candidate.full_name || '',
            email: candidate.email || '',
            skills: candidate.skills || candidate.skill || '',
            experience: candidate.experience || candidate.exp || '',
            resume_text: candidate.resume || candidate.resume_text || ''
          });
        }
      }

      if (candidates.length === 0) {
        throw new Error('No valid candidates found in CSV');
      }

      const response = await api.post('/candidates/bulk-import', { candidates });
      setResult(response.data);
      
      if (response.data.inserted === candidates.length) {
        setTimeout(() => {
          onSuccess();
        }, 2000);
      }
    } catch (error) {
      setError(error.response?.data?.error || error.message || 'Failed to import candidates');
    } finally {
      setLoading(false);
    }
  };

  const exampleCSV = `name,email,skills,experience
John Doe,john@example.com,"JavaScript, React, Node.js","5 years full stack"
Jane Smith,jane@example.com,"Python, Django, PostgreSQL","3 years backend"`;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Bulk Import Candidates</h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600"
            >
              ✕
            </button>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-4">
              {error}
            </div>
          )}

          {result && (
            <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded mb-4">
              Successfully imported {result.inserted} candidates!
              {result.errors > 0 && ` ${result.errors} errors occurred.`}
            </div>
          )}

          <div className="mb-4 p-4 bg-gray-50 rounded-lg">
            <p className="text-sm text-gray-600 mb-2">
              <strong>CSV Format:</strong> Each row should have: name, email (optional), skills (optional), experience (optional)
            </p>
            <details className="mt-2">
              <summary className="cursor-pointer text-primary-600 text-sm font-medium">
                View Example CSV
              </summary>
              <pre className="mt-2 text-xs bg-white p-2 rounded border overflow-x-auto">
                {exampleCSV}
              </pre>
            </details>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label htmlFor="csvText" className="block text-sm font-medium text-gray-700 mb-2">
                Paste CSV Data
              </label>
              <textarea
                id="csvText"
                value={csvText}
                onChange={(e) => setCsvText(e.target.value)}
                rows="12"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary-500 focus:border-primary-500 font-mono text-sm"
                placeholder="name,email,skills,experience&#10;John Doe,john@example.com,&quot;JavaScript, React&quot;,5 years"
              />
            </div>

            <div className="flex justify-end space-x-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading || !csvText.trim()}
                className="px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {loading ? 'Importing...' : 'Import Candidates'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default BulkImportModal;

