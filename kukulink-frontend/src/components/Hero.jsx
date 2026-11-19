import React, { useState, useEffect } from 'react';
import { ArrowUpRight } from 'lucide-react';

export default function Hero({ onNavigate }) {
  const images = [
    { image: '/images/farmer-hero.jpg', alt: 'Empowered poultry farmer holding hen' },
    { image: '/images/kienyeji-flock.jpg', alt: 'Free-range indigenous poultry flock' },
    { image: '/images/broiler-flock.jpg', alt: 'Commercial broiler batch in deep litter' },
    { image: '/images/brooder-chicks.jpg', alt: 'Day-old chicks in controlled brooder ring' },
    { image: '/images/commercial-house.jpg', alt: 'Modern commercial poultry facility' }
  ];

  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % images.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [images.length]);

  return (
    <section className="hero-fullscreen-section">
      {/* Background Animated Photo Covering the Whole Page */}
      <div className="hero-fullscreen-bg-wrap">
        <img
          key={activeSlide}
          src={images[activeSlide].image}
          alt={images[activeSlide].alt}
          className="hero-fullscreen-img animate-fade-in"
        />
        <div className="hero-fullscreen-overlay"></div>
      </div>

      {/* Hero Content Overlay */}
      <div className="container hero-fullscreen-content">
        <div className="hero-fullscreen-inner">
          <div className="hero-fullscreen-top-badge">
            <span className="badge-tagline">GROWING TOGETHER. FARMING SMARTER.</span>
          </div>

          <h1 className="hero-fullscreen-title">Smart Poultry Farming for a Better Future</h1>
          <p className="hero-fullscreen-subtitle">
            KukuLink connects poultry farmers, traders, and veterinary professionals with precision technology and trusted market access to scale productivity, reduce flock mortality, and secure sustainable profits across all 47 counties.
          </p>

          {/* Action Button */}
          <div className="hero-fullscreen-actions">
            <button
              onClick={() => onNavigate('services')}
              className="btn-hero-solid"
            >
              <span>Explore Poultry Solutions</span>
              <span className="circle-arrow-white">
                <ArrowUpRight size={16} />
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
