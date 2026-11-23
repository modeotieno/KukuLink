import React, { useState } from 'react';
import { MARKETPLACE_ITEMS, KENYA_COUNTIES } from '../data/poultryData';
import { 
  Search, 
  MapPin, 
  ShieldCheck, 
  ArrowRight, 
  PlusCircle, 
  ShoppingBag,
  Pill,
  Egg
} from 'lucide-react';

export default function MarketPage({ onSelectProduct, onNavigate }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [selectedRegion, setSelectedRegion] = useState('all');

  const categories = [
    { id: 'all', label: 'All Products' },
    { id: 'eggs', label: 'Eggs (KES 490 / Crate)' },
    { id: 'vet', label: 'Medicines, Vaccines & Health' },
    { id: 'chicks', label: 'Day-Old Chicks & Birds' },
    { id: 'equipment', label: 'Equipment & Incubators' },
  ];

  const filteredItems = MARKETPLACE_ITEMS.filter((item) => {
    const matchesCategory = categoryFilter === 'all' || item.category === categoryFilter;
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.seller.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRegion = selectedRegion === 'all' || item.location.toLowerCase().includes(selectedRegion.toLowerCase());
    return matchesCategory && matchesSearch && matchesRegion;
  });

  return (
    <div className="page-transition dedicated-page market-page-container">
      {/* Search Bar Placed Prominently at the Very Top */}
      <div className="market-top-search-banner">
        <div className="container">
          <div className="top-search-headline">
            <span className="market-tag-pill">Direct Agricultural Marketplace (Kisumu Pilot)</span>
            <h1 className="market-heading-top">Poultry Medicines, Eggs, Chicks & Equipment Marketplace</h1>
            <p className="market-sub-top">Direct trade connecting farmers across Kisumu County with fresh table & hatching eggs (KES 490/crate), licensed veterinary pharmaceuticals, and hatcheries.</p>
          </div>

          <div className="market-search-bar-top">
            <Search size={22} className="search-icon-top" />
            <input
              type="text"
              placeholder="Search eggs (KES 490/crate), veterinary medicines (Intracox, Enrocin, Vaccines), chicks, incubators..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="market-search-input-top"
              autoFocus
            />
            {searchTerm && (
              <button 
                onClick={() => setSearchTerm('')}
                className="clear-search-btn"
                title="Clear search"
              >
                Clear
              </button>
            )}
          </div>

          {/* Quick Categories & Filter Pills */}
          <div className="market-top-filters-row">
            <div className="category-scroll-pills">
              {categories.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setCategoryFilter(c.id)}
                  className={`filter-pill-btn ${categoryFilter === c.id ? 'active' : ''}`}
                >
                  {c.id === 'eggs' && <Egg size={14} style={{ marginRight: 6 }} />}
                  {c.id === 'vet' && <Pill size={14} style={{ marginRight: 6 }} />}
                  {c.label}
                </button>
              ))}
            </div>

            <div className="county-filter-box">
              <MapPin size={16} className="text-primary" />
              <select
                value={selectedRegion}
                onChange={(e) => setSelectedRegion(e.target.value)}
                className="county-select"
              >
                <option value="all">All Kisumu Sub-Counties</option>
                {KENYA_COUNTIES.map((c) => (
                  <option key={c} value={c}>{c} Sub-County</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      <section className="section-wrapper bg-white" style={{ paddingTop: '28px' }}>
        <div className="container">
          {/* Verified Suppliers & Input Spotlight */}
          <div className="market-supplier-spotlight-card" style={{ marginBottom: '32px' }}>
            <div className="spotlight-image-col">
              <img 
                src="/images/features/agrovet-feed-store.jpg" 
                alt="Poultry farmers and verified agricultural suppliers" 
                className="supplier-spotlight-img"
              />
              <span className="supplier-spotlight-badge">Verified Agricultural Network</span>
            </div>
            <div className="spotlight-text-col">
              <span className="spotlight-sub-tag">Vetted Producers, Hatcheries & Agrovets</span>
              <h2 className="spotlight-title">Source Certified Medicines, Day-Old Chicks & Fresh Eggs Directly</h2>
              <p className="spotlight-desc">
                Every producer, veterinary pharmacy, and hatchery on KukuLink is verified. Buy farm-fresh table eggs at KES 490 per crate, licensed veterinary pharmaceuticals, and vaccinated Day-Old Chicks with fair prices and direct delivery across Kisumu County.
              </p>
              <div className="spotlight-badges-row">
                <span className="quality-pill">✓ Fixed KES 490 / Crate for Fresh Eggs</span>
                <span className="quality-pill">✓ Certified Veterinary Pharmaceuticals</span>
                <span className="quality-pill">✓ Zero Middleman Broker Markups</span>
              </div>
              <div className="spotlight-actions">
                <button 
                  onClick={() => setCategoryFilter('eggs')}
                  className={`btn btn-sm ${categoryFilter === 'eggs' ? 'btn-primary' : 'btn-secondary'}`}
                >
                  <Egg size={14} style={{ marginRight: 6 }} />
                  Filter Eggs (KES 490 / Crate)
                </button>
                <button 
                  onClick={() => setCategoryFilter('vet')}
                  className={`btn btn-sm ${categoryFilter === 'vet' ? 'btn-primary' : 'btn-secondary'}`}
                >
                  <Pill size={14} style={{ marginRight: 6 }} />
                  Filter Veterinary Supplies
                </button>
              </div>
            </div>
          </div>

          {/* Results Count & Quick Filter Badges */}
          <div className="results-status-bar">
            <span>
              Showing <strong>{filteredItems.length}</strong> genuine verified products
            </span>
            <span className="verified-status-chip">
              <ShieldCheck size={16} color="#159447" /> 
              Certified Manufacturer & Agrovet Guaranteed
            </span>
          </div>

          {/* Products Grid */}
          <div className="marketplace-grid">
            {filteredItems.length > 0 ? (
              filteredItems.map((product) => (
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
                          <ShieldCheck size={15} className="verified-shield" title="Verified Genuine Supplier" />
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
                        <span className="currency-label">Verified Price</span>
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
                        Order / Direct Enquiry
                        <ArrowRight size={15} />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="no-results-box" style={{ gridColumn: 'span 3' }}>
                <ShoppingBag size={48} className="text-muted" />
                <h3>No products found matching "{searchTerm}"</h3>
                <p>Try searching by ingredient, feed stage (starter, layer, finisher), or medicine name (tylodox, vaccine, amprolium).</p>
                <button
                  onClick={() => { setSearchTerm(''); setCategoryFilter('all'); setSelectedRegion('all'); }}
                  className="btn btn-secondary btn-sm"
                >
                  Reset All Filters
                </button>
              </div>
            )}
          </div>

          {/* Supplier Callout */}
          <div className="supplier-callout-card" style={{ marginTop: '56px' }}>
            <div className="supplier-callout-body">
              <div className="callout-icon-box">
                <PlusCircle size={32} />
              </div>
              <div className="callout-text">
                <h3>Are you a Licensed Agrovet, Feed Manufacturer, or Hatchery?</h3>
                <p>
                  List genuine commercial feeds, vaccines, medicines, and day-old chicks directly to active poultry producers.
                </p>
              </div>
            </div>
            <button
              onClick={() => onNavigate('register', 'signup', 'supplier')}
              className="btn btn-dark btn-lg"
            >
              List Products on Marketplace
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
