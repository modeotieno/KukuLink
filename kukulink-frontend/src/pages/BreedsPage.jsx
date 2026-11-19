import React, { useState } from 'react';
import Categories from '../components/Categories';
import { POULTRY_CATEGORIES } from '../data/poultryData';
import { Clock, DollarSign, ArrowRight, Sparkles } from 'lucide-react';

export default function BreedsPage({ onNavigate }) {
  const [filterType, setFilterType] = useState('all');

  const filteredBreeds = POULTRY_CATEGORIES.filter((cat) => {
    if (filterType === 'meat') return cat.id === 'broilers' || cat.id === 'turkeys' || cat.id === 'kienyeji';
    if (filterType === 'eggs') return cat.id === 'layers' || cat.id === 'improved-kienyeji';
    if (filterType === 'dual') return cat.id === 'kienyeji' || cat.id === 'improved-kienyeji' || cat.id === 'ducks';
    if (filterType === 'exotic') return cat.id === 'guinea-fowl' || cat.id === 'breeders';
    return true;
  });

  return (
    <div className="page-transition dedicated-page">
      {/* Page Header */}
      <div className="page-header-banner">
        <div className="container">
          <span className="page-tag-badge">Poultry Breeds & Genetics</span>
          <h1 className="page-main-title">Poultry Breeds & Production Profiles</h1>
          <p className="page-lead-text">
            Explore detailed specifications, production cycles, feeding strategies, and market value for leading poultry species and breeds worldwide.
          </p>
        </div>
      </div>

      {/* Interactive Main Categories Showcase */}
      <Categories
        onNavigate={onNavigate}
        onOpenRegister={() => onNavigate('register', 'signup', 'farmer')}
      />

      {/* Filterable Comprehensive Grid of All 8 Categories */}
      <section className="section-wrapper bg-white">
        <div className="container">
          <div className="section-header">
            <div className="section-badge">Breeds Directory</div>
            <h2 className="section-title">Compare Poultry Production Cycles</h2>
            <p className="section-subtitle">
              Filter by farming objective to find the breed best suited for your climate, land size, and target market.
            </p>

            <div className="breeds-filter-buttons">
              {[
                { id: 'all', label: 'All 8 Categories' },
                { id: 'dual', label: 'Dual-Purpose (Eggs & Meat)' },
                { id: 'meat', label: 'Prime Meat Specialists' },
                { id: 'eggs', label: 'High-Volume Egg Layers' },
                { id: 'exotic', label: 'Breeder Stock & Exotic Birds' },
              ].map((btn) => (
                <button
                  key={btn.id}
                  onClick={() => setFilterType(btn.id)}
                  className={`filter-pill-btn ${filterType === btn.id ? 'active' : ''}`}
                >
                  {btn.label}
                </button>
              ))}
            </div>
          </div>

          <div className="all-breeds-cards-grid">
            {filteredBreeds.map((cat) => (
              <div key={cat.id} className="card breed-overview-card">
                <div className="breed-img-box">
                  <img src={cat.image} alt={cat.name} className="breed-thumb-photo" />
                  <span className="breed-tag-float">{cat.tag}</span>
                </div>
                <div className="breed-card-info">
                  <span className="swahili-subtitle">{cat.localName}</span>
                  <h3 className="breed-card-title">{cat.name}</h3>
                  <p className="breed-card-desc">{cat.description}</p>

                  <div className="breed-quick-specs">
                    <div className="quick-spec-item">
                      <Clock size={15} className="text-primary" />
                      <span>{cat.cycle}</span>
                    </div>
                    <div className="quick-spec-item">
                      <DollarSign size={15} className="text-primary" />
                      <span>{cat.highlight}</span>
                    </div>
                  </div>

                  <div className="popular-breeds-box">
                    <strong>Popular Breed Varieties:</strong>
                    <div className="pills-flex">
                      {cat.popularBreeds.map((b, i) => (
                        <span key={i} className="mini-pill">{b}</span>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={() => onNavigate('register', 'signup', 'farmer')}
                    className="btn btn-primary btn-sm"
                    style={{ width: '100%', marginTop: '16px' }}
                  >
                    Start a {cat.name} Batch
                    <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="brooder-advisory-banner">
            <div className="advisory-left">
              <Sparkles size={24} className="text-primary" />
              <div>
                <h4>Need Day-Old Chicks or Fertile Hatching Eggs?</h4>
                <p>Browse certified hatcheries and parent flock breeders with verified vaccination records.</p>
              </div>
            </div>
            <button
              onClick={() => onNavigate('market')}
              className="btn btn-dark"
            >
              Browse Chicks in Market <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
