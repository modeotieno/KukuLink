import React, { useState } from 'react';
import { Phone, Mail, MapPin, Send, CheckCircle, Clock, ShieldAlert } from 'lucide-react';
import { KENYA_COUNTIES } from '../data/poultryData';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    region: 'Kisumu Central, Kisumu',
    role: 'Farmer',
    message: ''
  });
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSent(true);
  };

  return (
    <div className="page-transition dedicated-page">
      {/* Page Header */}
      <div className="page-header-banner">
        <div className="container">
          <span className="page-tag-badge">Get in Touch</span>
          <h1 className="page-main-title">Contact KukuLink Support</h1>
          <p className="page-lead-text">
            Have questions about farm management, feed verification, or marketplace orders? Our agricultural support team is here to assist you globally.
          </p>
        </div>
      </div>

      <section className="section-wrapper bg-white">
        <div className="container">
          <div className="contact-layout-grid">
            {/* Contact Details & Info */}
            <div className="contact-info-col">
              <div className="contact-badge-pill">
                <Clock size={16} className="text-primary" />
                <span>Support Available: Mon - Sat 8:00 AM - 6:00 PM</span>
              </div>

              <h2 className="contact-heading">We're here to help your farm succeed.</h2>
              <p className="contact-body-desc">
                Whether you need technical assistance with your poultry batch records or want to register as a verified supplier, reach out directly.
              </p>

              <div className="contact-cards-stack">
                <div className="contact-point-card">
                  <div className="point-icon-box bg-green-subtle">
                    <Phone size={22} className="text-primary" />
                  </div>
                  <div>
                    <strong>Direct Hotline & Messaging</strong>
                    <p>+254 (0) 700 000 000 / International: +1 (800) 555-KUKU</p>
                    <span className="point-sub">Support for farmers, suppliers, and cooperatives</span>
                  </div>
                </div>

                <div className="contact-point-card">
                  <div className="point-icon-box bg-green-subtle">
                    <Mail size={22} className="text-primary" />
                  </div>
                  <div>
                    <strong>Email Support</strong>
                    <p>support@kukulink.com</p>
                    <span className="point-sub">General enquiries & supplier verification</span>
                  </div>
                </div>

                <div className="contact-point-card">
                  <div className="point-icon-box bg-green-subtle">
                    <MapPin size={22} className="text-primary" />
                  </div>
                  <div>
                    <strong>Agricultural Extension Desks (Kisumu County Pilot)</strong>
                    <p>Field hubs in Kisumu Central (CBD & Kondele), Kisumu West (Otonglo), Kisumu East (Kibos), Nyando (Ahero), Muhoroni, Nyakach & Seme</p>
                    <span className="point-sub">Dedicated support for poultry farmers and agrovets across Kisumu County</span>
                  </div>
                </div>
              </div>

              <div className="vet-alert-note-box">
                <ShieldAlert size={20} className="text-amber" />
                <div>
                  <strong>Urgent Poultry Disease Consultation?</strong>
                  <p>For acute disease symptoms or emergency flock mortality advisory, mention "Urgent Vet Consult" in your message for expedited routing.</p>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="contact-form-col card">
              {!isSent ? (
                <div>
                  <h3 className="form-box-title">Send a Message</h3>
                  <p className="form-box-sub">Fill out the details below and an agricultural officer will respond promptly.</p>

                  <form onSubmit={handleSubmit} className="contact-form">
                    <div className="form-group">
                      <label className="input-label">Full Name</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Alex Morgan or Sarah Wambui"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="form-input"
                      />
                    </div>

                    <div className="form-row-2">
                      <div className="form-group">
                        <label className="input-label">Phone / WhatsApp Number</label>
                        <input
                          type="tel"
                          required
                          placeholder="e.g. +254 712 345 678"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="form-input"
                        />
                      </div>

                      <div className="form-group">
                        <label className="input-label">Sub-County (Kisumu Pilot)</label>
                        <select
                          value={formData.region}
                          onChange={(e) => setFormData({ ...formData, region: e.target.value })}
                          className="form-input"
                        >
                          {KENYA_COUNTIES.map((c) => (
                            <option key={c} value={`${c}, Kisumu`}>{c} Sub-County</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="form-group">
                      <label className="input-label">I am contacting as:</label>
                      <select
                        value={formData.role}
                        onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                        className="form-input"
                      >
                        <option value="Farmer">Poultry Farmer</option>
                        <option value="Supplier">Feed / Equipment Supplier</option>
                        <option value="Veterinarian">Veterinary Professional</option>
                        <option value="Hatchery">Hatchery Operator</option>
                        <option value="Buyer">Poultry / Egg Buyer</option>
                        <option value="Other">Other Agricultural Partner</option>
                      </select>
                    </div>

                    <div className="form-group">
                      <label className="input-label">Message / Enquiry</label>
                      <textarea
                        rows={4}
                        required
                        placeholder="Tell us about your flock, product inquiry, or partnership question..."
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="form-input"
                        style={{ resize: 'vertical' }}
                      />
                    </div>

                    <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%' }}>
                      <Send size={18} /> Send Message to KukuLink
                    </button>
                  </form>
                </div>
              ) : (
                <div className="success-state-box">
                  <div className="success-icon-wrap">
                    <CheckCircle size={48} color="#159447" />
                  </div>
                  <h3>Message Received, {formData.name}!</h3>
                  <p>
                    Thank you! Your inquiry from <strong>{formData.region}</strong> has been routed to our extension support team.
                  </p>
                  <p className="sub-note">
                    We will get back to you at <strong>{formData.phone}</strong> promptly.
                  </p>
                  <button
                    onClick={() => {
                      setIsSent(false);
                      setFormData({ name: '', phone: '', email: '', region: 'East Africa Region', role: 'Farmer', message: '' });
                    }}
                    className="btn btn-secondary btn-sm"
                    style={{ marginTop: '20px' }}
                  >
                    Send Another Message
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Dedicated Veterinary Clinical Desk Banner */}
          <div className="contact-vet-banner">
            <div className="vet-banner-media">
              <img 
                src="/images/features/vet-consultation.jpg" 
                alt="Licensed veterinary officer examining poultry health" 
                className="vet-banner-img"
              />
              <span className="supplier-spotlight-badge">Veterinary Health Desk</span>
            </div>
            <div className="vet-banner-content">
              <span className="spotlight-sub-tag">Licensed Animal Health Advisory</span>
              <h3>Need On-Farm Veterinary Assistance or Protocol Review?</h3>
              <p>
                Our registered veterinary surgeons and livestock extension officers provide actionable advice for flock disease outbreaks, vaccination programs (Newcastle, Gumboro, Fowl Pox), and feed formulation compliance.
              </p>
              <div className="spotlight-badges-row" style={{ margin: '8px 0 16px 0' }}>
                <span className="quality-pill">✓ Vetted Veterinary Surgeons</span>
                <span className="quality-pill">✓ Emergency Health Routing</span>
                <span className="quality-pill">✓ Bio-Security Audits</span>
              </div>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', margin: 0 }}>
                Direct Emergency Vet Line: <strong>+254 (0) 700 000 000</strong> (Ext. 2) or email <strong>veterinary@kukulink.com</strong>
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
