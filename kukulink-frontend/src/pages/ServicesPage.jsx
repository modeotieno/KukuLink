import React from 'react';
import Services from '../components/Services';
import { 
  CheckCircle2, 
  ArrowRight, 
  Calendar, 
  Activity, 
  Calculator,
  Stethoscope,
  Clock,
  ShieldCheck,
  Sparkles
} from 'lucide-react';

export default function ServicesPage({ onNavigate }) {
  const vaccinationProtocols = [
    {
      step: 'Protocol 01',
      stage: 'Day 1 - 21 Vaccination Cycles',
      title: 'Durvet Vitamins & Electrolytes for Poultry',
      timing: 'Pre- & Post-Vaccination Shield',
      image: '/images/vaccination/durvet-vitamins-electrolytes.jpg',
      purpose: 'Critical water-soluble nutritional booster given 24-48 hours before and after viral vaccines (Newcastle HB1/LaSota, Gumboro) to stimulate immune antibody uptake and prevent vaccine stress mortality.',
      dosage: '1 teaspoon per 1 gallon drinking water',
      withdrawal: '0 Days (Safe & non-residual)',
      keyTarget: 'Newcastle & Gumboro Vaccine Shock'
    },
    {
      step: 'Protocol 02',
      stage: 'Day 18 - 28 Critical Window',
      title: 'VB-Intracox 2.5 (Toltrazuril 25g/L)',
      timing: 'Coccidiosis Control & Gut Protection',
      image: '/images/vaccination/intracox-coccidiostat.jpg',
      purpose: 'Targeted veterinary coccidiostat active against all intracellular developmental stages of Eimeria in chickens and turkeys. Halts bloody droppings, protects intestinal microvilli, and prevents acute brooding mortality.',
      dosage: '1ml per 3.5kg body weight on 3 consecutive days',
      withdrawal: 'Meat: 18 days',
      keyTarget: 'Eimeria tenella & E. necatrix'
    },
    {
      step: 'Protocol 03',
      stage: 'Acute Respiratory Signs',
      title: 'Enrocin™ 10% Oral Solution (Zoetis)',
      timing: 'CRD & Respiratory Bacterial Defense',
      image: '/images/vaccination/enrocin-enrofloxacin.jpg',
      purpose: 'Veterinary fluoroquinolone oral antimicrobial formulated for deep bacterial and mycoplasma control. Clears rattling breathing, swollen heads, and secondary infections following viral vaccine reactions.',
      dosage: '10mg / kg body weight in water for 3 to 5 days',
      withdrawal: 'Meat: 12 days | Not for layers in lay',
      keyTarget: 'Mycoplasma (CRD) & E. coli (Colibacillosis)'
    },
    {
      step: 'Protocol 04',
      stage: 'Weeks 6, 10 & Point of Lay',
      title: 'Wormicid Poultry 7.5% (Levamisole HCl)',
      timing: 'Internal Parasite Deworming',
      image: '/images/vaccination/wormicid-dewormer.jpg',
      purpose: 'High-efficacy broad-spectrum oral anthelmintic solution. Flushes gastrointestinal nematodes, large roundworms (Ascaridia galli), and cecal worms to maximize feed conversion and prevent egg laying slumps.',
      dosage: '100ml treats up to 250 adult birds',
      withdrawal: 'Meat: 7 days | Eggs: 3 days',
      keyTarget: 'Ascaridia, Heterakis & Capillaria'
    },
    {
      step: 'Protocol 05',
      stage: 'Biosecurity & Shed Downtime',
      title: 'Ultraxide™ Broad-Spectrum Virucide (Zagro)',
      timing: 'Terminal Biosecurity & Avian Flu Defense',
      image: '/images/vaccination/ultraxide-disinfectant.jpg',
      purpose: 'Hospital-grade dual active disinfectant (Glutaraldehyde 15% + QAC 10%). Independently certified to destroy Avian Influenza (Bird Flu), Newcastle Disease, Gumboro (IBD), and Salmonella on brooder surfaces and vehicle baths.',
      dosage: 'Dilute 1:200 for premises spray; 1:100 for wheel dips',
      withdrawal: 'Surface application (Non-residual)',
      keyTarget: 'Avian Influenza, Gumboro & Newcastle'
    }
  ];

  const highlights = [
    {
      title: 'Real-Time Batch Health & Mortality Tracking',
      icon: Activity,
      desc: 'Keep daily logs of bird counts, cull rates, and mortality causes. Automatically generate survival curve charts for every batch.'
    },
    {
      title: 'Automated Vaccination Schedules',
      icon: Calendar,
      desc: 'Never miss Day 1 Marek’s, Day 10 Gumboro, Day 14 Newcastle (LaSota), or Day 21 Gumboro Booster. Automated notifications deliver peace of mind.'
    },
    {
      title: 'Feed Requirement & Expense Calculators',
      icon: Calculator,
      desc: 'Calculate exact grams per bird per day based on age in days. Forecast feed bag requirements and track feeding costs accurately.'
    },
    {
      title: 'Direct Access to Vetted Poultry Veterinarians',
      icon: Stethoscope,
      desc: 'Consult clinical symptoms or request farm health guidance from registered animal health practitioners in your region.'
    }
  ];

  return (
    <div className="page-transition dedicated-page">
      {/* Page Header */}
      <div className="page-header-banner">
        <div className="container">
          <span className="page-tag-badge">Integrated Agriculture Tech</span>
          <h1 className="page-main-title">KukuLink Core Modules & Services</h1>
          <p className="page-lead-text">
            A cohesive suite of digital farm management tools engineered to streamline flock tracking, feed efficiency, disease prevention, and marketplace revenue.
          </p>
        </div>
      </div>

      {/* Main Services Component */}
      <Services onOpenRegister={() => onNavigate('register', 'signup', 'farmer')} />

      {/* Real-World Module Showcases with In-Field Photography */}
      <section className="section-wrapper bg-white" style={{ paddingTop: '0' }}>
        <div className="container">
          <div className="section-header">
            <div className="section-badge">In-Field Demonstration</div>
            <h2 className="section-title">Technology Grounded in Real Poultry Workflows</h2>
            <p className="section-subtitle">
              Engineered with veterinary professionals and commercial producers for reliable day-to-day flock decisions.
            </p>
          </div>

          <div className="services-showcase-split-grid">
            <div className="card service-visual-card">
              <div className="service-visual-media">
                <img 
                  src="/images/features/layer-egg-harvest.jpg" 
                  alt="Poultry specialist harvesting brown eggs in layer cages" 
                  className="service-visual-img"
                />
                <span className="service-visual-badge">Egg Yield & Batch Analytics</span>
              </div>
              <div className="service-visual-content">
                <span className="service-pill-label">Layer Operations</span>
                <h3>Automated Laying Logs & Hen-Day Production</h3>
                <p>
                  Replace messy paper logs. Record daily egg counts per batch or cage tier, track cracked egg rates, monitor Hen-Day Production (HDP) curves, and automatically calculate feed-to-egg profitability ratios.
                </p>
                <div className="feature-bullets-mini">
                  <div className="bullet-row"><CheckCircle2 size={16} className="text-primary" /> Daily crates & tray inventory management</div>
                  <div className="bullet-row"><CheckCircle2 size={16} className="text-primary" /> Laying persistence curve tracking</div>
                  <div className="bullet-row"><CheckCircle2 size={16} className="text-primary" /> Automated feed cost per egg calculation</div>
                </div>
              </div>
            </div>

            <div className="card service-visual-card">
              <div className="service-visual-media">
                <img 
                  src="/images/features/vet-consultation.jpg" 
                  alt="Veterinarian examining poultry hen with stethoscope" 
                  className="service-visual-img"
                />
                <span className="service-visual-badge">Veterinary Health Desk</span>
              </div>
              <div className="service-visual-content">
                <span className="service-pill-label">Flock Health Advisory</span>
                <h3>Certified Veterinary Consultation & Diagnosis</h3>
                <p>
                  Connect with licensed animal health practitioners for flock health checkups, early symptom reviews (CRD, Coccidiosis, Fowl Pox), and verified vaccination protocols tailored to your specific flock age and breed.
                </p>
                <div className="feature-bullets-mini">
                  <div className="bullet-row"><CheckCircle2 size={16} className="text-primary" /> On-demand consultations with licensed vets</div>
                  <div className="bullet-row"><CheckCircle2 size={16} className="text-primary" /> Drug withdrawal period compliance guidance</div>
                  <div className="bullet-row"><CheckCircle2 size={16} className="text-primary" /> Biosecurity setup & pest mitigation plans</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Standard Veterinary Vaccination & Medication Protocol Guide */}
      <section className="section-wrapper bg-white" style={{ paddingTop: '0' }}>
        <div className="container">
          <div className="section-header">
            <div className="section-badge">Vaccination & Medication Program</div>
            <h2 className="section-title">Standard Flock Immunization & Health Protocols</h2>
            <p className="section-subtitle">
              Approved veterinary interventions, vaccination intervals, anti-stress protocols, and terminal biosecurity virucides using genuine, certified products.
            </p>
          </div>

          <div className="vaccine-schedule-grid">
            {vaccinationProtocols.map((vac, vIdx) => (
              <div key={vIdx} className="vaccine-product-card">
                <div className="vaccine-img-box">
                  <img src={vac.image} alt={vac.title} className="vaccine-img-photo" />
                  <span className="vaccine-badge-step">{vac.step}</span>
                  <span className="vaccine-badge-stage">{vac.stage}</span>
                </div>
                <div className="vaccine-body">
                  <div className="vaccine-timing-row">
                    <Clock size={15} />
                    <span>{vac.timing}</span>
                  </div>
                  <h3 className="vaccine-title">{vac.title}</h3>
                  <p className="vaccine-purpose">{vac.purpose}</p>

                  <div className="vaccine-spec-list">
                    <div className="vaccine-spec-row">
                      <span>Target:</span>
                      <strong>{vac.keyTarget}</strong>
                    </div>
                    <div className="vaccine-spec-row">
                      <span>Dosage:</span>
                      <strong>{vac.dosage}</strong>
                    </div>
                    <div className="vaccine-spec-row">
                      <span>Withdrawal:</span>
                      <strong>{vac.withdrawal}</strong>
                    </div>
                  </div>

                  <div className="vaccine-actions">
                    <button
                      onClick={() => onNavigate('market')}
                      className="btn btn-secondary btn-sm"
                      style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
                    >
                      <Sparkles size={14} className="text-primary" />
                      View in Marketplace
                      <ArrowRight size={14} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Compliance & Regulatory Notice */}
          <div className="brooder-advisory-banner" style={{ marginTop: '36px' }}>
            <div className="advisory-left">
              <ShieldCheck size={26} className="text-primary" />
              <div>
                <h4>Certified Cold-Chain & Veterinary Compliance Guarantee</h4>
                <p>
                  All biological vaccines and scheduled pharmaceuticals purchased through KukuLink partner dispensaries are transported with certified thermal indicators to maintain cold-chain potency.
                </p>
              </div>
            </div>
            <button
              onClick={() => onNavigate('contact')}
              className="btn btn-dark"
            >
              Ask a Vet Officer <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </section>

      {/* Feature Deep Dive */}
      <section className="section-wrapper bg-white">
        <div className="container">
          <div className="section-header">
            <div className="section-badge">Precision Agriculture</div>
            <h2 className="section-title">Designed to Eliminate Farming Guesswork</h2>
            <p className="section-subtitle">
              Every feature corresponds directly to operational hurdles experienced on poultry farms everywhere.
            </p>
          </div>

          <div className="services-highlights-grid">
            {highlights.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={idx} className="card highlight-card">
                  <div className="highlight-icon-wrap bg-green-subtle">
                    <Icon size={26} className="text-primary" />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                  <div className="highlight-tag">
                    <CheckCircle2 size={15} className="text-primary" />
                    <span>Active in KukuLink Core</span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="services-cta-banner">
            <div className="cta-banner-text">
              <h3>Start managing your poultry batches with digital precision</h3>
              <p>Free for smallholders. Intuitive and accessible on any mobile phone or browser.</p>
            </div>
            <button
              onClick={() => onNavigate('register', 'signup', 'farmer')}
              className="btn btn-primary btn-lg"
            >
              Register Farm Now <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
