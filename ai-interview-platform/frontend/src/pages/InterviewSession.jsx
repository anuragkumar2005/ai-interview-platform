import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../utils/api';
import Button from '../components/Button';
import LoadingSpinner from '../components/LoadingSpinner';

export default function InterviewSession() {
  const { interviewId } = useParams();
  const navigate = useNavigate();
  const [questions, setQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [isRecording, setIsRecording] = useState(false);
  const [mediaStream, setMediaStream] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const videoRef = useRef(null);
  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);

  useEffect(() => {
    initializeInterview();
    return () => cleanupMedia();
  }, []);

  const initializeInterview = async () => {
    try {
      // In a real app, you'd fetch the questions from the backend
      // For demo, we'll use placeholder questions
      const placeholderQuestions = Array.from({ length: 50 }, (_, i) => ({
        id: i + 1,
        text: `Question ${i + 1}: Describe your experience with relevant technologies`,
        followUps: [
          `Follow-up: Can you provide specific examples?`,
          `Follow-up: How did you handle challenges?`
        ]
      }));
      setQuestions(placeholderQuestions);
      
      await setupMedia();
      setLoading(false);
    } catch (err) {
      setError('Failed to initialize interview');
      setLoading(false);
    }
  };

  const setupMedia = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: true
      });
      setMediaStream(stream);
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      setError('Could not access camera/microphone');
    }
  };

  const cleanupMedia = () => {
    if (mediaStream) {
      mediaStream.getTracks().forEach(track => track.stop());
    }
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
    }
  };

  const startRecording = () => {
    if (!mediaStream) return;

    audioChunksRef.current = [];
    mediaRecorderRef.current = new MediaRecorder(mediaStream);
    
    mediaRecorderRef.current.ondataavailable = (event) => {
      if (event.data.size > 0) {
        audioChunksRef.current.push(event.data);
      }
    };

    mediaRecorderRef.current.onstop = () => {
      const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
      // In real app, upload this to server for analysis
      console.log('Audio recorded:', audioBlob);
    };

    mediaRecorderRef.current.start();
    setIsRecording(true);
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };

  const handleNextQuestion = () => {
    stopRecording();
    
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      // Start recording for next question after a brief delay
      setTimeout(startRecording, 1000);
    } else {
      // Interview completed
      cleanupMedia();
      navigate(`/results/${interviewId}`);
    }
  };

  if (loading) return <LoadingSpinner />;
  if (error) return <div className="text-center text-red-600">{error}</div>;

  const currentQuestion = questions[currentQuestionIndex];

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-md p-6">
        {/* Progress Bar */}
        <div className="mb-6">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm text-gray-600">
              Question {currentQuestionIndex + 1} of {questions.length}
            </span>
            <span className="text-sm text-gray-600">
              {Math.round(((currentQuestionIndex + 1) / questions.length) * 100)}%
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-primary h-2 rounded-full transition-all duration-300"
              style={{ width: `${((currentQuestionIndex + 1) / questions.length) * 100}%` }}
            />
          </div>
        </div>

        {/* Video and Question Area */}
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {/* User Video */}
          <div className="relative">
            <video
              ref={videoRef}
              autoPlay
              muted
              className="w-full h-48 md:h-64 bg-gray-200 rounded-lg"
            />
            <div className="absolute top-2 left-2 bg-red-600 text-white px-2 py-1 rounded text-sm">
              {isRecording ? 'REC' : 'PAUSED'}
            </div>
          </div>

          {/* Question Display */}
          <div className="bg-blue-50 p-4 rounded-lg">
            <h3 className="font-semibold text-blue-800 mb-4">Current Question:</h3>
            <p className="text-blue-700 mb-4">{currentQuestion.text}</p>
            
            {isRecording && (
              <div className="flex items-center text-green-600 mb-4">
                <div className="w-3 h-3 bg-green-600 rounded-full animate-pulse mr-2"></div>
                Recording your answer...
              </div>
            )}
          </div>
        </div>

        {/* Controls */}
        <div className="flex justify-center space-x-4">
          {!isRecording ? (
            <Button onClick={startRecording} disabled={isRecording}>
              Start Answering
            </Button>
          ) : (
            <Button onClick={handleNextQuestion} variant="secondary">
              Next Question
            </Button>
          )}
        </div>

        {/* AI Avatar Placeholder */}
        <div className="mt-6 p-4 bg-gray-100 rounded-lg text-center">
          <div className="w-16 h-16 bg-gray-300 rounded-full mx-auto mb-2 flex items-center justify-center">
            <span className="text-2xl">AI</span>
          </div>
          <p className="text-gray-600">AI Interviewer is listening...</p>
        </div>
      </div>
    </div>
  );
}