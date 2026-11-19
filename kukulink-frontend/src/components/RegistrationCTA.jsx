import React, { useState } from 'react';
import { USER_ROLES } from '../data/poultryData';
import { Check, ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';

export default function RegistrationCTA({ onOpenRegister }) {
  const [selectedRole, setSelectedRole] = useState(USER_ROLES[0].role);

  return (
    <section className="section-wrapper registration-cta-section bg-white">
      <div className="container">
        <div className="cta-banner-wrapper">
          <div className="cta-header-center">
            <span className="cta-badge">
              <Sparkles size={16} />
              Join the KukuLink Movement
            </span>
            <h2 className="cta-title">Pick Your Role & Transform Your Poultry Business Today</h2>
            <p className="cta-subtitle">
              Whether raising 50 birds in your backyard or manufacturing 10 tons of feed daily, KukuLink is built to scale your operations worldwide.
            </p>
          </div>

          {/* Role Cards Grid */}
          <div className="cta-roles-grid">
            {USER_ROLES.map((role) => (
              <div
                key={role.role}
                className={`cta-role-card ${selectedRole === role.role ? 'selected-role-card' : ''}`}
                onClick={() => setSelectedRole(role.role)}
              >
                <div className="role-top-row">
                  <span className="role-pill-badge">{role.badge}</span>
                  {selectedRole === role.role && (
                    <span className="role-selected-indicator">Selected</span>
                  )}
                </div>

                <h3 className="role-name">{role.role}</h3>
                <p className="role-description">{role.desc}</p>

                <div className="role-perks-list">
                  {role.perks.map((perk, pIdx) => (
                    <div key={pIdx} className="role-perk-item">
                      <Check size={14} className="perk-check-icon" />
                      <span>{perk}</span>
                    </div>
                  ))}
                </div>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    const roleKey = role.role.toLowerCase().includes('vet') 
                      ? 'vet' 
                      : role.role.toLowerCase().includes('hatchery')
                      ? 'hatchery'
                      : role.role.toLowerCase();
                    onOpenRegister(roleKey);
                  }}
                  className={`btn btn-sm ${selectedRole === role.role ? 'btn-primary' : 'btn-secondary'}`}
                  style={{ width: '100%', marginTop: '16px' }}
                >
                  Join as {role.role}
                  <ArrowRight size={14} />
                </button>
              </div>
            ))}
          </div>

          {/* Trust Banner Bar */}
          <div className="cta-trust-bar">
            <div className="trust-item">
              <ShieldCheck size={20} className="text-primary" />
              <span>Free to Register & Manage Flocks</span>
            </div>
            <div className="trust-item">
              <ShieldCheck size={20} className="text-primary" />
              <span>Verified Global Agricultural Network</span>
            </div>
            <div className="trust-item">
              <ShieldCheck size={20} className="text-primary" />
              <span>Dedicated Support for Smallholders & Commercial Flocks</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
