import React, { useState } from 'react';
import { X, MapPin, ShieldCheck, Send, PackageCheck } from 'lucide-react';

export default function ProductModal({ product, isOpen, onClose }) {
  const [orderQuantity, setOrderQuantity] = useState(1);
  const [buyerName, setBuyerName] = useState('');
  const [buyerPhone, setBuyerPhone] = useState('');
  const [isOrdered, setIsOrdered] = useState(false);

  if (!isOpen || !product) return null;

  const handleOrder = (e) => {
    e.preventDefault();
    setIsOrdered(true);
  };

  const handleClose = () => {
    setIsOrdered(false);
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={handleClose}>
      <div className="modal-content product-modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={handleClose}>
          <X size={20} />
        </button>

        {!isOrdered ? (
          <div>
            <div className="product-modal-top">
              <div className="modal-img-wrap">
                <img src={product.image} alt={product.title} className="modal-product-img" />
                <span className="modal-cat-tag">{product.categoryLabel}</span>
              </div>
              <div className="modal-top-meta">
                <div className="modal-seller-line">
                  <span className="seller-name-bold">{product.seller}</span>
                  {product.verified && (
                    <span className="verified-pill">
                      <ShieldCheck size={14} /> Verified Supplier
                    </span>
                  )}
                </div>
                <h3 className="modal-product-title">{product.title}</h3>
                <div className="modal-meta-row">
                  <div className="location-row">
                    <MapPin size={15} color="#159447" />
                    <span>{product.location}</span>
                  </div>
                </div>

                <div className="modal-price-display">
                  <span className="kes-label">KES</span>
                  <span className="amount-bold">{product.price.toLocaleString()}</span>
                  <span className="unit-sub">/{product.unit}</span>
                </div>
                <div className="min-order-note">
                  Minimum Order: <strong>{product.minOrder}</strong>
                </div>
              </div>
            </div>

            <div className="modal-product-description">
              <h4>Description & Specifications:</h4>
              <p>{product.description}</p>
            </div>

            <div className="order-enquiry-box">
              <h4>Contact Seller / Place Order Request:</h4>
              <form onSubmit={handleOrder} className="enquiry-form">
                <div className="enquiry-grid">
                  <div className="form-group">
                    <label className="input-label">Quantity Needed</label>
                    <input
                      type="number"
                      min="1"
                      required
                      value={orderQuantity}
                      onChange={(e) => setOrderQuantity(e.target.value)}
                      className="form-input"
                    />
                  </div>
                  <div className="form-group">
                    <label className="input-label">Your Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. John Kamau"
                      value={buyerName}
                      onChange={(e) => setBuyerName(e.target.value)}
                      className="form-input"
                    />
                  </div>
                  <div className="form-group" style={{ gridColumn: 'span 2' }}>
                    <label className="input-label">Phone Number for Seller to Call/WhatsApp</label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. 0722 123 456"
                      value={buyerPhone}
                      onChange={(e) => setBuyerPhone(e.target.value)}
                      className="form-input"
                    />
                  </div>
                </div>

                <div className="order-total-preview">
                  <span>Estimated Total:</span>
                  <strong>KES {(product.price * (Number(orderQuantity) || 1)).toLocaleString()}</strong>
                </div>

                <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                  <Send size={16} /> Send Direct Enquiry to {product.seller}
                </button>
              </form>
            </div>
          </div>
        ) : (
          <div className="success-state-box">
            <div className="success-icon-wrap">
              <PackageCheck size={48} color="#159447" />
            </div>
            <h3>Enquiry Sent to {product.seller}!</h3>
            <p>
              Your order request for <strong>{orderQuantity}x {product.unit}</strong> of <em>{product.title}</em> has been forwarded directly to the seller in {product.location}.
            </p>
            <p className="sub-note">
              The seller will contact you at <strong>{buyerPhone}</strong> via phone or WhatsApp shortly.
            </p>
            <button onClick={handleClose} className="btn btn-primary" style={{ width: '100%', marginTop: '16px' }}>
              Back to Marketplace
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
