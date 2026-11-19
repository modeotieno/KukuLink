import React from 'react';
import Hero from '../components/Hero';

export default function HomePage({ onNavigate }) {
  return (
    <div className="page-transition home-page-ref">
      {/* Cinematic Hero Introduction */}
      <Hero onNavigate={onNavigate} />
    </div>
  );
}
