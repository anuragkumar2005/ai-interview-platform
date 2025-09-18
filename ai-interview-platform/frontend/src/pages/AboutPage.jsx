import React from 'react';

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto py-12">
      <h1 className="text-3xl font-bold mb-6">About AI Interview Platform</h1>
      <div className="prose prose-lg">
        <p>
          Our AI-powered interview platform helps job seekers, students, and professionals 
          practice and improve their interview skills through realistic mock interviews.
        </p>
        <p>
          Using advanced AI technology, we provide personalized feedback on your answers,
          speaking style, and body language to help you become more confident and prepared
          for real interviews.
        </p>
      </div>
    </div>
  );
}