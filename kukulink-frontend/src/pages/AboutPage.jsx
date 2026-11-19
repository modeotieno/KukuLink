import React from 'react';
import About from '../components/About';
import { Target, Award, ArrowRight, ShieldCheck } from 'lucide-react';

export default function AboutPage({ onNavigate }) {
  return (
    <div className="page-transition dedicated-page">
      {/* Page Header */}
      <div className="page-header-banner">
        <div className="container">
          <span className="page-tag-badge">Discover KukuLink</span>
          <h1 className="page-main-title">About KukuLink</h1>
          <p className="page-lead-text">
            Transforming poultry farming through accessible knowledge, digitized flock management, and direct farmer-to-market connections globally.
          </p>
        </div>
      </div>

      {/* Main About Component Content */}
      <About onOpenRegister={() => onNavigate('register', 'signup')} />

      {/* Human Stories & Field Impact Showcases */}
      <section className="section-wrapper bg-white" style={{ paddingTop: '0' }}>
        <div className="container">
          <div className="section-header">
            <div className="section-badge">Field Stories & Producer Success</div>
            <h2 className="section-title">Driving Real Productivity on the Ground</h2>
            <p className="section-subtitle">
              See how modern data tools, certified feeds, and transparent market connections transform poultry operations.
            </p>
          </div>

          <div className="stories-two-col-grid">
            <div className="card story-feature-card">
              <div className="story-img-container">
                <img 
                  src="/images/features/poultry-entrepreneur.jpg" 
                  alt="Young poultry entrepreneur managing flock nutrition along feed trough" 
                  className="story-feature-img"
                />
                <span className="story-badge-floating">Next-Gen Poultry Leaders</span>
              </div>
              <div className="story-card-body">
                <span className="story-category-tag">Precision Flock Feeding</span>
                <h3>Empowering Tomorrow's Poultry Agri-Entrepreneurs</h3>
                <p>
                  KukuLink equips forward-thinking farmers with age-calibrated feed calculations, daily mortality curves, and environmental monitoring tools—turning traditional poultry rearing into a data-driven, bankable enterprise.
                </p>
                <div className="story-meta-pills">
                  <span className="quality-pill">Automated Grams/Bird</span>
                  <span className="quality-pill">FCR Optimization</span>
                  <span className="quality-pill">Daily Batch Tracking</span>
                </div>
              </div>
            </div>

            <div className="card story-feature-card">
              <div className="story-img-container">
                <img 
                  src="/images/features/farmer-success.jpg" 
                  alt="Smiling poultry farmer holding healthy mature chickens" 
                  className="story-feature-img"
                />
                <span className="story-badge-floating">Measurable Farm Prosperity</span>
              </div>
              <div className="story-card-body">
                <span className="story-category-tag">Livelihoods & Market Access</span>
                <h3>Proven Yields & Direct Fair Trade</h3>
                <p>
                  From brooding Day 1 chicks to harvesting fully grown heritage and broiler flocks, our farmers achieve over 98% batch survival rates and sell directly to commercial buyers without losing hard-earned margins to broker markups.
                </p>
                <div className="story-meta-pills">
                  <span className="quality-pill">98.6% Survival Rate</span>
                  <span className="quality-pill">Zero Broker Deductions</span>
                  <span className="quality-pill">Premium Farm Gate Prices</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Deep-dive Statistics & Agricultural Impact */}
      <section className="section-wrapper bg-white">
        <div className="container">
          <div className="section-header">
            <div className="section-badge">Worldwide Impact</div>
            <h2 className="section-title">Built for Smallholders & Commercial Keepers Everywhere</h2>
            <p className="section-subtitle">
              From homesteads raising free-range birds to large scale commercial operations.
            </p>
          </div>

          <div className="impact-grid">
            <div className="impact-card card">
              <div className="impact-icon-box bg-green-subtle">
                <Target size={28} className="text-primary" />
              </div>
              <h3>Empowering Smallholders</h3>
              <p>
                Providing farmers of all sizes with enterprise-grade batch mortality monitoring and feed conversion tracking on standard smartphones.
              </p>
            </div>

            <div className="impact-card card">
              <div className="impact-icon-box bg-green-subtle">
                <ShieldCheck size={28} className="text-primary" />
              </div>
              <h3>Veterinary Integrity</h3>
              <p>
                Bridging the gap between certified agricultural officers and poultry keepers to arrest disease outbreaks before they devastate flocks.
              </p>
            </div>

            <div className="impact-card card">
              <div className="impact-icon-box bg-green-subtle">
                <Award size={28} className="text-primary" />
              </div>
              <h3>Ethical Marketplace</h3>
              <p>
                Eliminating layers of opportunistic brokers so farmers receive fair farm-gate prices and consumers receive healthy, traceable food.
              </p>
            </div>
          </div>

          <div className="about-cta-footer-banner">
            <div className="cta-left-text">
              <h3>Join the growing network of smart poultry producers</h3>
              <p>Create your free farm profile and take control of your poultry operations.</p>
            </div>
            <button
              onClick={() => onNavigate('register', 'signup', 'farmer')}
              className="btn btn-primary btn-lg"
            >
              Get Started Free <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
