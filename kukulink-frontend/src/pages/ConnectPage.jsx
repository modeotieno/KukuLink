import React, { useState, useEffect } from 'react';
import {
  Search,
  MapPin,
  ShieldCheck,
  Phone,
  Send,
  Users,
  Sprout,
  Store,
  Stethoscope,
  ShoppingBag,
  Bird,
  PlusCircle,
  CheckCircle,
  X,
  ArrowRight,
  MessageSquare,
} from 'lucide-react';
import { DIRECTORY_MEMBERS, BUYER_REQUESTS, KENYA_COUNTIES } from '../data/poultryData';
import api from '../services/api';

const REQUESTS_STORAGE_KEY = 'kukulink_buyer_requests';

function loadSavedRequests() {
  try {
    const raw = localStorage.getItem(REQUESTS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function RoleIcon({ role, size = 14 }) {
  if (role === 'farmer') return <Sprout size={size} />;
  if (role === 'vet') return <Stethoscope size={size} />;
  if (role === 'hatchery') return <Bird size={size} />;
  if (role === 'buyer') return <ShoppingBag size={size} />;
  return <Store size={size} />;
}

export default function ConnectPage({ onNavigate, onSearchSellerInMarket, currentUser }) {
  const [activeTab, setActiveTab] = useState('directory'); // 'directory' | 'requests'
  const [members, setMembers] = useState(DIRECTORY_MEMBERS);
  const [requests, setRequests] = useState(() => {
    const saved = loadSavedRequests();
    const seen = new Set(saved.map((r) => r.id));
    return [...saved, ...BUYER_REQUESTS.filter((r) => !seen.has(r.id))];
  });

  // Filters
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [demandCategoryFilter, setDemandCategoryFilter] = useState('all');
  const [selectedRegion, setSelectedRegion] = useState('all');

  // Direct Connect Modal state
  const [connectTarget, setConnectTarget] = useState(null); // { type: 'member' | 'request', data }
  const [connectForm, setConnectForm] = useState({
    senderName: currentUser?.fullName || '',
    senderPhone: currentUser?.phone || '',
    senderRole: currentUser?.role || 'customer',
    offerDetails: '',
  });
  const [connectSent, setConnectSent] = useState(false);

  // Post Buy Request Modal state
  const [postReqOpen, setPostReqOpen] = useState(false);
  const [newReq, setNewReq] = useState({
    requesterName: currentUser?.fullName || '',
    requesterPhone: currentUser?.phone || '',
    requesterRole: currentUser?.role === 'farmer' ? 'farmer' : 'customer',
    lookingFor: 'eggs',
    title: '',
    quantityNeeded: '',
    budgetKes: '',
    location: KENYA_COUNTIES[0] || 'Kisumu Central',
    notes: '',
  });
  const [reqSubmitted, setReqSubmitted] = useState(false);

  useEffect(() => {
    let active = true;
    api
      .getDirectory()
      .then((res) => {
        if (active && Array.isArray(res?.data) && res.data.length > 0) {
          setMembers(res.data);
        }
      })
      .catch(() => {
        // Keep seeded fallback seamlessly when backend is offline
      });

    api
      .getBuyerRequests()
      .then((res) => {
        if (active && Array.isArray(res?.data) && res.data.length > 0) {
          const saved = loadSavedRequests();
          const backendIds = new Set(res.data.map((r) => r.id));
          const merged = [...saved.filter((s) => !backendIds.has(s.id)), ...res.data];
          setRequests(merged);
        }
      })
      .catch(() => {
        // Keep seeded + local fallback
      });

    return () => {
      active = false;
    };
  }, []);

  const roleTabs = [
    { id: 'all', label: 'All Members' },
    { id: 'farmer', label: 'Farmers & Producers' },
    { id: 'seller', label: 'Sellers & Agrovets' },
    { id: 'hatchery', label: 'Hatcheries & Chicks' },
    { id: 'vet', label: 'Veterinary Doctors' },
    { id: 'buyer', label: 'Customers & Bulk Buyers' },
  ];

  const demandCategories = [
    { id: 'all', label: 'All Demand' },
    { id: 'eggs', label: 'Need Eggs' },
    { id: 'birds', label: 'Need Live Birds' },
    { id: 'chicks', label: 'Need Chicks (DOCs)' },
    { id: 'vet', label: 'Need Vet Care' },
    { id: 'equipment', label: 'Need Equipment / Feed' },
  ];

  const filteredMembers = members.filter((m) => {
    const r = (m.role || '').toLowerCase();
    const matchesRole =
      roleFilter === 'all' ||
      (roleFilter === 'seller' ? r === 'seller' || r === 'supplier' : r === roleFilter);
    const q = searchTerm.toLowerCase().trim();
    const matchesSearch =
      !q ||
      (m.businessName || '').toLowerCase().includes(q) ||
      (m.name || '').toLowerCase().includes(q) ||
      (m.specialty || '').toLowerCase().includes(q) ||
      (m.region || '').toLowerCase().includes(q);
    const matchesRegion =
      selectedRegion === 'all' ||
      (m.region || '').toLowerCase().includes(selectedRegion.toLowerCase());
    return matchesRole && matchesSearch && matchesRegion;
  });

  const filteredRequests = requests.filter((req) => {
    const matchesCat = demandCategoryFilter === 'all' || req.lookingFor === demandCategoryFilter;
    const q = searchTerm.toLowerCase().trim();
    const matchesSearch =
      !q ||
      (req.title || '').toLowerCase().includes(q) ||
      (req.requesterName || '').toLowerCase().includes(q) ||
      (req.notes || '').toLowerCase().includes(q) ||
      (req.location || '').toLowerCase().includes(q);
    const matchesRegion =
      selectedRegion === 'all' ||
      (req.location || '').toLowerCase().includes(selectedRegion.toLowerCase());
    return matchesCat && matchesSearch && matchesRegion;
  });

  const openConnect = (type, data) => {
    setConnectTarget({ type, data });
    setConnectSent(false);
    setConnectForm({
      senderName: currentUser?.fullName || '',
      senderPhone: currentUser?.phone || '',
      senderRole: currentUser?.role || (type === 'request' ? 'farmer' : 'customer'),
      offerDetails:
        type === 'request'
          ? `Hello ${data.requesterName}, I can supply "${data.title}". Contact me on my phone to arrange delivery.`
          : '',
    });
  };

  const handleSendConnection = async (e) => {
    e.preventDefault();
    if (!connectTarget) return;
    const targetName =
      connectTarget.type === 'member'
        ? connectTarget.data.businessName
        : connectTarget.data.requesterName;

    try {
      await api.createConnection({
        targetId: connectTarget.data.id,
        targetType: connectTarget.type,
        targetName,
        senderName: connectForm.senderName,
        senderPhone: connectForm.senderPhone,
        senderRole: connectForm.senderRole,
        offerDetails: connectForm.offerDetails,
      });
    } catch {
      // Offline fallback proceeds smoothly
    }

    if (connectTarget.type === 'request') {
      setRequests((prev) =>
        prev.map((r) =>
          r.id === connectTarget.data.id
            ? { ...r, responseCount: (r.responseCount || 0) + 1 }
            : r
        )
      );
    }
    setConnectSent(true);
  };

  const handleCreateRequest = async (e) => {
    e.preventDefault();
    const payload = {
      ...newReq,
      budgetKes: Number(newReq.budgetKes) || 0,
    };

    let created = {
      ...payload,
      id: `req_local_${Date.now()}`,
      status: 'open',
      responseCount: 0,
    };

    try {
      const res = await api.createBuyerRequest(payload);
      if (res?.data?.id) {
        created = res.data;
      }
    } catch {
      // Save locally when backend offline
    }

    const updated = [created, ...requests];
    setRequests(updated);
    try {
      const saved = loadSavedRequests();
      localStorage.setItem(REQUESTS_STORAGE_KEY, JSON.stringify([created, ...saved]));
    } catch {
      // Ignore quota errors
    }

    setReqSubmitted(true);
  };

  return (
    <div className="page-transition dedicated-page">
      {/* Header Banner */}
      <div className="page-header-banner">
        <div className="container">
          <span className="page-tag-badge">Kisumu Poultry Ecosystem Network</span>
          <h1 className="page-main-title">
            Connect Customers, Sellers, Farmers &amp; Producers
          </h1>
          <p className="page-lead-text">
            Find trusted Kisumu poultry farmers, product sellers, hatcheries, and vet doctors — or post what you want to buy so local producers find you directly.
          </p>

          <div className="connect-tabs-bar">
            <button
              type="button"
              onClick={() => setActiveTab('directory')}
              className={`connect-tab-btn ${activeTab === 'directory' ? 'active' : ''}`}
            >
              <Users size={17} />
              <span>Find Sellers, Farmers &amp; Producers ({members.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('requests')}
              className={`connect-tab-btn ${activeTab === 'requests' ? 'active' : ''}`}
            >
              <MessageSquare size={17} />
              <span>Customer &amp; Farmer Requests ({requests.length})</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setReqSubmitted(false);
                setPostReqOpen(true);
              }}
              className="btn btn-primary btn-sm"
            >
              <PlusCircle size={15} />
              Post What You Need
            </button>
          </div>
        </div>
      </div>

      {/* Filter Toolbar */}
      <section className="section-wrapper bg-white" style={{ paddingTop: '32px' }}>
        <div className="container">
          <div className="connect-filter-panel">
            <div className="market-search-bar-top" style={{ marginBottom: '16px' }}>
              <Search size={20} className="search-icon-top" />
              <input
                type="text"
                placeholder={
                  activeTab === 'directory'
                    ? 'Search farmers, sellers, hatcheries, vets, Kienyeji, eggs, or Kisumu area...'
                    : 'Search active customer orders, egg demand, chicks needed, or vet requests...'
                }
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="market-search-input-top"
              />
              {searchTerm && (
                <button onClick={() => setSearchTerm('')} className="clear-search-btn">
                  Clear
                </button>
              )}
            </div>

            <div className="market-top-filters-row">
              <div className="category-scroll-pills">
                {(activeTab === 'directory' ? roleTabs : demandCategories).map((item) => {
                  const isActive =
                    activeTab === 'directory'
                      ? roleFilter === item.id
                      : demandCategoryFilter === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() =>
                        activeTab === 'directory'
                          ? setRoleFilter(item.id)
                          : setDemandCategoryFilter(item.id)
                      }
                      className={`filter-pill-btn ${isActive ? 'active' : ''}`}
                    >
                      {item.label}
                    </button>
                  );
                })}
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
                    <option key={c} value={c}>
                      {c} Sub-County
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* TAB 1: DIRECTORY OF SELLERS, FARMERS, HATCHERIES, VETS & BUYERS */}
          {activeTab === 'directory' ? (
            <>
              <div className="results-status-bar">
                <span>
                  Showing <strong>{filteredMembers.length}</strong> verified Kisumu network members
                </span>
                <span className="verified-status-chip">
                  <ShieldCheck size={16} color="#159447" />
                  Direct Contact — Zero Brokers
                </span>
              </div>

              <div className="directory-grid">
                {filteredMembers.map((member) => (
                  <div key={member.id} className="card directory-card">
                    <div className="directory-card-top">
                      <span className={`role-badge-chip role-${member.role === 'supplier' ? 'seller' : member.role}`}>
                        <RoleIcon role={member.role} size={13} />
                        {member.roleLabel}
                      </span>
                      {member.verified && (
                        <span className="verified-pill">
                          <ShieldCheck size={13} /> Verified
                        </span>
                      )}
                    </div>

                    <h3 className="directory-biz-name">{member.businessName}</h3>
                    <p className="directory-person-name">Contact: {member.name}</p>

                    <div className="directory-meta-list">
                      <div className="directory-meta-item">
                        <MapPin size={14} className="text-primary" />
                        <span>{member.region}</span>
                      </div>
                      <div className="directory-meta-item">
                        <Phone size={14} className="text-primary" />
                        <span>{member.phone}</span>
                      </div>
                    </div>

                    <div className="directory-specialty-box">
                      <span className="specialty-label">Supplies / Focus:</span>
                      <p>{member.specialty}</p>
                    </div>

                    <div className="directory-card-actions">
                      <button
                        type="button"
                        onClick={() => openConnect('member', member)}
                        className="btn btn-primary btn-sm"
                        style={{ flex: 1 }}
                      >
                        <Send size={14} />
                        Connect Directly
                      </button>
                      {member.listingCount > 0 && onSearchSellerInMarket ? (
                        <button
                          type="button"
                          onClick={() => onSearchSellerInMarket(member.businessName)}
                          className="btn btn-secondary btn-sm"
                        >
                          Listings ({member.listingCount})
                        </button>
                      ) : (
                        <a href={`tel:${member.phone}`} className="btn btn-secondary btn-sm">
                          <Phone size={14} /> Call
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {filteredMembers.length === 0 && (
                <div className="no-results-box">
                  <Users size={44} className="text-muted" />
                  <h3>No network members match this filter</h3>
                  <p>Try clearing your search or selecting &quot;All Kisumu Sub-Counties&quot;.</p>
                  <button
                    onClick={() => {
                      setSearchTerm('');
                      setRoleFilter('all');
                      setSelectedRegion('all');
                    }}
                    className="btn btn-secondary btn-sm"
                  >
                    Reset Filters
                  </button>
                </div>
              )}
            </>
          ) : (
            /* TAB 2: BUYER & FARMER DEMAND BOARD */
            <>
              <div className="results-status-bar">
                <span>
                  Showing <strong>{filteredRequests.length}</strong> open buyer &amp; farmer requests
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setReqSubmitted(false);
                    setPostReqOpen(true);
                  }}
                  className="btn btn-primary btn-sm"
                >
                  <PlusCircle size={14} />
                  Post New Buy Request
                </button>
              </div>

              <div className="requests-grid">
                {filteredRequests.map((req) => (
                  <div key={req.id} className="card demand-card">
                    <div className="directory-card-top">
                      <span className={`role-badge-chip role-${req.requesterRole === 'farmer' ? 'farmer' : 'buyer'}`}>
                        <RoleIcon role={req.requesterRole === 'farmer' ? 'farmer' : 'buyer'} size={13} />
                        {req.requesterRole === 'farmer' ? 'Farmer Looking For Inputs' : 'Customer Looking To Buy'}
                      </span>
                      <span className="open-demand-pill">Open Demand</span>
                    </div>

                    <h3 className="directory-biz-name">{req.title}</h3>
                    <p className="directory-person-name">Posted by: {req.requesterName}</p>

                    <div className="demand-specs-row">
                      <div>
                        <span>Quantity:</span>
                        <strong>{req.quantityNeeded}</strong>
                      </div>
                      {req.budgetKes > 0 && (
                        <div>
                          <span>Target Price:</span>
                          <strong>KES {Number(req.budgetKes).toLocaleString()}</strong>
                        </div>
                      )}
                    </div>

                    <p className="demand-notes">{req.notes}</p>

                    <div className="directory-meta-list">
                      <div className="directory-meta-item">
                        <MapPin size={14} className="text-primary" />
                        <span>{req.location}</span>
                      </div>
                      <div className="directory-meta-item">
                        <MessageSquare size={14} className="text-primary" />
                        <span>{req.responseCount || 0} producer offers sent</span>
                      </div>
                    </div>

                    <div className="directory-card-actions">
                      <button
                        type="button"
                        onClick={() => openConnect('request', req)}
                        className="btn btn-primary btn-sm"
                        style={{ flex: 1 }}
                      >
                        <ArrowRight size={14} />
                        I Can Supply / Connect
                      </button>
                      <a href={`tel:${req.requesterPhone}`} className="btn btn-secondary btn-sm">
                        <Phone size={14} /> Call
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          {/* Bottom Onboarding Banner */}
          <div className="supplier-callout-card" style={{ marginTop: '48px' }}>
            <div className="supplier-callout-body">
              <div className="callout-icon-box">
                <Users size={30} />
              </div>
              <div className="callout-text">
                <h3>Want Your Farm, Agrovet, Hatchery, or Buyer Profile Listed Here?</h3>
                <p>
                  Create your free KukuLink account so customers, farmers, and suppliers across Kisumu can discover and connect with you instantly.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('register', 'signup', 'farmer')}
              className="btn btn-primary btn-lg"
            >
              Join KukuLink Network <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </section>

      {/* Direct Connection Modal */}
      {connectTarget && (
        <div className="modal-backdrop" onClick={() => setConnectTarget(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close-btn" onClick={() => setConnectTarget(null)}>
              <X size={20} />
            </button>

            {!connectSent ? (
              <div>
                <span className="modal-role-pill">Direct Connection</span>
                <h3 style={{ fontSize: '1.4rem', marginBottom: '6px' }}>
                  Connect with{' '}
                  {connectTarget.type === 'member'
                    ? connectTarget.data.businessName
                    : connectTarget.data.requesterName}
                </h3>
                <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', marginBottom: '16px' }}>
                  {connectTarget.type === 'member'
                    ? `${connectTarget.data.roleLabel} • ${connectTarget.data.region}`
                    : `Demand: ${connectTarget.data.title}`}
                </p>

                <form onSubmit={handleSendConnection} className="add-product-form">
                  <div className="form-row-2">
                    <div className="form-group">
                      <label className="input-label">Your Name / Farm</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Jane Achieng"
                        value={connectForm.senderName}
                        onChange={(e) => setConnectForm({ ...connectForm, senderName: e.target.value })}
                        className="form-input"
                      />
                    </div>
                    <div className="form-group">
                      <label className="input-label">Your Phone / WhatsApp</label>
                      <input
                        type="tel"
                        required
                        placeholder="e.g. +254 712 345 678"
                        value={connectForm.senderPhone}
                        onChange={(e) => setConnectForm({ ...connectForm, senderPhone: e.target.value })}
                        className="form-input"
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="input-label">Your Role</label>
                    <select
                      value={connectForm.senderRole}
                      onChange={(e) => setConnectForm({ ...connectForm, senderRole: e.target.value })}
                      className="form-input"
                    >
                      <option value="customer">Customer / Buyer</option>
                      <option value="farmer">Poultry Farmer / Producer</option>
                      <option value="seller">Product Seller / Agrovet</option>
                      <option value="hatchery">Hatchery Operator</option>
                      <option value="vet">Veterinary Doctor</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label className="input-label">Your Message / Offer Details</label>
                    <textarea
                      rows="3"
                      required
                      placeholder="Specify quantities, prices, availability, or ask a question..."
                      value={connectForm.offerDetails}
                      onChange={(e) => setConnectForm({ ...connectForm, offerDetails: e.target.value })}
                      className="form-input"
                    />
                  </div>

                  <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                    <Send size={16} /> Send Connection Request
                  </button>
                </form>
              </div>
            ) : (
              <div className="success-state-box">
                <div className="success-icon-wrap">
                  <CheckCircle size={48} color="#159447" />
                </div>
                <h3>Connection Request Sent!</h3>
                <p>
                  Your message has been delivered with your phone number (<strong>{connectForm.senderPhone}</strong>). You can also reach them directly at{' '}
                  <strong>
                    {connectTarget.type === 'member'
                      ? connectTarget.data.phone
                      : connectTarget.data.requesterPhone}
                  </strong>.
                </p>
                <button
                  onClick={() => setConnectTarget(null)}
                  className="btn btn-primary"
                  style={{ width: '100%', marginTop: '14px' }}
                >
                  Done
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Post Demand / Buy Request Modal */}
      {postReqOpen && (
        <div className="modal-backdrop" onClick={() => setPostReqOpen(false)}>
          <div className="modal-content add-product-modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close-btn" onClick={() => setPostReqOpen(false)}>
              <X size={20} />
            </button>

            {!reqSubmitted ? (
              <div>
                <div className="add-product-modal-header">
                  <span className="modal-role-pill">Post What You Need</span>
                  <h3>Let Farmers, Sellers &amp; Producers Find You</h3>
                  <p>Post what poultry products, chicks, feeds, or veterinary services you want to buy in Kisumu.</p>
                </div>

                <form onSubmit={handleCreateRequest} className="add-product-form">
                  <div className="form-row-2">
                    <div className="form-group">
                      <label className="input-label">Your Name / Business</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Kisumu Fresh Mart or John Otieno"
                        value={newReq.requesterName}
                        onChange={(e) => setNewReq({ ...newReq, requesterName: e.target.value })}
                        className="form-input"
                      />
                    </div>
                    <div className="form-group">
                      <label className="input-label">Phone / WhatsApp Number</label>
                      <input
                        type="tel"
                        required
                        placeholder="e.g. +254 722 111 222"
                        value={newReq.requesterPhone}
                        onChange={(e) => setNewReq({ ...newReq, requesterPhone: e.target.value })}
                        className="form-input"
                      />
                    </div>
                  </div>

                  <div className="form-row-2">
                    <div className="form-group">
                      <label className="input-label">I am a:</label>
                      <select
                        value={newReq.requesterRole}
                        onChange={(e) => setNewReq({ ...newReq, requesterRole: e.target.value })}
                        className="form-input"
                      >
                        <option value="customer">Customer / Hotel / Retailer</option>
                        <option value="farmer">Farmer Looking for Inputs / Chicks / Vet</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label className="input-label">What Are You Looking For?</label>
                      <select
                        value={newReq.lookingFor}
                        onChange={(e) => setNewReq({ ...newReq, lookingFor: e.target.value })}
                        className="form-input"
                      >
                        <option value="eggs">Table or Hatching Eggs</option>
                        <option value="birds">Mature Poultry (Kienyeji / Broilers)</option>
                        <option value="chicks">Day-Old Chicks (DOCs)</option>
                        <option value="vet">Veterinary Doctor / Vaccines</option>
                        <option value="equipment">Feeds / Incubators / Equipment</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="input-label">Request Title</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Looking for 20 crates of Kienyeji eggs weekly"
                      value={newReq.title}
                      onChange={(e) => setNewReq({ ...newReq, title: e.target.value })}
                      className="form-input"
                    />
                  </div>

                  <div className="form-row-3">
                    <div className="form-group">
                      <label className="input-label">Quantity Needed</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. 20 crates / 100 chicks"
                        value={newReq.quantityNeeded}
                        onChange={(e) => setNewReq({ ...newReq, quantityNeeded: e.target.value })}
                        className="form-input"
                      />
                    </div>
                    <div className="form-group">
                      <label className="input-label">Target Budget (KES)</label>
                      <input
                        type="number"
                        min="0"
                        placeholder="e.g. 490"
                        value={newReq.budgetKes}
                        onChange={(e) => setNewReq({ ...newReq, budgetKes: e.target.value })}
                        className="form-input"
                      />
                    </div>
                    <div className="form-group">
                      <label className="input-label">Kisumu Sub-County</label>
                      <select
                        value={newReq.location}
                        onChange={(e) => setNewReq({ ...newReq, location: e.target.value })}
                        className="form-input"
                      >
                        {KENYA_COUNTIES.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="input-label">Delivery / Quality Notes</label>
                    <textarea
                      rows="3"
                      required
                      placeholder="Describe preferred delivery days, breed preferences, or payment terms..."
                      value={newReq.notes}
                      onChange={(e) => setNewReq({ ...newReq, notes: e.target.value })}
                      className="form-input"
                    />
                  </div>

                  <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%' }}>
                    <PlusCircle size={17} /> Publish Request Live
                  </button>
                </form>
              </div>
            ) : (
              <div className="success-state-box">
                <div className="success-icon-wrap">
                  <CheckCircle size={48} color="#159447" />
                </div>
                <h3>Request Published!</h3>
                <p>
                  Your request <strong>{newReq.title}</strong> is now live on the Demand Board. Local Kisumu farmers, hatcheries, and sellers can now connect with you directly.
                </p>
                <button
                  onClick={() => {
                    setPostReqOpen(false);
                    setActiveTab('requests');
                  }}
                  className="btn btn-primary"
                  style={{ width: '100%', marginTop: '14px' }}
                >
                  View on Demand Board
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

