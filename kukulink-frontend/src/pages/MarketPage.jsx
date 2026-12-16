import React, { useState, useEffect } from 'react';
import { MARKETPLACE_ITEMS, KENYA_COUNTIES } from '../data/poultryData';
import AddProductModal from '../components/AddProductModal';
import {
  Search,
  MapPin,
  ShieldCheck,
  ArrowRight,
  PlusCircle,
  ShoppingBag,
  Pill,
  Egg,
  Sprout,
  Stethoscope,
  Store,
  Bird,
  Trash2,
} from 'lucide-react';

const STORAGE_KEY = 'kukulink_market_listings';

function loadSavedListings() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function getRoleBadgeIcon(role) {
  if (role === 'farmer') return <Sprout size={12} />;
  if (role === 'vet') return <Stethoscope size={12} />;
  return <Store size={12} />;
}

export default function MarketPage({ onSelectProduct }) {
  const [userListings, setUserListings] = useState(loadSavedListings);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [roleFilter, setRoleFilter] = useState('all');
  const [selectedRegion, setSelectedRegion] = useState('all');

  const [addModalOpen, setAddModalOpen] = useState(false);
  const [addModalRole, setAddModalRole] = useState('farmer');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(userListings));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [userListings]);

  const allListings = [...userListings, ...MARKETPLACE_ITEMS];

  const sellerRoles = [
    { id: 'all', label: 'All Sellers' },
    { id: 'farmer', label: 'From Farmers' },
    { id: 'vet', label: 'From Veterinary Doctors' },
    { id: 'seller', label: 'From Product Sellers' },
  ];

  const categories = [
    { id: 'all', label: 'All Products' },
    { id: 'eggs', label: 'Eggs (KES 490 / Crate)' },
    { id: 'chicks', label: 'Chicks & Live Birds' },
    { id: 'vet', label: 'Medicines, Vaccines & Vet Services' },
    { id: 'equipment', label: 'Equipment & Supplies' },
  ];

  const openPostModal = (role = 'farmer') => {
    setAddModalRole(role);
    setAddModalOpen(true);
  };

  const handleAddProduct = (newProduct) => {
    setUserListings((prev) => [newProduct, ...prev]);
    setCategoryFilter('all');
    setRoleFilter('all');
    setSearchTerm('');
    setSelectedRegion('all');
  };

  const handleRemoveUserListing = (e, id) => {
    e.stopPropagation();
    setUserListings((prev) => prev.filter((item) => item.id !== id));
  };

  const filteredItems = allListings.filter((item) => {
    const matchesRole = roleFilter === 'all' || item.sellerRole === roleFilter;
    const matchesCategory =
      categoryFilter === 'all' ||
      (categoryFilter === 'chicks'
        ? item.category === 'chicks' || item.category === 'mature'
        : item.category === categoryFilter);
    const query = searchTerm.toLowerCase();
    const matchesSearch =
      !query ||
      item.title.toLowerCase().includes(query) ||
      item.seller.toLowerCase().includes(query) ||
      item.location.toLowerCase().includes(query) ||
      item.description.toLowerCase().includes(query) ||
      (item.sellerRoleLabel && item.sellerRoleLabel.toLowerCase().includes(query));
    const matchesRegion =
      selectedRegion === 'all' ||
      item.location.toLowerCase().includes(selectedRegion.toLowerCase());
    return matchesRole && matchesCategory && matchesSearch && matchesRegion;
  });

  return (
    <div className="page-transition dedicated-page market-page-container">
      {/* Search Bar & Post Product Header */}
      <div className="market-top-search-banner">
        <div className="container">
          <div className="top-search-headline">
            <span className="market-tag-pill">Direct Agricultural Marketplace (Kisumu Pilot)</span>
            <h1 className="market-heading-top">Buy &amp; Sell Poultry, Eggs, Vet Products &amp; Supplies</h1>
            <p className="market-sub-top">
              Farmers, veterinary doctors, and product sellers list what they sell directly — so buyers and farmers find exactly what they need.
            </p>
            <div className="market-post-cta-row">
              <button
                type="button"
                onClick={() => openPostModal('farmer')}
                className="btn btn-primary btn-sm"
              >
                <Sprout size={15} />
                Post as Farmer
              </button>
              <button
                type="button"
                onClick={() => openPostModal('vet')}
                className="btn btn-secondary btn-sm"
              >
                <Stethoscope size={15} />
                Post as Vet Doctor
              </button>
              <button
                type="button"
                onClick={() => openPostModal('seller')}
                className="btn btn-secondary btn-sm"
              >
                <Store size={15} />
                Post as Product Seller
              </button>
            </div>
          </div>

          <div className="market-search-bar-top">
            <Search size={22} className="search-icon-top" />
            <input
              type="text"
              placeholder="Search eggs (KES 490/crate), Kienyeji birds, vet medicines, vaccines, chicks, incubators..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="market-search-input-top"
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

          {/* Seller Type Filter Row (Farmers / Vet Doctors / Sellers) */}
          <div className="market-role-filter-bar">
            <span className="role-filter-label">Browse by Seller:</span>
            <div className="category-scroll-pills">
              {sellerRoles.map((r) => (
                <button
                  key={r.id}
                  onClick={() => setRoleFilter(r.id)}
                  className={`role-filter-pill ${roleFilter === r.id ? 'active' : ''}`}
                >
                  {r.id === 'farmer' && <Sprout size={14} />}
                  {r.id === 'vet' && <Stethoscope size={14} />}
                  {r.id === 'seller' && <Store size={14} />}
                  <span>{r.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Quick Categories & Location Filter Row */}
          <div className="market-top-filters-row">
            <div className="category-scroll-pills">
              {categories.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setCategoryFilter(c.id)}
                  className={`filter-pill-btn ${categoryFilter === c.id ? 'active' : ''}`}
                >
                  {c.id === 'eggs' && <Egg size={14} style={{ marginRight: 6 }} />}
                  {c.id === 'chicks' && <Bird size={14} style={{ marginRight: 6 }} />}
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
              <span className="spotlight-sub-tag">Open Marketplace for Farmers, Vets &amp; Sellers</span>
              <h2 className="spotlight-title">Sell Your Farm Produce, Vet Products &amp; Poultry Supplies Directly</h2>
              <p className="spotlight-desc">
                Farmers post fresh eggs (KES 490/crate) and mature birds, veterinary doctors list vaccines, medicines, and farm visits, and sellers showcase incubators and chicks — connecting buyers and farmers with zero middlemen.
              </p>
              <div className="spotlight-badges-row">
                <span className="quality-pill">✓ Farmers List Eggs &amp; Live Birds</span>
                <span className="quality-pill">✓ Vet Doctors List Medicines &amp; Care</span>
                <span className="quality-pill">✓ Sellers List Chicks &amp; Equipment</span>
              </div>
              <div className="spotlight-actions">
                <button
                  type="button"
                  onClick={() => openPostModal('farmer')}
                  className="btn btn-primary btn-sm"
                >
                  <PlusCircle size={15} />
                  Post a Product Now
                </button>
                <button
                  type="button"
                  onClick={() => setRoleFilter('vet')}
                  className={`btn btn-sm ${roleFilter === 'vet' ? 'btn-primary' : 'btn-secondary'}`}
                >
                  <Stethoscope size={14} />
                  View Vet Doctor Listings
                </button>
              </div>
            </div>
          </div>

          {/* Results Count & Quick Filter Badges */}
          <div className="results-status-bar">
            <span>
              Showing <strong>{filteredItems.length}</strong> active listings
              {userListings.length > 0 && ` (${userListings.length} posted by you)`}
            </span>
            <span className="verified-status-chip">
              <ShieldCheck size={16} color="#159447" />
              Direct Farmer, Vet &amp; Seller Trade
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
                          <ShieldCheck size={15} className="verified-shield" title="Verified Seller" />
                        )}
                      </div>
                      {product.sellerRoleLabel && (
                        <span className={`role-badge-chip role-${product.sellerRole || 'seller'}`}>
                          {getRoleBadgeIcon(product.sellerRole)}
                          {product.sellerRoleLabel}
                        </span>
                      )}
                    </div>

                    <h4 className="product-title">{product.title}</h4>

                    <div className="product-location-row">
                      <MapPin size={14} className="location-pin" />
                      <span>{product.location}</span>
                    </div>

                    <div className="product-price-bar">
                      <div className="price-stack">
                        <span className="currency-label">Direct Price</span>
                        <span className="price-amount">
                          {product.currency} {Number(product.price).toLocaleString()}
                          <span className="price-unit"> /{product.unit}</span>
                        </span>
                      </div>
                      <span className="min-order-chip">Min: {product.minOrder}</span>
                    </div>

                    <div className="product-card-actions" style={{ display: 'flex', gap: '8px' }}>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectProduct(product);
                        }}
                        className="btn btn-primary btn-sm"
                        style={{ flex: 1 }}
                      >
                        Order / Direct Enquiry
                        <ArrowRight size={15} />
                      </button>
                      {product.isUserCreated && (
                        <button
                          type="button"
                          onClick={(e) => handleRemoveUserListing(e, product.id)}
                          className="btn btn-secondary btn-sm remove-listing-btn"
                          title="Remove your listing"
                          aria-label="Remove listing"
                        >
                          <Trash2 size={15} />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="no-results-box" style={{ gridColumn: 'span 3' }}>
                <ShoppingBag size={48} className="text-muted" />
                <h3>No products found matching your filters</h3>
                <p>Try clearing the search box, choosing &quot;All Sellers&quot;, or post your own product right away.</p>
                <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', justifyContent: 'center' }}>
                  <button
                    onClick={() => {
                      setSearchTerm('');
                      setCategoryFilter('all');
                      setRoleFilter('all');
                      setSelectedRegion('all');
                    }}
                    className="btn btn-secondary btn-sm"
                  >
                    Reset All Filters
                  </button>
                  <button
                    onClick={() => openPostModal('farmer')}
                    className="btn btn-primary btn-sm"
                  >
                    <PlusCircle size={15} />
                    Post a Product
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Bottom Seller Callout */}
          <div className="supplier-callout-card" style={{ marginTop: '56px' }}>
            <div className="supplier-callout-body">
              <div className="callout-icon-box">
                <PlusCircle size={32} />
              </div>
              <div className="callout-text">
                <h3>Have Poultry, Eggs, Veterinary Products, or Equipment to Sell?</h3>
                <p>
                  Post your listing in under 1 minute as a Farmer, Veterinary Doctor, or Product Seller so buyers and farmers can reach you directly.
                </p>
              </div>
            </div>
            <div className="callout-role-buttons">
              <button
                type="button"
                onClick={() => openPostModal('farmer')}
                className="btn btn-primary btn-sm"
              >
                <Sprout size={15} />
                Sell Farm Produce
              </button>
              <button
                type="button"
                onClick={() => openPostModal('vet')}
                className="btn btn-dark btn-sm"
              >
                <Stethoscope size={15} />
                Sell Vet Products / Care
              </button>
              <button
                type="button"
                onClick={() => openPostModal('seller')}
                className="btn btn-secondary btn-sm"
              >
                <Store size={15} />
                Sell Equipment / Chicks
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Post Product Modal */}
      <AddProductModal
        key={`${addModalRole}-${addModalOpen}`}
        isOpen={addModalOpen}
        initialRole={addModalRole}
        onClose={() => setAddModalOpen(false)}
        onAddProduct={handleAddProduct}
      />
    </div>
  );
}
