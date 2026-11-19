import React, { useState } from 'react';
import { HOW_IT_WORKS_STEPS } from '../data/poultryData';
import { UserCheck, Truck, ShoppingCart, ArrowRight, CheckCircle2 } from 'lucide-react';

export default function HowItWorks({ onOpenRegister }) {
  const [activeRole, setActiveRole] = useState('farmers');

  const roleConfigs = [
    { id: 'farmers', label: 'For Poultry Farmers', icon: UserCheck, ctaRole: 'farmer' },
    { id: 'suppliers', label: 'For Suppliers & Vets', icon: Truck, ctaRole: 'supplier' },
    { id: 'buyers', label: 'For Poultry & Egg Buyers', icon: ShoppingCart, ctaRole: 'buyer' },
  ];

  const currentSteps = HOW_IT_WORKS_STEPS[activeRole] || HOW_IT_WORKS_STEPS.farmers;

  return (
    <section id="how-it-works" className="section-wrapper bg-white">
      <div className="container">
        <div className="section-header">
          <div className="section-badge">Simple Process</div>
          <h2 className="section-title">How KukuLink Works for You</h2>
          <p className="section-subtitle">
            A frictionless platform built for high usability on any smartphone, tablet, or desktop computer. Choose your role below to see how easy it is to get started.
          </p>
        </div>

        {/* Role Toggle Buttons */}
        <div className="how-it-works-toggles">
          {roleConfigs.map((role) => {
            const Icon = role.icon;
            return (
              <button
                key={role.id}
                onClick={() => setActiveRole(role.id)}
                className={`role-toggle-btn ${activeRole === role.id ? 'active' : ''}`}
              >
                <Icon size={18} />
                <span>{role.label}</span>
              </button>
            );
          })}
        </div>

        {/* Step-by-Step Cards */}
        <div className="steps-grid">
          {currentSteps.map((step, index) => (
            <div key={index} className="step-card card">
              <div className="step-card-top">
                <span className="step-number">{step.step}</span>
                <span className="step-badge">Step {index + 1}</span>
              </div>
              <h3 className="step-title">{step.title}</h3>
              <p className="step-desc">{step.description}</p>
              <div className="step-footer-indicator">
                <CheckCircle2 size={16} className="text-primary" />
                <span>Instant automated execution</span>
              </div>
            </div>
          ))}
        </div>

        {/* How It Works CTA Bar */}
        <div className="how-it-works-cta-box">
          <div className="how-cta-text">
            <h3>Get started in under 3 minutes with zero upfront fees</h3>
            <p>Experience smart poultry farming with instant access to records, feeds, and verified markets.</p>
          </div>
          <button
            onClick={() => {
              const currentCfg = roleConfigs.find(r => r.id === activeRole);
              onOpenRegister(currentCfg ? currentCfg.ctaRole : 'farmer');
            }}
            className="btn btn-primary btn-lg"
          >
            Create Your Account Now
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
