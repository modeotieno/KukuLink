import React, { useState, useEffect } from 'react';
import { ArrowUpRight, Users, ShoppingBag } from 'lucide-react';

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
            <span className="badge-tagline">GROWING TOGETHER. CONNECTING EVERYONE.</span>
          </div>

          <h1 className="hero-fullscreen-title">Connecting Customers, Sellers &amp; Poultry Farmers</h1>
          <p className="hero-fullscreen-subtitle">
            KukuLink links customers directly to verified sellers and farms, helps farmers find certified hatcheries, feed producers, and vet doctors, and powers direct poultry trade across Kisumu County.
          </p>

          {/* Action Buttons */}
          <div className="hero-fullscreen-actions" style={{ display: 'flex', flexWrap: 'wrap', gap: '14px' }}>
            <button
              onClick={() => onNavigate('connect')}
              className="btn-hero-solid"
            >
              <Users size={18} />
              <span>Find Sellers &amp; Producers</span>
              <span className="circle-arrow-white">
                <ArrowUpRight size={16} />
              </span>
            </button>

            <button
              onClick={() => onNavigate('market')}
              className="btn btn-secondary btn-lg"
              style={{ borderRadius: '9999px', background: 'rgba(255,255,255,0.94)', color: '#143d23' }}
            >
              <ShoppingBag size={18} />
              <span>Browse Marketplace</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
