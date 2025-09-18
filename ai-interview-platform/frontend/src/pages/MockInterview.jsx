import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';
import Button from '../components/Button';
import LoadingSpinner from '../components/LoadingSpinner';

export default function MockInterview() {
  const [interviewType, setInterviewType] = useState('technical');
  const [duration, setDuration] = useState('20');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleStartInterview = async () => {
    setLoading(true);
    setError('');

    try {
      const response = await api.post('/interview/start', {
        interviewType,
        duration
      });
      navigate(`/interview/${response.data.interviewId}`);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to start interview');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white rounded-lg shadow-md p-6">
        <h1 className="text-2xl font-bold mb-6">Mock Interview Setup</h1>
        
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Interview Type</label>
            <select
              value={interviewType}
              onChange={(e) => setInterviewType(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="technical">Technical</option>
              <option value="aptitude">Aptitude</option>
              <option value="reasoning">Reasoning</option>
              <option value="mixed">Mixed</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Duration</label>
            <select
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="20">20 minutes (50 questions)</option>
              <option value="45">45 minutes (55 questions)</option>
              <option value="60">60 minutes (60 questions)</option>
            </select>
          </div>

          <Button
            onClick={handleStartInterview}
            disabled={loading}
            className="w-full justify-center"
          >
            {loading ? <LoadingSpinner size="small" /> : 'Start Interview'}
          </Button>
        </div>

        <div className="mt-8 p-4 bg-blue-50 rounded-lg">
          <h3 className="font-semibold text-blue-800 mb-2">What to Expect:</h3>
          <ul className="text-blue-700 space-y-1 text-sm">
            <li>• Camera and microphone will be activated</li>
            <li>• AI will ask questions based on your profile</li>
            <li>• Your answers will be recorded and analyzed</li>
            <li>• Get immediate feedback on your performance</li>
          </ul>
        </div>
      </div>
    </div>
  );
}