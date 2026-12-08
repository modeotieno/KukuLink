import React from 'react';
import Hero from '../components/Hero';
import Categories from '../components/Categories';
import MarketplacePreview from '../components/MarketplacePreview';
import HowItWorks from '../components/HowItWorks';
import RegistrationCTA from '../components/RegistrationCTA';
import { ShoppingBag, Sprout, Store, Stethoscope, ArrowRight } from 'lucide-react';

export default function HomePage({ onNavigate, onSelectProduct }) {
  const connectionHubs = [
    {
      role: 'Customers & Bulk Buyers',
      icon: ShoppingBag,
      badge: 'Buy Fresh & Direct',
      description: 'Find verified Kisumu farmers & sellers for Grade A eggs (KES 490/crate), mature Kienyeji birds, or post what you need to buy.',
      primaryLabel: 'Find Sellers & Farmers',
      onPrimary: () => onNavigate('connect'),
      secondaryLabel: 'Browse Eggs & Birds',
      onSecondary: () => onNavigate('market'),
    },
    {
      role: 'Farmers & Producers',
      icon: Sprout,
      badge: 'Grow & Sell Harvest',
      description: 'Find certified hatcheries for Day-Old Chicks, agrovet feed suppliers, vet doctors, and respond directly to ready customer orders.',
      primaryLabel: 'Find Hatcheries & Buyers',
      onPrimary: () => onNavigate('connect'),
      secondaryLabel: 'Manage Farm & Breeds',
      onSecondary: () => onNavigate('services'),
    },
    {
      role: 'Product Sellers & Agrovets',
      icon: Store,
      badge: 'Reach Kisumu Farms',
      description: 'List poultry feeds, incubators, drinkers, and chicks so farmers across all 7 Kisumu sub-counties can discover and order directly.',
      primaryLabel: 'Sell in Marketplace',
      onPrimary: () => onNavigate('market'),
      secondaryLabel: 'Join Directory',
      onSecondary: () => onNavigate('register', 'signup', 'supplier'),
    },
    {
      role: 'Veterinary Doctors',
      icon: Stethoscope,
      badge: 'Protect Flock Health',
      description: 'Connect with farms needing Newcastle/Gumboro vaccination, post-mortem audits, and certified veterinary medicines.',
      primaryLabel: 'Connect with Farmers',
      onPrimary: () => onNavigate('connect'),
      secondaryLabel: 'View Vet Protocols',
      onSecondary: () => onNavigate('services'),
    },
  ];

  return (
    <div className="page-transition home-page-ref">
      {/* Cinematic Hero Introduction */}
      <Hero onNavigate={onNavigate} />

      {/* Direct Connection Ecosystem Gateway */}
      <section className="section-wrapper bg-white">
        <div className="container">
          <div className="section-header">
            <div className="section-badge">One Connected Poultry Ecosystem</div>
            <h2 className="section-title">Everyone Connected in One Place</h2>
            <p className="section-subtitle">
              Whether you are a customer looking for fresh poultry, a farmer sourcing chicks and feeds, or a seller/vet serving farms — connect directly with zero middlemen.
            </p>
          </div>

          <div className="ecosystem-hub-grid">
            {connectionHubs.map((hub) => {
              const Icon = hub.icon;
              return (
                <div key={hub.role} className="card ecosystem-hub-card">
                  <div className="ecosystem-hub-top">
                    <div className="ecosystem-icon-box">
                      <Icon size={22} />
                    </div>
                    <span className="ecosystem-hub-badge">{hub.badge}</span>
                  </div>
                  <h3>{hub.role}</h3>
                  <p>{hub.description}</p>
                  <div className="ecosystem-hub-actions">
                    <button onClick={hub.onPrimary} className="btn btn-primary btn-sm" style={{ width: '100%' }}>
                      {hub.primaryLabel} <ArrowRight size={14} />
                    </button>
                    <button onClick={hub.onSecondary} className="btn btn-secondary btn-sm" style={{ width: '100%' }}>
                      {hub.secondaryLabel}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Poultry Marketplace Preview */}
      <MarketplacePreview
        onSelectProduct={onSelectProduct}
        onOpenRegister={(role) => onNavigate('register', 'signup', role)}
      />

      {/* Poultry Breeds & Categories Overview */}
      <Categories onSelectCategory={() => onNavigate('breeds')} />

      {/* How It Works */}
      <HowItWorks onOpenRegister={(role) => onNavigate('register', 'signup', role)} />

      {/* Multi-Role Registration CTA */}
      <RegistrationCTA onOpenRegister={(role) => onNavigate('register', 'signup', role)} />
    </div>
  );
}
