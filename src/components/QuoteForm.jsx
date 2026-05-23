import { useState } from 'react';

const GARMENT_PRICES = {
  tshirt: { label: 'T-Shirt', base: 8.50 },
  hoodie: { label: 'Hoodie', base: 18.50 },
  sweatshirt: { label: 'Sweatshirt', base: 15.00 },
  totebag: { label: 'Tote Bag', base: 4.00 },
  scrubkit: { label: 'Doctors Scrub Kit', base: 14.50 },
  nurseuniform: { label: "Nurse's Uniform", base: 12.00 },
  patientkit: { label: 'Patient Kit', base: 6.50 },
  labcoat: { label: 'Lab Coat', base: 11.00 },
};

const FABRIC_UPCHARGES = {
  supima: { label: 'Organic Supima Cotton', price: 2.20 },
  terry: { label: 'French Terry', price: 3.80 },
  recycled: { label: 'EcoRecycle Poly-Blend', price: 1.50 },
  linen: { label: 'Flax Linen', price: 3.00 },
  antimicrobial: { label: 'Anti-Microbial Twill (Medical)', price: 2.50 },
  fluidshield: { label: 'Fluid-Shield Spandex-Poly (Medical)', price: 3.20 },
  biosoft: { label: 'Bio-Soft Cotton-Poly (Medical)', price: 1.20 },
  drillcotton: { label: 'Heavy Drill Shield Cotton (Medical)', price: 2.00 },
};

const EMBELLISHMENTS = {
  none: { label: 'None (Plain)', price: 0.00 },
  print: { label: 'Screen Print (Bulk)', price: 1.20 },
  embroidery: { label: 'Embroidery Stitching', price: 2.50 },
  sublimation: { label: 'Sublimation Printing', price: 2.00 },
};

const SHIPPING_SPEEDS = {
  ocean: { label: 'Standard Ocean Freight', price: 0.00 },
  air: { label: 'Expedited Air Freight', price: 1.80 },
};

export default function QuoteForm() {
  const [style, setStyle] = useState('tshirt');
  const [fabric, setFabric] = useState('supima');
  const [embellishment, setEmbellishment] = useState('none');
  const [qty, setQty] = useState(500);
  const [shipping, setShipping] = useState('ocean');

  // Contact States
  const [clientName, setClientName] = useState('');
  const [email, setEmail] = useState('');
  const [brandName, setBrandName] = useState('');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Cost calculation
  const garmentBase = GARMENT_PRICES[style].base;
  const fabricUpcharge = FABRIC_UPCHARGES[fabric].price;
  const embellishUpcharge = EMBELLISHMENTS[embellishment].price;
  const shippingUpcharge = SHIPPING_SPEEDS[shipping].price;

  const rawUnitCost = garmentBase + fabricUpcharge + embellishUpcharge + shippingUpcharge;
  
  // Volume Discount rates
  let discountRate = 0;
  if (qty >= 5000) discountRate = 0.30;
  else if (qty >= 1000) discountRate = 0.20;
  else if (qty >= 500) discountRate = 0.12;
  else if (qty >= 250) discountRate = 0.05;

  const unitCost = Math.max(2.00, parseFloat((rawUnitCost * (1 - discountRate)).toFixed(2)));
  const totalBaseCost = rawUnitCost * qty;
  const discountAmount = totalBaseCost * discountRate;
  const finalTotal = Math.round(unitCost * qty);

  const hasContact = clientName.trim() !== '' && email.trim() !== '' && brandName.trim() !== '';

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!clientName || !email || !brandName) {
      setErrorMsg('Please fill in Name, Brand Name, and email address.');
      return;
    }
    setErrorMsg('');
    setSubmitted(true);
  };

  const handleReset = () => {
    setClientName('');
    setEmail('');
    setBrandName('');
    setNotes('');
    setSubmitted(false);
  };

  return (
    <section className="quote-section section" id="quote">
      <div className="container">
        
        <div className="section-header">
          <span className="section-label">FOB Price Calculator</span>
          <h2 className="section-title">Calculate Instant Bulk Estimate</h2>
          <p className="section-desc">
            Adjust custom configurations to view instant pricing and invoice breakdowns. Submit to book 
            your production line and lock in rates.
          </p>
        </div>

        <div className="quote-grid">
          {/* Left Form Column */}
          <div className="quote-form-card glass-card">
            {submitted ? (
              <div style={{ textAlign: 'center', padding: '1rem 0' }}>
                <div className="success-alert">
                  <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>Inquiry submitted! We have sent a confirmation copy to <strong>{email}</strong>.</span>
                </div>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '0.75rem' }}>Thank You, {clientName}!</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: '1.5rem', lineHeight: '1.6' }}>
                  A ThreadWorks logistics planner has been assigned to your request for **{brandName}**. We will review 
                  your fabric choices and custom specs, and reach out with a signed PDF quote and physical swatch samples 
                  within 4 hours.
                </p>
                <button type="button" className="btn btn-outline" onClick={handleReset}>
                  Calculate Another Estimate
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="quote-form">
                {errorMsg && (
                  <div style={{ color: 'red', fontSize: '0.85rem', fontWeight: '600' }}>
                    {errorMsg}
                  </div>
                )}
                
                <h3 style={{ fontSize: '1.15rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem', marginBottom: '0.5rem' }}>
                  Configuration Settings
                </h3>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="garment-style">Garment Silhouette</label>
                    <select
                      id="garment-style"
                      className="form-control"
                      value={style}
                      onChange={(e) => setStyle(e.target.value)}
                    >
                      {Object.keys(GARMENT_PRICES).map(k => (
                        <option key={k} value={k}>{GARMENT_PRICES[k].label}</option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="fabric-type">Fabric Base Compound</label>
                    <select
                      id="fabric-type"
                      className="form-control"
                      value={fabric}
                      onChange={(e) => setFabric(e.target.value)}
                    >
                      {Object.keys(FABRIC_UPCHARGES).map(k => (
                        <option key={k} value={k}>{FABRIC_UPCHARGES[k].label}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="embellishment-type">Branding / Embellishment</label>
                    <select
                      id="embellishment-type"
                      className="form-control"
                      value={embellishment}
                      onChange={(e) => setEmbellishment(e.target.value)}
                    >
                      {Object.keys(EMBELLISHMENTS).map(k => (
                        <option key={k} value={k}>{EMBELLISHMENTS[k].label}</option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="shipping-method">Freight Method</label>
                    <select
                      id="shipping-method"
                      className="form-control"
                      value={shipping}
                      onChange={(e) => setShipping(e.target.value)}
                    >
                      {Object.keys(SHIPPING_SPEEDS).map(k => (
                        <option key={k} value={k}>{SHIPPING_SPEEDS[k].label}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="invoice-qty">Batch Size (100 - 10,000 units)</label>
                  <input
                    id="invoice-qty"
                    type="number"
                    min="100"
                    max="10000"
                    className="form-control"
                    value={qty}
                    onChange={(e) => setQty(Math.max(100, Math.min(10000, parseInt(e.target.value, 10) || 100)))}
                  />
                </div>

                <h3 style={{ fontSize: '1.15rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem', marginTop: '1rem', marginBottom: '0.5rem' }}>
                  Brand Details
                </h3>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="client-name">Your Name</label>
                    <input
                      id="client-name"
                      type="text"
                      className="form-control"
                      placeholder="e.g. Sarah Jenkins"
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="brand-name">Brand / Organization</label>
                    <input
                      id="brand-name"
                      type="text"
                      className="form-control"
                      placeholder="e.g. Aura Collective"
                      value={brandName}
                      onChange={(e) => setBrandName(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="client-email">Business Email</label>
                  <input
                    id="client-email"
                    type="email"
                    className="form-control"
                    placeholder="e.g. sarah@aura.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="order-notes">Design Specs & Sizing Instructions</label>
                  <textarea
                    id="order-notes"
                    className="form-control"
                    placeholder="Please mention your sizing distribution (S/M/L/XL ratio), pantone color details, or lab wash requests."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                  />
                </div>

                <div style={{ marginTop: '1rem' }}>
                  <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                    Submit Spec Sheet to Factory
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Right Receipt Invoice Column */}
          <div className="invoice-card glass-card">
            <div className="invoice-header">
              <h3>FOB Billing Breakdown</h3>
              <p>ThreadWorks Dhaka Facility Gate Quote</p>
            </div>

            <div className="invoice-table">
              <div className="invoice-row">
                <span>Garment Silhouette Base ({GARMENT_PRICES[style].label})</span>
                <strong>{hasContact ? `$${garmentBase.toFixed(2)}` : '$0.00'}</strong>
              </div>
              <div className="invoice-row">
                <span>Fabric Upcharge ({FABRIC_UPCHARGES[fabric].label})</span>
                <strong>{hasContact ? `+$${fabricUpcharge.toFixed(2)}` : '+$0.00'}</strong>
              </div>
              <div className="invoice-row">
                <span>Branding Customization ({EMBELLISHMENTS[embellishment].label})</span>
                <strong>{hasContact ? `+$${embellishUpcharge.toFixed(2)}` : '+$0.00'}</strong>
              </div>
              <div className="invoice-row">
                <span>Freight Compound ({SHIPPING_SPEEDS[shipping].label})</span>
                <strong>{hasContact ? `+$${shippingUpcharge.toFixed(2)}` : '+$0.00'}</strong>
              </div>
              
              <div style={{ height: '1px', background: 'var(--border-color)', margin: '4px 0' }} />

              <div className="invoice-row" style={{ fontWeight: '600', color: 'var(--text-primary)' }}>
                <span>Subtotal Unit Price</span>
                <span>{hasContact ? `$${rawUnitCost.toFixed(2)}` : '$0.00'}</span>
              </div>
              <div className="invoice-row">
                <span>Target Batch Volume</span>
                <span>x {hasContact ? qty.toLocaleString() : '0'} Pcs</span>
              </div>
              
              <div className="invoice-row" style={{ fontWeight: '600' }}>
                <span>Gross Subtotal</span>
                <span>{hasContact ? `$${totalBaseCost.toLocaleString()}` : '$0'}</span>
              </div>

              {discountRate > 0 && (
                <div className="invoice-row discount">
                  <span>Volume Tier Discount ({(discountRate * 100).toFixed(0)}%)</span>
                  <span>{hasContact ? `-$${Math.round(discountAmount).toLocaleString()}` : '-$0'}</span>
                </div>
              )}
            </div>

            <div className="invoice-total">
              <span>Final Est. FOB</span>
              <strong>{hasContact ? `$${finalTotal.toLocaleString()}` : '$0'}</strong>
            </div>

            {!hasContact ? (
              <div style={{ padding: '0.75rem', background: 'rgba(245, 158, 11, 0.08)', border: '1px solid rgba(245, 158, 11, 0.2)', borderRadius: '6px', color: 'var(--warning)', fontSize: '0.825rem', textAlign: 'center', margin: '0.5rem 0' }}>
                <strong>Estimate Locked:</strong> Please fill in the Brand Details (Name, Brand, & Email) on the left to activate pricing.
              </div>
            ) : (
              <div className="invoice-footer">
                * Note: Estimates are calculated based on current Bangladesh EPZ material logs. Shipping 
                quotes are tied to standard Baltic Exchange dry indexes and are locked for 15 days upon submission.
              </div>
            )}
          </div>
        </div>

      </div>
    </section>
  );
}
