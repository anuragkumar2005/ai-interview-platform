import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../utils/api';
import Button from '../components/Button';
import LoadingSpinner from '../components/LoadingSpinner';

export default function ResultsPage() {
  const { interviewId } = useParams();
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate fetching results - in real app, this would come from backend
    const simulateResults = setTimeout(() => {
      setResults({
        overallScore: 78,
        atsScore: 85,
        analysis: [
          { questionId: 1, correct: true, timeTaken: 45, fluency: 'Good', clarity: 'Clear', fillerWords: 2, bodyLanguage: 'Confident' },
          { questionId: 2, correct: true, timeTaken: 32, fluency: 'Excellent', clarity: 'Very Clear', fillerWords: 1, bodyLanguage: 'Engaged' },
          // ... more analysis data
        ],
        suggestions: [
          'Work on reducing filler words like "um" and "ah"',
          'Maintain eye contact with the camera more consistently',
          'Practice structuring answers with STAR method (Situation, Task, Action, Result)',
          'Improve posture during longer answers'
        ]
      });
      setLoading(false);
    }, 2000);

    return () => clearTimeout(simulateResults);
  }, [interviewId]);

  const downloadResults = () => {
    // Placeholder for PDF generation
    alert('PDF download functionality would be implemented here');
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h1 className="text-2xl font-bold mb-6 text-center">Interview Results</h1>

        {/* Overall Scores */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="text-center p-6 bg-green-50 rounded-lg">
            <h3 className="text-lg font-semibold text-green-800 mb-2">Interview Score</h3>
            <div className="text-4xl font-bold text-green-600">{results.overallScore}%</div>
            <p className="text-green-700">Overall Performance</p>
          </div>

          <div className="text-center p-6 bg-blue-50 rounded-lg">
            <h3 className="text-lg font-semibold text-blue-800 mb-2">ATS Score</h3>
            <div className="text-4xl font-bold text-blue-600">{results.atsScore}%</div>
            <p className="text-blue-700">CV Compatibility</p>
          </div>
        </div>

        {/* Detailed Analysis */}
        <div className="mb-8">
          <h3 className="text-xl font-semibold mb-4">Detailed Analysis</h3>
          <div className="space-y-4">
            {results.analysis.slice(0, 5).map((item, index) => (
              <div key={index} className="p-4 border rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-medium">Question {item.questionId}</span>
                  <span className={`px-2 py-1 rounded text-sm ${item.correct ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                    {item.correct ? 'Correct' : 'Needs Work'}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>Time: {item.timeTaken}s</div>
                  <div>Filler Words: {item.fillerWords}</div>
                  <div>Fluency: {item.fluency}</div>
                  <div>Clarity: {item.clarity}</div>
                  <div>Body Language: {item.bodyLanguage}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Suggestions */}
        <div className="mb-6">
          <h3 className="text-xl font-semibold mb-4">Personalized Suggestions</h3>
          <ul className="list-disc list-inside space-y-2 text-gray-700">
            {results.suggestions.map((suggestion, index) => (
              <li key={index}>{suggestion}</li>
            ))}
          </ul>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4">
          <Button onClick={downloadResults} className="flex-1">
            Download Results as PDF
          </Button>
          <Link to="/" className="flex-1">
            <Button variant="outline" className="w-full">
              Return to Home
            </Button>
          </Link>
          <Link to="/mock-interview" className="flex-1">
            <Button variant="secondary" className="w-full">
              Try Another Interview
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}