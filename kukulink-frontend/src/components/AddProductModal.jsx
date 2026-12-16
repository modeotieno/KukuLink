import React, { useState } from 'react';
import { X, Upload, PlusCircle, CheckCircle, Sprout, Stethoscope, Store } from 'lucide-react';
import { KENYA_COUNTIES } from '../data/poultryData';
import api from '../services/api';

const ROLE_CONFIGS = {
  farmer: {
    id: 'farmer',
    label: 'Farmer',
    description: 'Sell fresh table eggs, hatching eggs, mature Kienyeji birds, broilers, or layers.',
    defaultCategory: 'eggs',
    sellerPlaceholder: 'e.g. Omondi Heritage Poultry Farm',
    titlePlaceholder: 'e.g. Mature Free-Range Kienyeji Cocks or Fresh Table Eggs',
    defaultUnit: 'per crate (30 eggs)',
    unitOptions: ['per crate (30 eggs)', 'per bird', 'per kg', 'per tray', 'per batch'],
    badgePlaceholder: 'e.g. Organic Pasture-Raised or Fresh Farm-Gate',
    descPlaceholder: 'Describe breed, age/weight, vaccination status, and pickup or delivery options...',
    defaultImage: '/images/kienyeji-flock.jpg',
    presets: [
      { label: 'Free-Range Birds', url: '/images/kienyeji-flock.jpg' },
      { label: 'Fresh Eggs', url: '/images/features/layer-egg-harvest.jpg' },
      { label: 'Broiler / Layer Flock', url: '/images/broiler-flock.jpg' },
      { label: 'Farm Harvest', url: '/images/features/farmer-success.jpg' },
    ],
  },
  vet: {
    id: 'vet',
    label: 'Veterinary Doctor',
    description: 'List approved poultry vaccines, medicines, vitamins, or on-farm veterinary services.',
    defaultCategory: 'vet',
    sellerPlaceholder: 'e.g. Dr. Beatrice Ochieng (KVB Licensed Vet)',
    titlePlaceholder: 'e.g. Newcastle LaSota Vaccine or On-Farm Flock Health Audit',
    defaultUnit: 'per bottle',
    unitOptions: ['per bottle', 'per sachet', 'per 1,000 dose vial', 'per farm visit', 'per consultation'],
    badgePlaceholder: 'e.g. KVB Licensed Vet or Cold-Chain Certified',
    descPlaceholder: 'Specify active ingredient, target poultry disease, dosage instructions, and withdrawal period...',
    defaultImage: '/images/features/vet-consultation.jpg',
    presets: [
      { label: 'Vet Consultation', url: '/images/features/vet-consultation.jpg' },
      { label: 'Intracox Solution', url: '/images/vaccination/intracox-coccidiostat.jpg' },
      { label: 'Enrocin 10% Oral', url: '/images/vaccination/enrocin-enrofloxacin.jpg' },
      { label: 'Vitamins & Electrolytes', url: '/images/vaccination/durvet-vitamins-electrolytes.jpg' },
    ],
  },
  seller: {
    id: 'seller',
    label: 'Product Seller',
    description: 'Sell day-old chicks, incubators, drinkers, feeders, brooders, and farm disinfectants.',
    defaultCategory: 'equipment',
    sellerPlaceholder: 'e.g. Lake Basin Hatcheries & Agro-Hardware',
    titlePlaceholder: 'e.g. 528-Egg Solar Incubator, Drinkers Set, or Day-Old Chicks',
    defaultUnit: 'per unit',
    unitOptions: ['per unit', 'per set', 'per chick', 'per 5L can', 'per piece'],
    badgePlaceholder: 'e.g. 1 Year Warranty or Marek’s Vaccinated',
    descPlaceholder: 'Include technical specifications, capacity, warranty, and delivery details...',
    defaultImage: '/images/commercial-house.jpg',
    presets: [
      { label: 'Poultry Equipment', url: '/images/commercial-house.jpg' },
      { label: 'Day-Old Chicks', url: '/images/brooder-chicks.jpg' },
      { label: 'Drinkers & Feeders', url: '/images/breeds/broilers-category.jpg' },
      { label: 'Biosecurity Virucide', url: '/images/vaccination/ultraxide-disinfectant.jpg' },
    ],
  },
};

const CATEGORY_LABELS = {
  eggs: 'Eggs & Table Products',
  mature: 'Chicks & Birds',
  chicks: 'Chicks & Birds',
  vet: 'Veterinary Supplies',
  equipment: 'Farming Equipment',
};

function resizeImageFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const maxWidth = 720;
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.8));
      };
      img.onerror = reject;
      img.src = event.target.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

/**
 * Modal allowing Farmers, Veterinary Doctors, and Product Sellers to publish listings directly to the Marketplace.
 */
export default function AddProductModal({ isOpen, initialRole = 'farmer', onClose, onAddProduct }) {
  const safeInitialRole = ROLE_CONFIGS[initialRole] ? initialRole : 'farmer';
  const initialCfg = ROLE_CONFIGS[safeInitialRole];

  const [sellerRole, setSellerRole] = useState(safeInitialRole);
  const [sellerName, setSellerName] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [county, setCounty] = useState(KENYA_COUNTIES[0] || 'Kisumu Central');
  const [townArea, setTownArea] = useState('');
  const [category, setCategory] = useState(initialCfg.defaultCategory);
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');
  const [unit, setUnit] = useState(initialCfg.defaultUnit);
  const [minOrder, setMinOrder] = useState('1');
  const [badge, setBadge] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState(initialCfg.defaultImage);
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!isOpen) return null;

  const cfg = ROLE_CONFIGS[sellerRole];

  const handleRoleChange = (nextRole) => {
    const nextCfg = ROLE_CONFIGS[nextRole];
    setSellerRole(nextRole);
    setCategory(nextCfg.defaultCategory);
    setUnit(nextCfg.defaultUnit);
    setImage(nextCfg.defaultImage);
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await resizeImageFile(file);
      setImage(dataUrl);
    } catch {
      // Keep existing image if file cannot be decoded
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const numericPrice = Math.max(1, Number(price) || 0);
    const locationStr = townArea.trim() ? `${county} (${townArea.trim()})` : `${county} Sub-County`;

    const newProduct = {
      id: `user-${Date.now()}`,
      category,
      categoryLabel: CATEGORY_LABELS[category] || 'Poultry Products',
      sellerRole,
      sellerRoleLabel: cfg.label,
      seller: sellerName.trim(),
      contactPhone: contactPhone.trim(),
      location: locationStr,
      verified: true,
      isUserCreated: true,
      price: numericPrice,
      currency: 'KES',
      unit,
      minOrder: `${minOrder || 1} ${unit.replace('per ', '')}`,
      badge: badge.trim() || cfg.label,
      image,
      description: description.trim(),
    };

    try {
      await api.createProduct(newProduct);
    } catch {
      // Persist locally when backend API is offline
    }

    onAddProduct(newProduct);
    setIsSubmitted(true);
  };

  const handleResetAndClose = () => {
    setIsSubmitted(false);
    setTitle('');
    setPrice('');
    setBadge('');
    setDescription('');
    onClose();
  };

  const getRoleIcon = (id) => {
    if (id === 'farmer') return <Sprout size={17} />;
    if (id === 'vet') return <Stethoscope size={17} />;
    return <Store size={17} />;
  };

  return (
    <div className="modal-backdrop" onClick={handleResetAndClose}>
      <div className="modal-content add-product-modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={handleResetAndClose} aria-label="Close modal">
          <X size={20} />
        </button>

        {!isSubmitted ? (
          <div>
            <div className="add-product-modal-header">
              <span className="modal-role-pill">Direct Marketplace Listing</span>
              <h3>Post Your Product or Service to Sell</h3>
              <p>Farmers, Veterinary Doctors, and Product Sellers can publish listings immediately so buyers and farmers can order directly.</p>
            </div>

            {/* Role Selection Tabs */}
            <div className="seller-role-selector-grid">
              {Object.values(ROLE_CONFIGS).map((role) => (
                <button
                  key={role.id}
                  type="button"
                  onClick={() => handleRoleChange(role.id)}
                  className={`seller-role-choice-btn ${sellerRole === role.id ? 'active' : ''}`}
                >
                  <div className="role-choice-top">
                    {getRoleIcon(role.id)}
                    <span>{role.label}</span>
                  </div>
                  <small>{role.description}</small>
                </button>
              ))}
            </div>

            <form onSubmit={handleSubmit} className="add-product-form">
              <div className="form-row-2">
                <div className="form-group">
                  <label className="input-label">
                    {sellerRole === 'vet' ? 'Doctor / Vet Clinic Name' : sellerRole === 'farmer' ? 'Farmer / Farm Name' : 'Seller / Business Name'}
                  </label>
                  <input
                    type="text"
                    required
                    placeholder={cfg.sellerPlaceholder}
                    value={sellerName}
                    onChange={(e) => setSellerName(e.target.value)}
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <label className="input-label">Phone / WhatsApp Number</label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. +254 712 345 678"
                    value={contactPhone}
                    onChange={(e) => setContactPhone(e.target.value)}
                    className="form-input"
                  />
                </div>
              </div>

              <div className="form-row-2">
                <div className="form-group">
                  <label className="input-label">Sub-County / Area</label>
                  <select
                    value={county}
                    onChange={(e) => setCounty(e.target.value)}
                    className="form-input"
                  >
                    {KENYA_COUNTIES.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label className="input-label">Specific Town / Market (Optional)</label>
                  <input
                    type="text"
                    placeholder="e.g. Kondele, Ahero, Kibos"
                    value={townArea}
                    onChange={(e) => setTownArea(e.target.value)}
                    className="form-input"
                  />
                </div>
              </div>

              <div className="form-row-2">
                <div className="form-group">
                  <label className="input-label">Product Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="form-input"
                  >
                    <option value="eggs">Eggs &amp; Table Products</option>
                    <option value="mature">Mature Live Birds (Kienyeji / Broilers / Layers)</option>
                    <option value="chicks">Day-Old &amp; Brooded Chicks</option>
                    <option value="vet">Veterinary Medicines, Vaccines &amp; Services</option>
                    <option value="equipment">Poultry Equipment &amp; Supplies</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="input-label">What Are You Selling? (Product Title)</label>
                  <input
                    type="text"
                    required
                    placeholder={cfg.titlePlaceholder}
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="form-input"
                  />
                </div>
              </div>

              <div className="form-row-3">
                <div className="form-group">
                  <label className="input-label">Price (KES)</label>
                  <input
                    type="number"
                    min="1"
                    required
                    placeholder="e.g. 490"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <label className="input-label">Pricing Unit</label>
                  <select
                    value={unit}
                    onChange={(e) => setUnit(e.target.value)}
                    className="form-input"
                  >
                    {cfg.unitOptions.map((u) => (
                      <option key={u} value={u}>{u}</option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label className="input-label">Minimum Order Qty</label>
                  <input
                    type="number"
                    min="1"
                    required
                    value={minOrder}
                    onChange={(e) => setMinOrder(e.target.value)}
                    className="form-input"
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="input-label">Highlight Tag (Optional)</label>
                <input
                  type="text"
                  placeholder={cfg.badgePlaceholder}
                  value={badge}
                  onChange={(e) => setBadge(e.target.value)}
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label className="input-label">Description &amp; Specifications</label>
                <textarea
                  rows="3"
                  required
                  placeholder={cfg.descPlaceholder}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="form-input"
                  style={{ resize: 'vertical' }}
                />
              </div>

              {/* Photo Selection or Upload */}
              <div className="form-group">
                <label className="input-label">Product Photo (Upload or Choose a Preset)</label>
                <div className="photo-picker-row">
                  <label className="upload-photo-btn">
                    <Upload size={16} />
                    <span>Upload Photo</span>
                    <input type="file" accept="image/*" onChange={handleFileUpload} hidden />
                  </label>
                  <div className="preset-thumbs-strip">
                    {cfg.presets.map((preset) => (
                      <button
                        key={preset.url}
                        type="button"
                        onClick={() => setImage(preset.url)}
                        className={`preset-thumb-btn ${image === preset.url ? 'active' : ''}`}
                        title={preset.label}
                      >
                        <img src={preset.url} alt={preset.label} />
                        <span>{preset.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%', marginTop: '8px' }}>
                <PlusCircle size={18} />
                Publish Listing as {cfg.label}
              </button>
            </form>
          </div>
        ) : (
          <div className="success-state-box">
            <div className="success-icon-wrap">
              <CheckCircle size={52} color="#159447" />
            </div>
            <h3>Listing Published Live!</h3>
            <p>
              Your product <strong>{title}</strong> is now live in the KukuLink Marketplace under <strong>{cfg.label}</strong> so buyers and farmers can order directly.
            </p>
            <button onClick={handleResetAndClose} className="btn btn-primary" style={{ width: '100%', marginTop: '16px' }}>
              View in Marketplace
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

