import React from 'react';
import CockLogo from './CockLogo';
import { Mail, Phone, MapPin, ShieldCheck, ArrowUp } from 'lucide-react';

export default function Footer({ onNavigate }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer-wrapper forest-green-footer">
      <div className="container">
        {/* Main Footer Grid */}
        <div className="footer-grid-pro">
          {/* Brand & Mission Column */}
          <div className="footer-brand-pro">
            <button
              onClick={() => { onNavigate('home'); scrollToTop(); }}
              className="brand-logo-ref footer-cock-logo"
            >
              <CockLogo size={36} />
              <span className="brand-text-ref">kuku<span>link</span></span>
            </button>

            <p className="footer-tagline-pro">
              Growing Together. Farming Smarter.
            </p>

            <p className="footer-mission-pro">
              KukuLink is a digital agricultural platform engineered to advance poultry farming productivity, flock biosecurity, and direct trade. We empower smallholders and commercial producers with accessible farm records, vet-calibrated feeding and vaccination protocols, and direct connections to certified feed millers and bulk buyers.
            </p>

            <div className="footer-badge-pro">
              <ShieldCheck size={16} className="text-primary" />
              <span>Certified Agri-Tech & Veterinary Compliance</span>
            </div>
          </div>

          {/* Quick Platform Pages */}
          <div className="footer-nav-col">
            <h4 className="footer-heading-pro">Platform Navigation</h4>
            <ul className="footer-pro-links">
              <li><button onClick={() => { onNavigate('home'); scrollToTop(); }}>Home Introduction</button></li>
              <li><button onClick={() => { onNavigate('about'); scrollToTop(); }}>About KukuLink</button></li>
              <li><button onClick={() => { onNavigate('breeds'); scrollToTop(); }}>Poultry Breeds Directory</button></li>
              <li><button onClick={() => { onNavigate('services'); scrollToTop(); }}>Services & Farm Management</button></li>
              <li><button onClick={() => { onNavigate('market'); scrollToTop(); }}>Agri-Marketplace</button></li>
              <li><button onClick={() => { onNavigate('contact'); scrollToTop(); }}>Extension Support Desk</button></li>
              <li><button onClick={() => { onNavigate('register', 'signup'); scrollToTop(); }}>Create Free Account</button></li>
            </ul>
          </div>

          {/* Professional Contact & Agricultural Desk */}
          <div className="footer-contact-col">
            <h4 className="footer-heading-pro">Agricultural Desk</h4>
            <div className="footer-pro-item">
              <Mail size={16} className="text-primary" />
              <span>support@kukulink.com</span>
            </div>
            <div className="footer-pro-item">
              <Phone size={16} className="text-primary" />
              <span>+254 (0) 700 000 000 / Inquiries Hotline</span>
            </div>
            <div className="footer-pro-item">
              <MapPin size={16} className="text-primary" />
              <span>Regional Agribusiness Hubs & Extension Desks</span>
            </div>
            <div className="footer-hours-note">
              <span>Operational: Monday – Saturday (8:00 AM – 6:00 PM)</span>
            </div>
          </div>
        </div>

        {/* Professional Veterinary Advisory Note */}
        <div className="footer-advisory-pro">
          <strong>Veterinary & Biosecurity Commitment:</strong>
          <p>
            All flock health guidelines, vaccination intervals (Marek’s, Gumboro, Newcastle, Fowl Pox), and feed conversion metrics published on KukuLink adhere to professional veterinary health and regulatory standards. For acute flock symptoms or mortality outbreaks, consult a licensed animal health officer immediately.
          </p>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom-pro">
          <p className="copyright-pro">
            © 2026 KukuLink Agribusiness Technologies. All rights reserved.
          </p>
          <div className="footer-bottom-right">
            <span>Privacy Policy</span>
            <span>•</span>
            <span>Terms of Service</span>
            <span>•</span>
            <span>Biosecurity Standards</span>
            <button onClick={scrollToTop} className="back-to-top-pro" title="Back to top">
              <ArrowUp size={16} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
