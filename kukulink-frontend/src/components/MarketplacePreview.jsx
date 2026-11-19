import React, { useState } from 'react';
import { 
  MapPin, 
  ShieldCheck, 
  ArrowRight, 
  Search, 
  PlusCircle
} from 'lucide-react';
import { MARKETPLACE_ITEMS } from '../data/poultryData';

export default function MarketplacePreview({ onSelectProduct, onOpenRegister }) {
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const filterTabs = [
    { id: 'all', label: 'All Products' },
    { id: 'eggs', label: 'Fresh Eggs (KES 490/Crate)' },
    { id: 'chicks', label: 'Day-Old Chicks & Birds' },
    { id: 'equipment', label: 'Equipment & Incubators' },
    { id: 'vet', label: 'Veterinary & Vaccines' },
  ];

  const filteredItems = MARKETPLACE_ITEMS.filter((item) => {
    const matchesFilter = activeFilter === 'all' || item.category === activeFilter;
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.seller.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.location.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <section id="marketplace" className="section-wrapper bg-white">
      <div className="container">
        <div className="section-header">
          <div className="section-badge">Agro-Marketplace</div>
          <h2 className="section-title">Verified Poultry Supplies & Direct Off-Take</h2>
          <p className="section-subtitle">
            Source high-grade inputs directly from verified millers and hatcheries, or advertise your flock and eggs to ready buyers with zero middleman deductions.
          </p>
        </div>

        {/* Search & Filter Toolbar */}
        <div className="marketplace-toolbar">
          <div className="search-input-box">
            <Search size={18} className="search-icon" />
            <input
              type="text"
              placeholder="Search feeds, day-old chicks, incubators, region..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>

          <div className="filter-pills-row">
            {filterTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveFilter(tab.id)}
                className={`filter-pill-btn ${activeFilter === tab.id ? 'active' : ''}`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        <div className="marketplace-grid">
          {filteredItems.map((product) => (
            <div 
              key={product.id} 
              className="card product-card"
              onClick={() => onSelectProduct(product)}
            >
              <div className="product-media-wrap">
                <img src={product.image} alt={product.title} className="product-thumb" />
                <span className="product-category-tag">{product.categoryLabel}</span>
                {product.badge && (
                  <span className="product-badge-flag">{product.badge}</span>
                )}
              </div>

              <div className="product-body">
                <div className="product-seller-row">
                  <div className="seller-name-box">
                    <span className="seller-name">{product.seller}</span>
                    {product.verified && (
                      <ShieldCheck size={15} className="verified-shield" title="Verified Quality Supplier" />
                    )}
                  </div>
                </div>

                <h4 className="product-title">{product.title}</h4>

                <div className="product-location-row">
                  <MapPin size={14} className="location-pin" />
                  <span>{product.location}</span>
                </div>

                <div className="product-price-bar">
                  <div className="price-stack">
                    <span className="currency-label">Price</span>
                    <span className="price-amount">
                      {product.currency} {product.price.toLocaleString()}
                      <span className="price-unit"> /{product.unit}</span>
                    </span>
                  </div>
                  <span className="min-order-chip">Min: {product.minOrder}</span>
                </div>

                <div className="product-card-actions">
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectProduct(product);
                    }}
                    className="btn btn-primary btn-sm"
                    style={{ width: '100%' }}
                  >
                    View Details & Enquire
                    <ArrowRight size={15} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Callout Banner for Suppliers & Hatcheries */}
        <div className="supplier-callout-card">
          <div className="supplier-callout-body">
            <div className="callout-icon-box">
              <PlusCircle size={32} />
            </div>
            <div className="callout-text">
              <h3>Are you an Agrovet, Feed Manufacturer, or Hatchery?</h3>
              <p>
                Reach thousands of verified poultry farmers in need of quality feeds, vaccines, feeders, and day-old chicks every month.
              </p>
            </div>
          </div>
          <button
            onClick={() => onOpenRegister('supplier')}
            className="btn btn-dark btn-lg"
          >
            Register as a Supplier
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
