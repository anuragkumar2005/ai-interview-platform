import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';
import Button from '../components/Button';
import LoadingSpinner from '../components/LoadingSpinner';
import Modal from '../components/Modal';

export default function Dashboard() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [formData, setFormData] = useState({
    education: '',
    jobRole: '',
    knowledgeAreas: '',
    skills: '',
    cv: null
  });
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const response = await api.get('/profile');
      setProfile(response.data);
      setFormData({
        education: response.data.profile?.education || '',
        jobRole: response.data.profile?.jobRole || '',
        knowledgeAreas: response.data.profile?.knowledgeAreas?.join(', ') || '',
        skills: response.data.profile?.skills?.join(', ') || '',
        cv: null
      });
    } catch (error) {
      console.error('Error loading profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setUploading(true);

    const formDataToSend = new FormData();
    formDataToSend.append('education', formData.education);
    formDataToSend.append('jobRole', formData.jobRole);
    formDataToSend.append('knowledgeAreas', JSON.stringify(formData.knowledgeAreas.split(',').map(s => s.trim()).filter(s => s)));
    formDataToSend.append('skills', JSON.stringify(formData.skills.split(',').map(s => s.trim()).filter(s => s)));
    if (formData.cv) {
      formDataToSend.append('cv', formData.cv);
    }

    try {
      await api.post('/profile', formDataToSend, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      await loadProfile();
      setShowProfileModal(false);
    } catch (error) {
      console.error('Error updating profile:', error);
    } finally {
      setUploading(false);
    }
  };

  const handleFileChange = (e) => {
    setFormData(prev => ({ ...prev, cv: e.target.files[0] }));
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">Dashboard</h1>
          <Button onClick={() => setShowProfileModal(true)}>
            {profile?.profile ? 'Edit Profile' : 'Complete Profile'}
          </Button>
        </div>

        {profile?.profile ? (
          <div className="space-y-4">
            <div>
              <h3 className="font-semibold text-lg mb-2">Profile Information</h3>
              <p><strong>Name:</strong> {profile.name}</p>
              <p><strong>Email:</strong> {profile.email}</p>
              <p><strong>Education:</strong> {profile.profile.education || 'Not specified'}</p>
              <p><strong>Job Role:</strong> {profile.profile.jobRole || 'Not specified'}</p>
              <p><strong>Knowledge Areas:</strong> {profile.profile.knowledgeAreas?.join(', ') || 'Not specified'}</p>
              <p><strong>Skills:</strong> {profile.profile.skills?.join(', ') || 'Not specified'}</p>
              {profile.profile.cvUrl && (
                <p><strong>CV:</strong> <a href={`http://localhost:5000${profile.profile.cvUrl}`} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">View CV</a></p>
              )}
            </div>
          </div>
        ) : (
          <div className="text-center py-8">
            <p className="text-gray-600 mb-4">Please complete your profile to start mock interviews</p>
            <Button onClick={() => setShowProfileModal(true)}>Complete Profile</Button>
          </div>
        )}
      </div>

      {profile?.profile && (
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold mb-4">Start Mock Interview</h2>
          <p className="text-gray-600 mb-6">Choose from different interview types and durations</p>
          <Link to="/mock-interview">
            <Button className="w-full">Start Interview</Button>
          </Link>
        </div>
      )}

      <Modal
        isOpen={showProfileModal}
        onClose={() => setShowProfileModal(false)}
        title={profile?.profile ? 'Edit Profile' : 'Complete Profile'}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Education</label>
            <input
              type="text"
              value={formData.education}
              onChange={(e) => setFormData(prev => ({ ...prev, education: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
              placeholder="e.g., B.Tech Computer Science"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Desired Job Role</label>
            <input
              type="text"
              value={formData.jobRole}
              onChange={(e) => setFormData(prev => ({ ...prev, jobRole: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
              placeholder="e.g., Software Engineer"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Knowledge Areas (comma separated)</label>
            <input
              type="text"
              value={formData.knowledgeAreas}
              onChange={(e) => setFormData(prev => ({ ...prev, knowledgeAreas: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
              placeholder="e.g., Algorithms, Data Structures, Web Development"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Skills (comma separated)</label>
            <input
              type="text"
              value={formData.skills}
              onChange={(e) => setFormData(prev => ({ ...prev, skills: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
              placeholder="e.g., JavaScript, React, Node.js, Python"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Upload CV (PDF/DOC)</label>
            <input
              type="file"
              onChange={handleFileChange}
              accept=".pdf,.doc,.docx"
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
            />
          </div>

          <Button type="submit" disabled={uploading} className="w-full justify-center">
            {uploading ? <LoadingSpinner size="small" /> : 'Save Profile'}
          </Button>
        </form>
      </Modal>
    </div>
  );
}