import React, { useState } from 'react';
import { 
  UserCheck, 
  LogIn, 
  CheckCircle, 
  ShieldCheck, 
  ArrowRight, 
  Eye, 
  EyeOff, 
  Sparkles,
  Award
} from 'lucide-react';
import { GLOBAL_REGIONS, KENYA_COUNTIES, USER_ROLES } from '../data/poultryData';

export default function RegisterPage({ initialTab = 'signup', initialRole = 'farmer' }) {
  const [activeTab, setActiveTab] = useState(initialTab); // 'signup' or 'signin'
  const [selectedRole, setSelectedRole] = useState(initialRole);
  const [showPassword, setShowPassword] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  // Sign up form state
  const [signUpData, setSignUpData] = useState({
    fullName: '',
    phone: '',
    region: 'Kisumu Central, Kisumu',
    flockSize: '51 - 500 birds',
    poultryType: 'Free-Range Heritage',
    businessName: '',
    password: ''
  });

  // Sign in form state
  const [signInData, setSignInData] = useState({
    loginIdentifier: '',
    password: ''
  });

  const handleSignUpSubmit = (e) => {
    e.preventDefault();
    setSuccessMessage(`Account successfully created for ${signUpData.fullName || 'User'} as ${selectedRole.toUpperCase()} in ${signUpData.region}.`);
    setIsSuccess(true);
  };

  const handleSignInSubmit = (e) => {
    e.preventDefault();
    setSuccessMessage(`Welcome back! Logged in as ${signInData.loginIdentifier || 'Poultry Producer'}.`);
    setIsSuccess(true);
  };

  const handleDemoLogin = () => {
    setSignInData({
      loginIdentifier: 'farmer@kukulink.com',
      password: '••••••••'
    });
    setSuccessMessage('Welcome back, Alex Morgan! (Highland Farm - 450 Layer Pullets)');
    setIsSuccess(true);
  };

  const currentRoleObj = USER_ROLES.find(
    (r) => r.role.toLowerCase().includes(selectedRole.toLowerCase())
  ) || USER_ROLES[0];

  return (
    <div className="page-transition dedicated-page">
      {/* Page Header */}
      <div className="page-header-banner">
        <div className="container">
          <span className="page-tag-badge">Access & Membership</span>
          <h1 className="page-main-title">
            {activeTab === 'signup' ? 'Join the KukuLink Network' : 'Sign In to Your Account'}
          </h1>
          <p className="page-lead-text">
            {activeTab === 'signup' 
              ? 'Register your poultry farm, agrovet business, veterinary practice, or buyer profile in under 2 minutes.' 
              : 'Access your farm flock records, daily mortality logs, feeding guides, and marketplace transactions.'}
          </p>
        </div>
      </div>

      <section className="section-wrapper bg-white">
        <div className="container">
          <div className="auth-box-container">
            {/* Top Switcher: Sign Up vs Sign In */}
            <div className="auth-main-tabs">
              <button
                type="button"
                onClick={() => { setActiveTab('signup'); setIsSuccess(false); }}
                className={`auth-main-tab-btn ${activeTab === 'signup' ? 'active' : ''}`}
              >
                <UserCheck size={18} />
                <span>Create Account (Sign Up)</span>
              </button>
              <button
                type="button"
                onClick={() => { setActiveTab('signin'); setIsSuccess(false); }}
                className={`auth-main-tab-btn ${activeTab === 'signin' ? 'active' : ''}`}
              >
                <LogIn size={18} />
                <span>Existing Member (Sign In)</span>
              </button>
            </div>

            {/* Inner Content */}
            <div className="card auth-card-body">
              {!isSuccess ? (
                <>
                  {activeTab === 'signup' ? (
                    <div>
                      {/* Role Selector Header */}
                      <div className="auth-section-title-wrap">
                        <h3>Select Your User Role:</h3>
                        <p>Choose the account type that best describes your activity in the poultry value chain.</p>
                      </div>

                      <div className="role-pills-row">
                        {[
                          { id: 'farmer', label: 'Farmer / Producer' },
                          { id: 'supplier', label: 'Input Supplier / Agrovet' },
                          { id: 'vet', label: 'Veterinarian' },
                          { id: 'hatchery', label: 'Hatchery Operator' },
                          { id: 'buyer', label: 'Poultry & Egg Buyer' }
                        ].map((role) => (
                          <button
                            key={role.id}
                            type="button"
                            onClick={() => setSelectedRole(role.id)}
                            className={`auth-role-pill ${selectedRole === role.id ? 'active' : ''}`}
                          >
                            {role.label}
                          </button>
                        ))}
                      </div>

                      {/* Role Benefits Bar */}
                      <div className="selected-role-perks-box">
                        <div className="role-tag-highlight">
                          <Award size={16} className="text-primary" />
                          <strong>Benefits for {currentRoleObj.role}:</strong>
                        </div>
                        <div className="perks-chips-list">
                          {currentRoleObj.perks.map((p, idx) => (
                            <span key={idx} className="perk-chip">✓ {p}</span>
                          ))}
                        </div>
                      </div>

                      {/* Sign Up Form */}
                      <form onSubmit={handleSignUpSubmit} className="auth-form-fields">
                        <div className="form-row-2">
                          <div className="form-group">
                            <label className="input-label">
                              {selectedRole === 'supplier' || selectedRole === 'hatchery'
                                ? 'Business / Hatchery Name'
                                : 'Full Name'}
                            </label>
                            <input
                              type="text"
                              required
                              placeholder={selectedRole === 'farmer' ? 'e.g. David Kiprono' : 'e.g. Apex Agri-Feeds Ltd'}
                              value={signUpData.fullName}
                              onChange={(e) => setSignUpData({ ...signUpData, fullName: e.target.value })}
                              className="form-input"
                            />
                          </div>

                          <div className="form-group">
                            <label className="input-label">Phone / WhatsApp Number</label>
                            <input
                              type="tel"
                              required
                              placeholder="e.g. +254 722 123 456 or local number"
                              value={signUpData.phone}
                              onChange={(e) => setSignUpData({ ...signUpData, phone: e.target.value })}
                              className="form-input"
                            />
                          </div>
                        </div>

                        <div className="form-row-2">
                          <div className="form-group">
                            <label className="input-label">Sub-County (Kisumu Pilot)</label>
                            <select
                              value={signUpData.region}
                              onChange={(e) => setSignUpData({ ...signUpData, region: e.target.value })}
                              className="form-input"
                            >
                              <optgroup label="Kisumu County Sub-Counties">
                                {KENYA_COUNTIES.map((c) => (
                                  <option key={c} value={`${c}, Kisumu`}>{c} Sub-County</option>
                                ))}
                              </optgroup>
                              <optgroup label="Regional / International">
                                {GLOBAL_REGIONS.map((r) => (
                                  <option key={r} value={r}>{r}</option>
                                ))}
                              </optgroup>
                            </select>
                          </div>

                          {selectedRole === 'farmer' && (
                            <div className="form-group">
                              <label className="input-label">Flock Population</label>
                              <select
                                value={signUpData.flockSize}
                                onChange={(e) => setSignUpData({ ...signUpData, flockSize: e.target.value })}
                                className="form-input"
                              >
                                <option value="1 - 50 birds">1 - 50 birds (Homestead)</option>
                                <option value="51 - 500 birds">51 - 500 birds (Semi-commercial)</option>
                                <option value="501 - 2,000 birds">501 - 2,000 birds (Commercial)</option>
                                <option value="2,000+ birds">2,000+ birds (Large Commercial)</option>
                              </select>
                            </div>
                          )}

                          {selectedRole === 'supplier' && (
                            <div className="form-group">
                              <label className="input-label">Main Product Category</label>
                              <select className="form-input">
                                <option value="feeds">Poultry Feeds & Minerals</option>
                                <option value="equipment">Brooders & Incubators</option>
                                <option value="meds">Veterinary Products & Vaccines</option>
                                <option value="drinker">Drinkers, Feeders & Housing</option>
                              </select>
                            </div>
                          )}

                          {selectedRole === 'vet' && (
                            <div className="form-group">
                              <label className="input-label">Professional Practice / License No.</label>
                              <input
                                type="text"
                                placeholder="e.g. VET/2026/0987"
                                className="form-input"
                              />
                            </div>
                          )}

                          {selectedRole === 'buyer' && (
                            <div className="form-group">
                              <label className="input-label">Buyer Type</label>
                              <select className="form-input">
                                <option value="hotel">Hotel / Restaurant</option>
                                <option value="wholesaler">Poultry Meat Wholesaler</option>
                                <option value="egg-distributor">Egg Distributor</option>
                                <option value="individual">Household Consumer</option>
                              </select>
                            </div>
                          )}
                        </div>

                        <div className="form-group">
                          <label className="input-label">Create Password</label>
                          <div className="password-input-wrap">
                            <input
                              type={showPassword ? 'text' : 'password'}
                              required
                              placeholder="Minimum 8 characters"
                              value={signUpData.password}
                              onChange={(e) => setSignUpData({ ...signUpData, password: e.target.value })}
                              className="form-input"
                            />
                            <button
                              type="button"
                              onClick={() => setShowPassword(!showPassword)}
                              className="toggle-password-btn"
                            >
                              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                            </button>
                          </div>
                        </div>

                        <div className="auth-terms-note">
                          By clicking Register, you agree to KukuLink’s Terms of Service and Farm Privacy Policy.
                        </div>

                        <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%' }}>
                          Complete Free Registration as {selectedRole.toUpperCase()}
                          <ArrowRight size={18} />
                        </button>
                      </form>

                      <div className="auth-switch-prompt">
                        Already have an account?{' '}
                        <button
                          type="button"
                          onClick={() => setActiveTab('signin')}
                          className="link-switch-btn"
                        >
                          Sign In here
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div>
                      {/* Sign In Form */}
                      <div className="auth-section-title-wrap">
                        <h3>Welcome Back to KukuLink</h3>
                        <p>Sign in with your phone number or email to manage your farm and listings.</p>
                      </div>

                      <form onSubmit={handleSignInSubmit} className="auth-form-fields">
                        <div className="form-group">
                          <label className="input-label">Phone Number or Email</label>
                          <input
                            type="text"
                            required
                            placeholder="e.g. +254 712 345 678 or farmer@kukulink.com"
                            value={signInData.loginIdentifier}
                            onChange={(e) => setSignInData({ ...signInData, loginIdentifier: e.target.value })}
                            className="form-input"
                          />
                        </div>

                        <div className="form-group">
                          <div className="label-with-link">
                            <label className="input-label">Password</label>
                            <a href="#" className="forgot-pass-link" onClick={(e) => { e.preventDefault(); alert('Password reset link will be sent to your contact.'); }}>
                              Forgot password?
                            </a>
                          </div>
                          <div className="password-input-wrap">
                            <input
                              type={showPassword ? 'text' : 'password'}
                              required
                              placeholder="Enter your password"
                              value={signInData.password}
                              onChange={(e) => setSignInData({ ...signInData, password: e.target.value })}
                              className="form-input"
                            />
                            <button
                              type="button"
                              onClick={() => setShowPassword(!showPassword)}
                              className="toggle-password-btn"
                            >
                              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                            </button>
                          </div>
                        </div>

                        <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%', marginTop: '8px' }}>
                          Sign In to Dashboard
                          <ArrowRight size={18} />
                        </button>
                      </form>

                      <div className="demo-login-divider">
                        <span>OR EXPLORE WITH ONE CLICK</span>
                      </div>

                      <button
                        type="button"
                        onClick={handleDemoLogin}
                        className="btn btn-secondary btn-lg demo-login-btn"
                        style={{ width: '100%' }}
                      >
                        <Sparkles size={18} className="text-primary" />
                        Sign In as Demo Poultry Farmer
                      </button>

                      <div className="auth-switch-prompt">
                        Don’t have an account yet?{' '}
                        <button
                          type="button"
                          onClick={() => setActiveTab('signup')}
                          className="link-switch-btn"
                        >
                          Sign Up for free
                        </button>
                      </div>
                    </div>
                  )}
                </>
              ) : (
                <div className="success-state-box">
                  <div className="success-icon-wrap">
                    <CheckCircle size={56} color="#159447" />
                  </div>
                  <h3>Success!</h3>
                  <p>{successMessage}</p>
                  <div className="success-summary-card">
                    <div><strong>Platform:</strong> KukuLink Global Poultry Farming Ecosystem</div>
                    <div><strong>Status:</strong> Active & Authenticated</div>
                    <div><strong>Module Access:</strong> Farm Management, Batch Mortality, Feeding, Vet Advisory, Marketplace</div>
                  </div>
                  <button
                    onClick={() => {
                      setIsSuccess(false);
                      setActiveTab('signin');
                    }}
                    className="btn btn-primary"
                    style={{ width: '100%' }}
                  >
                    Continue to Farm Dashboard
                  </button>
                </div>
              )}
            </div>

            {/* Bottom Security Note */}
            <div className="auth-security-guarantee">
              <ShieldCheck size={18} className="text-primary" />
              <span>Protected by 256-bit SSL encryption. Built for international agricultural security.</span>
            </div>
          </div>

          {/* Real-World Trust & Community Banner */}
          <div className="card" style={{ maxWidth: '640px', margin: '36px auto 0 auto', overflow: 'hidden', padding: 0, border: '1.5px solid var(--border-light)' }}>
            <div style={{ position: 'relative', height: '220px', width: '100%', overflow: 'hidden' }}>
              <img 
                src="/images/features/farmer-success.jpg" 
                alt="Empowered poultry farmer holding healthy chickens" 
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
              <span className="supplier-spotlight-badge">Farmer Community</span>
            </div>
            <div style={{ padding: '24px' }}>
              <span className="spotlight-sub-tag">Growing Together. Farming Smarter.</span>
              <h3 style={{ fontSize: '1.25rem', color: 'var(--black)', margin: '6px 0 8px 0' }}>
                Join Thousands of Empowered Poultry Producers
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem', lineHeight: 1.55, margin: 0 }}>
                From smallholders to large commercial operators, KukuLink members enjoy precision flock calculators, certified veterinary guidance, and zero middleman broker deductions.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
