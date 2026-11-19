import React from 'react';
import { Target, Compass, AlertCircle, CheckCircle, ArrowRight } from 'lucide-react';

export default function About({ onOpenRegister }) {
  const challenges = [
    {
      problem: 'Unverified Feeds & Equipment',
      impact: 'Substandard formulations cause stunted bird growth, malnutrition, and poor egg laying.',
      solution: 'Vetted feed millers and equipment manufacturers with verified product certificates.'
    },
    {
      problem: 'Irregular Vaccination & High Mortality',
      impact: 'Preventable viral outbreaks like Newcastle or Gumboro wipe out entire flocks unnecessarily.',
      solution: 'Automated vaccination reminders based on exact chick hatch dates and approved veterinary protocols.'
    },
    {
      problem: 'Unreliable Farm Record-Keeping',
      impact: 'Paper logs get lost; farmers cannot track feed expenses against true revenue and profit margins.',
      solution: 'Digital batch tracking, mortality logs, and automated profit-and-loss calculations.'
    },
    {
      problem: 'Middlemen Exploitation at Sale',
      impact: 'Brokers buy healthy birds and eggs at rock-bottom rates and capture the majority of profit.',
      solution: 'Direct marketplace connecting poultry producers directly to commercial buyers and food networks.'
    }
  ];

  return (
    <section id="about" className="section-wrapper bg-white">
      <div className="container">
        <div className="section-header">
          <div className="section-badge">About KukuLink</div>
          <h2 className="section-title">Empowering the Modern Poultry Agriculture Sector</h2>
          <p className="section-subtitle">
            Poultry farming is the economic backbone for millions of households and commercial agribusinesses worldwide. KukuLink was conceived to eliminate the daily uncertainties that hold poultry keepers back.
          </p>
        </div>

        {/* Vision & Mission Cards */}
        <div className="vision-mission-grid">
          <div className="card vm-card vision-card">
            <div className="vm-icon-wrap bg-green-subtle">
              <Compass size={28} className="text-primary" />
            </div>
            <h3>Our Vision</h3>
            <p>
              To become the most trusted digital ecosystem supporting sustainable poultry farming, agricultural innovation, and commercial success across regional and global farming communities.
            </p>
            <div className="vm-tag">Sustainable • Scalable • Profitable</div>
          </div>

          <div className="card vm-card mission-card">
            <div className="vm-icon-wrap bg-green-subtle">
              <Target size={28} className="text-primary" />
            </div>
            <h3>Our Mission</h3>
            <p>
              To empower poultry farmers through accessible knowledge, intuitive digital flock management tools, verified agricultural inputs, and direct access to reliable markets.
            </p>
            <div className="vm-tag">Empowerment • Traceability • Community</div>
          </div>
        </div>

        {/* The Problem & Solution Breakdown */}
        <div className="about-challenges-section">
          <div className="challenges-intro">
            <span className="sub-tag">The Practical Reality</span>
            <h3 className="challenges-title">Turning Common Poultry Setbacks into Measurable Farm Growth</h3>
            <p>
              Whether you are running an 80-bird free-range flock or managing 10,000 commercial broilers, KukuLink tackles your core operational friction with digital precision.
            </p>
          </div>

          <div className="challenges-grid">
            {challenges.map((item, idx) => (
              <div key={idx} className="challenge-item-card">
                <div className="challenge-problem-box">
                  <div className="challenge-header">
                    <AlertCircle size={18} className="text-danger" />
                    <h4>{item.problem}</h4>
                  </div>
                  <p>{item.impact}</p>
                </div>

                <div className="challenge-solution-box">
                  <div className="solution-header">
                    <CheckCircle size={18} className="text-success" />
                    <strong>KukuLink Digital Fix</strong>
                  </div>
                  <p>{item.solution}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Summary Banner */}
        <div className="about-footer-cta">
          <div className="about-footer-content">
            <h4>Ready to bring order and profitability to your poultry venture?</h4>
            <p>Join thousands of farmers, suppliers, and agricultural professionals worldwide today.</p>
          </div>
          <button
            onClick={() => onOpenRegister('farmer')}
            className="btn btn-primary"
          >
            Create Your Free Account
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}
