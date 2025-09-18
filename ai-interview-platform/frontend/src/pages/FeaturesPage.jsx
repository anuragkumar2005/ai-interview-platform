import React from 'react';

export default function FeaturesPage() {
  const features = [
    {
      title: "AI Question Generation",
      description: "Dynamic questions based on your CV and desired job role"
    },
    {
      title: "Voice Analysis",
      description: "Feedback on fluency, clarity, and filler word usage"
    },
    {
      title: "Video Recording",
      description: "Practice with camera on for realistic interview experience"
    },
    {
      title: "Detailed Analytics",
      description: "Comprehensive performance reports with improvement suggestions"
    }
  ];

  return (
    <div className="max-w-4xl mx-auto py-12">
      <h1 className="text-3xl font-bold mb-8">Platform Features</h1>
      <div className="grid md:grid-cols-2 gap-6">
        {features.map((feature, index) => (
          <div key={index} className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold mb-3 text-primary">{feature.title}</h3>
            <p className="text-gray-600">{feature.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}