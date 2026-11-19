import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, UserCheck, LogIn } from 'lucide-react';
import CockLogo from './CockLogo';

export default function Navbar({ activePage, onNavigate }) {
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
    { id: 'about', label: 'About Us' },
    { id: 'breeds', label: 'Breeds' },
    { id: 'services', label: 'Services' },
    { id: 'market', label: 'Market' },
    { id: 'contact', label: 'Contact' },
    { id: 'register', label: 'Register' },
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
        <div className="nav-actions-ref">
          <button
            onClick={() => onNavigate('register', 'signin')}
            className="action-pill-btn pill-white"
          >
            <LogIn size={15} />
            <span>Sign In</span>
          </button>

          <button
            onClick={() => onNavigate('register', 'signup', 'farmer')}
            className="action-pill-btn pill-solid"
          >
            <span>Get Started</span>
            <ArrowUpRight size={15} />
          </button>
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
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onNavigate('register', 'signup', 'farmer');
              }}
              className="btn btn-primary"
              style={{ width: '100%' }}
            >
              <UserCheck size={16} /> Create Free Account
              <ArrowUpRight size={16} />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
