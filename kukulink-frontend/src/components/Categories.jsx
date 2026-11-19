import React, { useState } from 'react';
import { POULTRY_CATEGORIES } from '../data/poultryData';
import { Clock, DollarSign, ChevronRight, Check } from 'lucide-react';

export default function Categories({ onOpenRegister, onNavigate }) {
  const [selectedCategory, setSelectedCategory] = useState(POULTRY_CATEGORIES[0]);

  return (
    <section id="categories" className="section-wrapper bg-white">
      <div className="container">
        <div className="section-header">
          <div className="section-badge">Farming Categories</div>
          <h2 className="section-title">Support for Every Poultry Enterprise</h2>
          <p className="section-subtitle">
            Whether your focus is rapid meat turnaround, continuous egg collection, or hardy free-range heritage birds, KukuLink provides tailored parameters for every bird species.
          </p>
        </div>

        {/* Category Selector Tabs */}
        <div className="category-tabs-scroll">
          <div className="category-tabs-wrapper">
            {POULTRY_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat)}
                className={`category-tab-btn ${selectedCategory.id === cat.id ? 'active' : ''}`}
              >
                <span className="tab-name">{cat.name}</span>
                <span className="tab-swahili">{cat.localName}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Featured Detailed Display for Active Category */}
        <div className="category-detail-card card">
          <div className="category-detail-grid">
            {/* Visual Column */}
            <div className="category-detail-media">
              <img
                src={selectedCategory.image}
                alt={selectedCategory.name}
                className="category-hero-img"
              />
              <div className="category-badge-floating">
                {selectedCategory.tag}
              </div>
            </div>

            {/* Details Content Column */}
            <div className="category-detail-content">
              <div className="detail-meta-header">
                <div>
                  <span className="detail-swahili-pill">{selectedCategory.localName}</span>
                  <h3 className="detail-title">{selectedCategory.name}</h3>
                </div>
              </div>

              <p className="detail-description">{selectedCategory.description}</p>

              <div className="detail-specs-grid">
                <div className="spec-box">
                  <span className="spec-label">Production Cycle</span>
                  <div className="spec-val-row">
                    <Clock size={16} className="text-primary" />
                    <strong>{selectedCategory.cycle}</strong>
                  </div>
                </div>

                <div className="spec-box">
                  <span className="spec-label">Market Value Highlight</span>
                  <div className="spec-val-row">
                    <DollarSign size={16} className="text-primary" />
                    <strong>{selectedCategory.highlight}</strong>
                  </div>
                </div>

                <div className="spec-box full-width">
                  <span className="spec-label">Feeding & Nutritional Strategy</span>
                  <p className="spec-text">{selectedCategory.feedStrategy}</p>
                </div>

                <div className="spec-box full-width">
                  <span className="spec-label">Commercial Suitability</span>
                  <p className="spec-text">{selectedCategory.bestFor}</p>
                </div>
              </div>

              <div className="detail-breeds-section">
                <span className="breeds-label">Popular Breed Varieties:</span>
                <div className="breeds-pills">
                  {selectedCategory.popularBreeds.map((breed, bIdx) => (
                    <span key={bIdx} className="breed-pill">
                      <Check size={13} className="text-primary" />
                      {breed}
                    </span>
                  ))}
                </div>
              </div>

              <div className="detail-actions">
                <button
                  onClick={() => onOpenRegister('farmer')}
                  className="btn btn-primary"
                >
                  Start a {selectedCategory.name} Batch
                  <ChevronRight size={18} />
                </button>
                <button
                  onClick={() => onNavigate ? onNavigate('market') : (window.location.hash = 'marketplace')}
                  className="btn btn-secondary"
                >
                  Browse {selectedCategory.name} Supplies
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Grid of all categories for fast browsing */}
        <div className="categories-quick-grid">
          {POULTRY_CATEGORIES.map((cat) => (
            <div
              key={cat.id}
              className={`quick-cat-card ${selectedCategory.id === cat.id ? 'active-quick-card' : ''}`}
              onClick={() => setSelectedCategory(cat)}
            >
              <img src={cat.image} alt={cat.name} className="quick-cat-thumb" />
              <div className="quick-cat-info">
                <h4>{cat.name}</h4>
                <span>{cat.localName}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
