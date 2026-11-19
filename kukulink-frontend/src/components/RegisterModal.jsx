import React, { useState } from 'react';
import { X, CheckCircle, ShieldCheck, ArrowRight } from 'lucide-react';
import { GLOBAL_REGIONS } from '../data/poultryData';

export default function RegisterModal({ initialRole = 'farmer', isOpen, onClose }) {
  const [mode, setMode] = useState(initialRole === 'login' ? 'login' : 'register');
  const [selectedRole, setSelectedRole] = useState(
    initialRole === 'login' ? 'farmer' : initialRole
  );
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    region: 'East Africa Region',
    farmSize: '51 - 500 birds',
    password: ''
  });

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  const handleReset = () => {
    setIsSubmitted(false);
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={onClose}>
          <X size={20} />
        </button>

        {!isSubmitted ? (
          <div>
            {/* Modal Header */}
            <div className="modal-header-box">
              <div className="brand-dot-wrap">
                <span className="brand-dot"></span>
              </div>
              <h3 className="modal-title">
                {mode === 'login' ? 'Sign In to KukuLink' : 'Create Your KukuLink Account'}
              </h3>
              <p className="modal-sub">
                {mode === 'login' 
                  ? 'Access your flock records, orders, and farm dashboard.'
                  : 'Join the integrated poultry farming and marketplace network.'}
              </p>
            </div>

            {/* Auth Mode Toggle */}
            <div className="auth-tab-switch">
              <button
                type="button"
                className={`auth-tab ${mode === 'register' ? 'active' : ''}`}
                onClick={() => setMode('register')}
              >
                Register
              </button>
              <button
                type="button"
                className={`auth-tab ${mode === 'login' ? 'active' : ''}`}
                onClick={() => setMode('login')}
              >
                Sign In
              </button>
            </div>

            {mode === 'register' && (
              <div className="role-selector-pills">
                <label className="input-label">Select Your Account Type:</label>
                <div className="pills-grid">
                  {[
                    { id: 'farmer', label: 'Farmer' },
                    { id: 'supplier', label: 'Supplier / Agrovet' },
                    { id: 'vet', label: 'Veterinarian' },
                    { id: 'hatchery', label: 'Hatchery' },
                    { id: 'buyer', label: 'Buyer' }
                  ].map((r) => (
                    <button
                      key={r.id}
                      type="button"
                      onClick={() => setSelectedRole(r.id)}
                      className={`role-pill-btn ${selectedRole === r.id ? 'active' : ''}`}
                    >
                      {r.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} className="modal-form">
              {mode === 'register' && (
                <div className="form-group">
                  <label className="input-label">Full Name or Business Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Alex Morgan or Highland Poultry"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="form-input"
                  />
                </div>
              )}

              <div className="form-group">
                <label className="input-label">Phone / WhatsApp Number</label>
                <input
                  type="tel"
                  required
                  placeholder="e.g. +254 712 345 678 or local number"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="form-input"
                />
              </div>

              {mode === 'register' && (
                <div className="form-row-2">
                  <div className="form-group">
                    <label className="input-label">Operating Region</label>
                    <select
                      value={formData.region}
                      onChange={(e) => setFormData({ ...formData, region: e.target.value })}
                      className="form-input"
                    >
                      {GLOBAL_REGIONS.map((r) => (
                        <option key={r} value={r}>{r}</option>
                      ))}
                    </select>
                  </div>

                  {selectedRole === 'farmer' && (
                    <div className="form-group">
                      <label className="input-label">Estimated Flock Size</label>
                      <select
                        value={formData.farmSize}
                        onChange={(e) => setFormData({ ...formData, farmSize: e.target.value })}
                        className="form-input"
                      >
                        <option value="1 - 50 birds">1 - 50 birds (Homestead)</option>
                        <option value="51 - 500 birds">51 - 500 birds (Semi-commercial)</option>
                        <option value="501 - 2,000 birds">501 - 2,000 birds (Commercial)</option>
                        <option value="2,000+ birds">2,000+ birds (Large Commercial)</option>
                      </select>
                    </div>
                  )}
                </div>
              )}

              <div className="form-group">
                <label className="input-label">Password</label>
                <input
                  type="password"
                  required
                  placeholder="Enter secure password"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="form-input"
                />
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '12px' }}>
                {mode === 'login' ? 'Sign In' : `Register as ${selectedRole.toUpperCase()}`}
                <ArrowRight size={16} />
              </button>

              <div className="modal-trust-note">
                <ShieldCheck size={16} color="#159447" />
                <span>Your information is protected. We will never share your details without consent.</span>
              </div>
            </form>
          </div>
        ) : (
          <div className="success-state-box">
            <div className="success-icon-wrap">
              <CheckCircle size={48} color="#159447" />
            </div>
            <h3>Welcome to KukuLink!</h3>
            <p>
              Your {selectedRole} profile has been initiated successfully. Welcome to the global poultry farming network.
            </p>
            <div className="success-summary-card">
              <div><strong>Name:</strong> {formData.name || 'Valued Farmer'}</div>
              <div><strong>Phone:</strong> {formData.phone}</div>
              <div><strong>Region:</strong> {formData.region}</div>
              <div><strong>Role:</strong> {selectedRole.toUpperCase()}</div>
            </div>
            <button onClick={handleReset} className="btn btn-primary" style={{ width: '100%' }}>
              Proceed to Dashboard Demo
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
