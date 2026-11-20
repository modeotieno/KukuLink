import React from 'react';
import CockLogo from './CockLogo';
import { Mail, Phone, MapPin, ArrowUp } from 'lucide-react';

export default function Footer({ onNavigate }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer-wrapper forest-green-footer">
      <div className="container">
        {/* Main Footer Grid */}
        <div className="footer-grid-pro">
          {/* Brand Column */}
          <div className="footer-brand-pro">
            <button
              onClick={() => { onNavigate('home'); scrollToTop(); }}
              className="brand-logo-ref footer-cock-logo"
            >
              <CockLogo size={26} />
              <span className="brand-text-ref">kuku<span>link</span></span>
            </button>

            <p className="footer-tagline-pro">
              Growing Together. Farming Smarter.
            </p>

            <p className="footer-mission-pro">
              Empowering poultry farmers with record tracking, biosecurity protocols, and direct trade.
            </p>
          </div>

          {/* Quick Platform Pages */}
          <div className="footer-nav-col">
            <h4 className="footer-heading-pro">Quick Links</h4>
            <ul className="footer-pro-links">
              <li><button onClick={() => { onNavigate('home'); scrollToTop(); }}>Home</button></li>
              <li><button onClick={() => { onNavigate('breeds'); scrollToTop(); }}>Breeds</button></li>
              <li><button onClick={() => { onNavigate('services'); scrollToTop(); }}>Services</button></li>
              <li><button onClick={() => { onNavigate('market'); scrollToTop(); }}>Marketplace</button></li>
              <li><button onClick={() => { onNavigate('about'); scrollToTop(); }}>About</button></li>
              <li><button onClick={() => { onNavigate('contact'); scrollToTop(); }}>Contact</button></li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="footer-contact-col">
            <h4 className="footer-heading-pro">Contact</h4>
            <div className="footer-pro-item">
              <Mail size={15} className="text-primary" />
              <span>support@kukulink.com</span>
            </div>
            <div className="footer-pro-item">
              <Phone size={15} className="text-primary" />
              <span>+254 700 000 000</span>
            </div>
            <div className="footer-pro-item">
              <MapPin size={15} className="text-primary" />
              <span>Nairobi, Kenya</span>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom-pro">
          <p className="copyright-pro">
            © 2026 KukuLink Agribusiness. All rights reserved.
          </p>
          <div className="footer-bottom-right">
            <span>Privacy Policy</span>
            <span>•</span>
            <span>Terms of Service</span>
            <button onClick={scrollToTop} className="back-to-top-pro" title="Back to top">
              <ArrowUp size={15} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
