import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Wheat, 
  Stethoscope, 
  Egg, 
  GraduationCap, 
  Store, 
  CheckCircle, 
  ArrowRight,
  ShieldCheck
} from 'lucide-react';
import { CORE_SERVICES } from '../data/poultryData';

export default function Services({ onOpenRegister }) {
  const [activeService, setActiveService] = useState(CORE_SERVICES[0]);

  const getIcon = (name) => {
    switch (name) {
      case 'LayoutDashboard': return <LayoutDashboard size={28} className="service-icon" />;
      case 'Wheat': return <Wheat size={28} className="service-icon" />;
      case 'Stethoscope': return <Stethoscope size={28} className="service-icon" />;
      case 'Egg': return <Egg size={28} className="service-icon" />;
      case 'GraduationCap': return <GraduationCap size={28} className="service-icon" />;
      case 'Store': return <Store size={28} className="service-icon" />;
      default: return <LayoutDashboard size={28} className="service-icon" />;
    }
  };

  return (
    <section id="services" className="section-wrapper bg-white">
      <div className="container">
        <div className="section-header">
          <div className="section-badge">Platform Capabilities</div>
          <h2 className="section-title">Built for Modern Poultry Production</h2>
          <p className="section-subtitle">
            Six cohesive modules designed to work hand-in-hand — from the moment you turn on the brooder to the day you sell your eggs or mature birds.
          </p>
        </div>

        {/* Services Grid */}
        <div className="services-grid">
          {CORE_SERVICES.map((service) => (
            <div 
              key={service.id} 
              className={`card service-card ${activeService.id === service.id ? 'active-service-card' : ''}`}
              onClick={() => setActiveService(service)}
            >
              <div className="service-card-header">
                <div className="service-icon-box">
                  {getIcon(service.iconName)}
                </div>
                <span className="service-index-tag">{service.category || 'Module'}</span>
              </div>

              <h3 className="service-card-title">{service.title}</h3>
              <p className="service-card-desc">{service.description}</p>

              <div className="service-features-list">
                {service.features.map((feat, i) => (
                  <div key={i} className="service-feature-row">
                    <CheckCircle size={16} className="feature-check" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>

              <div className="service-card-footer">
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpenRegister('farmer');
                  }}
                  className="service-link-btn"
                >
                  Explore Module <ArrowRight size={15} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Interactive Feature Spotlight Bar */}
        <div className="services-spotlight-box">
          <div className="spotlight-left">
            <div className="spotlight-tag">
              <ShieldCheck size={18} />
              <span>Veterinary Compliance & Accuracy Guaranteed</span>
            </div>
            <h3>Looking for certified feeding and vaccination schedules?</h3>
            <p>
              All vaccination guides and medication withdrawal periods in KukuLink adhere to professional veterinary standards to safeguard animal welfare and food safety.
            </p>
          </div>
          <div className="spotlight-right">
            <button
              onClick={() => onOpenRegister('farmer')}
              className="btn btn-primary btn-lg"
            >
              Start Managing Flocks Free
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
