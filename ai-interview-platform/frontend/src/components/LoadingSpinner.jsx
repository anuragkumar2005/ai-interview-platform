import React from 'react';

export default function LoadingSpinner({ size = 'medium' }) {
  const sizeClass = {
    small: 'h-4 w-4',
    medium: 'h-8 w-8',
    large: 'h-12 w-12'
  }[size];

  return (
    <div className="flex justify-center items-center">
      <div className={`${sizeClass} border-4 border-primary border-t-transparent rounded-full animate-spin`}></div>
    </div>
  );
}