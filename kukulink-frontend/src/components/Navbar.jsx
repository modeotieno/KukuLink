import React, { useState, useEffect } from 'react';
import { Menu, X, LogIn, LogOut, UserCheck } from 'lucide-react';
import CockLogo from './CockLogo';

export default function Navbar({ activePage, onNavigate, currentUser, onLogout }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'connect', label: 'Connect' },
    { id: 'market', label: 'Market' },
    { id: 'breeds', label: 'Breeds' },
    { id: 'services', label: 'Services' },
    { id: 'about', label: 'About Us' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleLinkClick = (pageId) => {
    setMobileMenuOpen(false);
    onNavigate(pageId);
  };

  return (
    <header className={`navbar-header-ref forest-green-header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container navbar-container-ref">
        {/* Brand Logo with Cock Emblem */}
        <button
          onClick={() => handleLinkClick('home')}
          className="brand-logo-ref"
          title="KukuLink Home"
        >
          <div className="cock-logo-wrapper">
            <CockLogo size={36} />
          </div>
          <span className="brand-text-ref">kuku<span>link</span></span>
        </button>

        {/* Desktop Navigation Links */}
        <nav className="desktop-nav-ref">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleLinkClick(link.id)}
              className={`nav-link-ref ${activePage === link.id ? 'active' : ''}`}
            >
              {link.label}
              {activePage === link.id && <span className="nav-active-bar"></span>}
            </button>
          ))}
        </nav>

        {/* Action Pills */}
        <div className="nav-actions-ref" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          {currentUser ? (
            <>
              <button
                onClick={() => onNavigate('register', 'signin')}
                className={`action-pill-btn pill-white ${activePage === 'register' ? 'active' : ''}`}
                title="Open Member Account"
              >
                <UserCheck size={15} />
                <span>{currentUser.fullName?.split(' ')[0] || 'Account'}</span>
              </button>
              <button
                onClick={onLogout}
                className="action-pill-btn"
                style={{ background: 'rgba(255,255,255,0.14)', color: '#ffffff', border: '1px solid rgba(255,255,255,0.28)' }}
                title="Sign Out"
              >
                <LogOut size={15} />
              </button>
            </>
          ) : (
            <button
              onClick={() => onNavigate('register', 'signin')}
              className={`action-pill-btn pill-white ${activePage === 'register' ? 'active' : ''}`}
            >
              <LogIn size={15} />
              <span>Sign In</span>
            </button>
          )}
        </div>

        {/* Mobile Toggle */}
        <button
          className="mobile-toggle-ref"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="mobile-menu-drawer-ref animate-slide-down">
          <div className="mobile-menu-links-ref">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleLinkClick(link.id)}
                className={`mobile-nav-link-ref ${activePage === link.id ? 'active' : ''}`}
              >
                <span>{link.label}</span>
                {activePage === link.id && <span className="active-pill-badge">Active</span>}
              </button>
            ))}
          </div>

          <div className="mobile-menu-actions-ref">
            {currentUser ? (
              <div style={{ display: 'flex', gap: '8px' }}>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onNavigate('register', 'signin');
                  }}
                  className="btn btn-primary"
                  style={{ flex: 1 }}
                >
                  <UserCheck size={16} /> {currentUser.fullName?.split(' ')[0] || 'My Account'}
                </button>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onLogout();
                  }}
                  className="btn btn-secondary"
                >
                  <LogOut size={16} />
                </button>
              </div>
            ) : (
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onNavigate('register', 'signin');
                }}
                className="btn btn-secondary"
                style={{ width: '100%' }}
              >
                <LogIn size={16} /> Sign In
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
