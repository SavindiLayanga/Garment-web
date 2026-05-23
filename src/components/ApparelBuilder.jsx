import { useState } from 'react';

const GARMENT_TYPES = [
  { id: 'tshirt', label: 'T-Shirt', basePrice: 8.50, durationDays: 14, category: 'fashion' },
  { id: 'hoodie', label: 'Hoodie', basePrice: 18.50, durationDays: 18, category: 'fashion' },
  { id: 'sweatshirt', label: 'Sweatshirt', basePrice: 15.00, durationDays: 16, category: 'fashion' },
  { id: 'totebag', label: 'Tote Bag', basePrice: 4.00, durationDays: 12, category: 'fashion' },
  { id: 'scrubkit', label: 'Doctors Scrub Kit', basePrice: 14.50, durationDays: 15, category: 'medical' },
  { id: 'nurseuniform', label: 'Nurse\'s Uniform', basePrice: 12.00, durationDays: 16, category: 'medical' },
  { id: 'patientkit', label: 'Patient Kit', basePrice: 6.50, durationDays: 10, category: 'medical' },
  { id: 'labcoat', label: 'Lab Coat', basePrice: 11.00, durationDays: 14, category: 'medical' },
];

const CUSTOM_COLOR_ID = 'custom';

function normalizeHex(value, fallback = '#3d4a3e') {
  let hex = value.trim();
  if (!hex.startsWith('#')) hex = `#${hex}`;
  if (/^#[0-9A-Fa-f]{6}$/.test(hex)) return hex.toLowerCase();
  if (/^#[0-9A-Fa-f]{3}$/.test(hex)) {
    const r = hex[1];
    const g = hex[2];
    const b = hex[3];
    return `#${r}${r}${g}${g}${b}${b}`.toLowerCase();
  }
  return fallback;
}

const COLORS = [
  { id: 'cream', name: 'Alabaster Cream', hex: '#f4f1ea' },
  { id: 'slate', name: 'Industrial Slate', hex: '#404652' },
  { id: 'olive', name: 'Tactical Olive', hex: '#3d4a3e' },
  { id: 'indigo', name: 'Deep Indigo', hex: '#26344d' },
  { id: 'rust', name: 'Terracotta Rust', hex: '#b35d46' },
  { id: 'mustard', name: 'Vintage Mustard', hex: '#cbb36c' },
  { id: 'medblue', name: 'Hospital Scrub Blue', hex: '#4b709c' },
  { id: 'teal', name: 'Surgical Teal', hex: '#317070' },
];

const FABRICS = [
  { 
    id: 'supima', 
    name: 'Organic Supima Cotton', 
    upcharge: 2.20, 
    description: 'Long-staple fibers, extreme softness, bio-polished wash finish.',
    certifications: ['GOTS Organic', 'OEKO-TEX 100'],
    waterSavedPerUnit: 290,
    co2SavedPerUnit: 1.4,
    category: 'fashion'
  },
  { 
    id: 'terry', 
    name: 'French Terry', 
    upcharge: 3.80, 
    description: 'Premium loopback knit, high absorption, robust structure (380 GSM).',
    certifications: ['GOTS Organic'],
    waterSavedPerUnit: 220,
    co2SavedPerUnit: 1.1,
    category: 'fashion'
  },
  { 
    id: 'recycled', 
    name: 'EcoRecycle Poly-Blend', 
    upcharge: 1.50, 
    description: '60% organic cotton, 40% ocean-recycled PET fibers, high durability.',
    certifications: ['Global Recycled Standard'],
    waterSavedPerUnit: 410,
    co2SavedPerUnit: 2.3,
    category: 'fashion'
  },
  { 
    id: 'antimicrobial', 
    name: 'Anti-Microbial Twill', 
    upcharge: 2.50, 
    description: 'Fluid-resistant weave infused with silver ions to inhibit bacterial growth.',
    certifications: ['OEKO-TEX 100', 'ISO 20743'],
    waterSavedPerUnit: 180,
    co2SavedPerUnit: 1.6,
    category: 'medical'
  },
  { 
    id: 'fluidshield', 
    name: 'Fluid-Shield Spandex-Poly', 
    upcharge: 3.20, 
    description: 'High flexibility, water-repellent coating, breathable and easy clean.',
    certifications: ['AAMI Level 2 Protection'],
    waterSavedPerUnit: 250,
    co2SavedPerUnit: 1.8,
    category: 'medical'
  },
  { 
    id: 'biosoft', 
    name: 'Bio-Soft Cotton-Poly', 
    upcharge: 1.20, 
    description: 'Hypoallergenic blend, autoclave-safe, double brushed for patient comfort.',
    certifications: ['OEKO-TEX 100'],
    waterSavedPerUnit: 310,
    co2SavedPerUnit: 1.2,
    category: 'medical'
  },
  { 
    id: 'drillcotton', 
    name: 'Heavy Drill Shield Cotton', 
    upcharge: 2.00, 
    description: '100% thick cotton drill, splash-resistant weave, ideal for protective wear.',
    certifications: ['ISO 9001 Quality'],
    waterSavedPerUnit: 280,
    co2SavedPerUnit: 1.5,
    category: 'medical'
  },
];

export default function ApparelBuilder() {
  const [activeTab, setActiveTab] = useState('fashion'); // 'fashion' or 'medical'
  const [selectedStyle, setSelectedStyle] = useState('tshirt');
  const [selectedColor, setSelectedColor] = useState(COLORS[0]);
  const [customHex, setCustomHex] = useState('#3d4a3e');
  const [customHexInput, setCustomHexInput] = useState('#3d4a3e');
  const [selectedFabric, setSelectedFabric] = useState(FABRICS[0]);
  const [quantity, setQuantity] = useState(500);

  const isCustomColor = selectedColor.id === CUSTOM_COLOR_ID;

  const applyCustomColor = (hexValue) => {
    const hex = normalizeHex(hexValue, customHex);
    setCustomHex(hex);
    setCustomHexInput(hex);
    setSelectedColor({
      id: CUSTOM_COLOR_ID,
      name: `Custom (${hex.toUpperCase()})`,
      hex,
    });
  };

  const selectPresetColor = (color) => {
    setSelectedColor(color);
  };

  // Switch style default when switching tab
  const handleTabChange = (tab) => {
    setActiveTab(tab);
    if (tab === 'fashion') {
      setSelectedStyle('tshirt');
      setSelectedFabric(FABRICS.find(f => f.category === 'fashion'));
    } else {
      setSelectedStyle('scrubkit');
      setSelectedFabric(FABRICS.find(f => f.category === 'medical'));
    }
  };

  const activeGarment = GARMENT_TYPES.find(g => g.id === selectedStyle);

  // Cost calculations
  const fabricCost = activeGarment.basePrice + selectedFabric.upcharge;
  
  // Volume Discount: 
  let discountRate = 0;
  if (quantity >= 5000) discountRate = 0.30;
  else if (quantity >= 1000) discountRate = 0.20;
  else if (quantity >= 500) discountRate = 0.12;
  else if (quantity >= 250) discountRate = 0.05;

  const rawUnitCost = fabricCost;
  const unitCost = Math.max(2.50, parseFloat((rawUnitCost * (1 - discountRate)).toFixed(2)));
  const totalCost = Math.round(unitCost * quantity);

  // Time calculations
  let volumeTimeMultiplier = 1;
  if (quantity > 5000) volumeTimeMultiplier = 1.4;
  else if (quantity > 1000) volumeTimeMultiplier = 1.2;
  else if (quantity < 200) volumeTimeMultiplier = 0.9;
  const estimatedDays = Math.round(activeGarment.durationDays * volumeTimeMultiplier);

  // Sustainability indicators
  const totalWaterSaved = Math.round(selectedFabric.waterSavedPerUnit * quantity);
  const totalCo2Saved = Math.round(selectedFabric.co2SavedPerUnit * quantity);

  // Rendering matching garment SVGs dynamically
  const renderGarmentSVG = () => {
    const colorHex = selectedColor.hex;
    
    switch (selectedStyle) {
      case 'hoodie':
        return (
          <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M55 60L75 60C85 62 115 62 125 60L145 60L175 85L155 110L140 100V175H60V100L45 110L25 85L55 60Z" fill={colorHex} stroke="var(--text-primary)" strokeWidth="3.5" strokeLinejoin="round" />
            <path d="M70 60C70 25 130 25 130 60" fill={colorHex} stroke="var(--text-primary)" strokeWidth="3.5" />
            <path d="M78 60C78 35 122 35 122 60" fill="rgba(0,0,0,0.12)" stroke="var(--text-primary)" strokeWidth="2" />
            <path d="M75 130H125L118 162H82L75 130Z" fill="rgba(255,255,255,0.06)" stroke="var(--text-primary)" strokeWidth="2.5" />
            <path d="M94 60V95M106 60V90" stroke="var(--text-primary)" strokeWidth="3" strokeLinecap="round" />
            <path d="M60 170H140M25 85L32 90M175 85L168 90" stroke="var(--text-primary)" strokeWidth="2.5" />
          </svg>
        );
      case 'sweatshirt':
        return (
          <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M55 45C65 48 135 48 145 45L178 75L155 100L138 88V175H62V88L45 100L22 75L55 45Z" fill={colorHex} stroke="var(--text-primary)" strokeWidth="3.5" strokeLinejoin="round" />
            <path d="M72 46C80 50 120 50 128 46" stroke="var(--text-primary)" strokeWidth="2.5" />
            <path d="M62 170H138M22 75L29 81M178 75L171 81" stroke="var(--text-primary)" strokeWidth="2.5" />
            <path d="M80 88C85 112 85 142 80 170M120 88C115 112 115 142 120 170" stroke="rgba(0,0,0,0.06)" strokeWidth="2.5" />
          </svg>
        );
      case 'totebag':
        return (
          <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M55 70H145L138 175H62L55 70Z" fill={colorHex} stroke="var(--text-primary)" strokeWidth="3.5" strokeLinejoin="round" />
            <path d="M75 70C75 30 92 25 92 70" stroke="var(--text-primary)" strokeWidth="3" fill="none" />
            <path d="M108 70C110 30 125 25 125 70" stroke="var(--text-primary)" strokeWidth="3" fill="none" />
            <path d="M55 80H145M58 160H142" stroke="rgba(0,0,0,0.1)" strokeWidth="2.5" strokeDasharray="3 3" />
            <path d="M75 70V170M125 70V170" stroke="rgba(0,0,0,0.06)" strokeWidth="2" />
          </svg>
        );
      case 'scrubkit':
        return (
          <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M50 40H150L165 75L145 88L135 80V120H65V80L55 88L35 75L50 40Z" fill={colorHex} stroke="var(--text-primary)" strokeWidth="3.5" strokeLinejoin="round" />
            <path d="M85 40L100 60L115 40" stroke="var(--text-primary)" strokeWidth="2.5" />
            <path d="M66 120H134V180H103V135H97V180H66V120Z" fill={colorHex} stroke="var(--text-primary)" strokeWidth="3.5" strokeLinejoin="round" />
            <path d="M76 62H92V78H76V62Z" fill="rgba(255,255,255,0.15)" stroke="var(--text-primary)" strokeWidth="2" />
            <path d="M108 62H124V78H108V62Z" fill="rgba(255,255,255,0.15)" stroke="var(--text-primary)" strokeWidth="2" />
          </svg>
        );
      case 'nurseuniform':
        return (
          <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M52 40H148L158 80L140 86L132 80V175H68V80L60 86L42 80L52 40Z" fill={colorHex} stroke="var(--text-primary)" strokeWidth="3.5" strokeLinejoin="round" />
            <path d="M78 40V55C78 60 122 60 122 55V40" stroke="var(--text-primary)" strokeWidth="2.5" fill="rgba(0,0,0,0.06)" />
            <path d="M100 55V175" stroke="var(--text-primary)" strokeWidth="2" strokeDasharray="3 3" />
            <path d="M72 100H90V118H72V100ZM110 100H128V118H110V100Z" fill="rgba(255,255,255,0.12)" stroke="var(--text-primary)" strokeWidth="2" />
          </svg>
        );
      case 'patientkit':
        return (
          <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M65 40C75 42 125 42 135 40L165 70L145 90L135 82V175H65V82L55 90L35 70L65 40Z" fill={colorHex} stroke="var(--text-primary)" strokeWidth="3.5" strokeLinejoin="round" />
            <path d="M65 80C90 90 110 90 135 80" stroke="var(--text-primary)" strokeWidth="3" />
            <path d="M98 75L80 95M102 75L120 95" stroke="var(--text-primary)" strokeWidth="2" strokeLinecap="round" />
          </svg>
        );
      case 'labcoat':
        return (
          <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M55 35H145L168 70L150 82L138 78V180H62V78L50 82L32 70L55 35Z" fill={colorHex} stroke="var(--text-primary)" strokeWidth="3.5" strokeLinejoin="round" />
            <path d="M70 35L100 85L130 35" stroke="var(--text-primary)" strokeWidth="3" />
            <path d="M100 85V180" stroke="var(--text-primary)" strokeWidth="2.5" />
            <circle cx="95" cy="110" r="3.5" fill="var(--text-primary)" />
            <circle cx="95" cy="135" r="3.5" fill="var(--text-primary)" />
            <circle cx="95" cy="160" r="3.5" fill="var(--text-primary)" />
            <path d="M70 120H88V140H70V120ZM112 120H130V140H112V120Z" fill="rgba(255,255,255,0.15)" stroke="var(--text-primary)" strokeWidth="2" />
          </svg>
        );
      case 'tshirt':
      default:
        return (
          <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M60 40C70 44 90 44 100 40C110 44 130 44 140 40L172 68L150 94L135 82V175H65V82L50 94L28 68L60 40Z" fill={colorHex} stroke="var(--text-primary)" strokeWidth="3.5" strokeLinejoin="round" />
            <path d="M65 166H135M150 86L162 76M50 86L38 76" stroke="rgba(255,255,255,0.4)" strokeWidth="2.5" strokeDasharray="3 3" />
            <path d="M100 45V170M75 82C80 112 80 142 75 170M125 82C120 112 120 142 125 170" stroke="rgba(0,0,0,0.05)" strokeWidth="2.5" />
            <path d="M70 42C75 48 95 48 100 43C105 48 125 48 130 42" stroke="var(--text-primary)" strokeWidth="2.5" />
          </svg>
        );
    }
  };

  const filteredGarments = GARMENT_TYPES.filter(g => g.category === activeTab);
  const filteredFabrics = FABRICS.filter(f => f.category === activeTab);

  return (
    <section className="builder-section section" id="builder">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Interactive Atelier Studio</span>
          <h2 className="section-title">Visual Custom Apparel Builder</h2>
          <p className="section-desc">
            Toggle between fashion and medical-grade lines. Select configurations, technical fabric compounds, 
            and details to see instant FOB pricing.
          </p>
        </div>

        {/* Category Toggles */}
        <div className="builder-category-toggle">
          <div className="glass-card builder-category-tabs">
            <button
              type="button"
              onClick={() => handleTabChange('fashion')}
              className="btn"
              style={{
                borderRadius: '25px',
                padding: '0.5rem 1.5rem',
                backgroundColor: activeTab === 'fashion' ? 'var(--accent-primary)' : 'transparent',
                color: activeTab === 'fashion' ? '#ffffff' : 'var(--text-secondary)',
                boxShadow: activeTab === 'fashion' ? 'var(--shadow-sm)' : 'none'
              }}
            >
              Fashion & Retail Wear
            </button>
            <button
              type="button"
              onClick={() => handleTabChange('medical')}
              className="btn"
              style={{
                borderRadius: '25px',
                padding: '0.5rem 1.5rem',
                backgroundColor: activeTab === 'medical' ? 'var(--accent-primary)' : 'transparent',
                color: activeTab === 'medical' ? '#ffffff' : 'var(--text-secondary)',
                boxShadow: activeTab === 'medical' ? 'var(--shadow-sm)' : 'none'
              }}
            >
              Medical & Safety Apparel
            </button>
          </div>
        </div>

        <div className="builder-grid">
          {/* Visual Canvas Block */}
          <div className="builder-preview">
            <div className="builder-preview-card glass-card">
              <div className="builder-svg-container">
                {renderGarmentSVG()}
              </div>
              <p style={{ marginTop: '1.5rem', fontWeight: '600', fontSize: '0.95rem' }}>
                {selectedColor.name} &mdash; {activeGarment.label}
              </p>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                Modeled in {selectedFabric.name}
              </p>
            </div>
          </div>

          {/* Configuration panel — scrollable controls + sticky worksheet */}
          <div className="builder-panel">
            <div className="builder-controls-scroll">
            {/* 1. Garment Style Selection */}
            <div className="control-group">
              <h4>1. Select Silhouette Style</h4>
              <div className="style-selector">
                {filteredGarments.map(g => (
                  <button
                    key={g.id}
                    type="button"
                    className={`style-btn${selectedStyle === g.id ? ' active' : ''}`}
                    onClick={() => setSelectedStyle(g.id)}
                  >
                    {g.label}
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Color Swatches + custom */}
            <div className="control-group">
              <h4>2. Select Colorway</h4>
              <div className="color-swatches">
                {COLORS.map((color) => (
                  <button
                    key={color.id}
                    type="button"
                    className={`color-btn${!isCustomColor && selectedColor.id === color.id ? ' active' : ''}`}
                    style={{ backgroundColor: color.hex }}
                    onClick={() => selectPresetColor(color)}
                    aria-label={`Select ${color.name}`}
                    aria-pressed={!isCustomColor && selectedColor.id === color.id}
                  >
                    <span className="color-tooltip">{color.name}</span>
                  </button>
                ))}
                <button
                  type="button"
                  className={`color-btn color-btn--custom${isCustomColor ? ' active' : ''}`}
                  style={isCustomColor ? { backgroundColor: customHex } : undefined}
                  onClick={() => applyCustomColor(customHex)}
                  aria-label="Use custom color"
                  aria-pressed={isCustomColor}
                >
                  {!isCustomColor && <span className="color-btn-plus" aria-hidden="true">+</span>}
                  <span className="color-tooltip">Custom color</span>
                </button>
              </div>

              <div className={`custom-color-panel${isCustomColor ? ' custom-color-panel--open' : ''}`}>
                <p className="custom-color-label">Customize your color</p>
                <div className="custom-color-row">
                  <label className="custom-color-picker-wrap" title="Pick a color">
                    <span className="sr-only">Color picker</span>
                    <input
                      type="color"
                      className="custom-color-picker"
                      value={customHex}
                      onChange={(e) => applyCustomColor(e.target.value)}
                    />
                  </label>
                  <input
                    type="text"
                    className="custom-color-hex"
                    value={customHexInput}
                    onChange={(e) => setCustomHexInput(e.target.value)}
                    onBlur={() => applyCustomColor(customHexInput)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        applyCustomColor(customHexInput);
                      }
                    }}
                    placeholder="#3D4A3E"
                    spellCheck={false}
                    aria-label="Hex color code"
                  />
                  <button
                    type="button"
                    className="btn btn-outline custom-color-apply"
                    onClick={() => applyCustomColor(customHexInput)}
                  >
                    Apply
                  </button>
                </div>
                <p className="custom-color-hint">Choose a swatch above, or enter any Pantone / hex code.</p>
              </div>
            </div>

            {/* 3. Fabrics Choice */}
            <div className="control-group">
              <h4>3. Select Premium Fabric</h4>
              <div className="fabric-cards">
                {filteredFabrics.map(fab => (
                  <div
                    key={fab.id}
                    className={`fabric-card${selectedFabric.id === fab.id ? ' active' : ''}`}
                    onClick={() => setSelectedFabric(fab)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        setSelectedFabric(fab);
                      }
                    }}
                  >
                    <h5>{fab.name}</h5>
                    <p>{fab.description}</p>
                    <div style={{ display: 'flex', gap: '4px', marginTop: '6px' }}>
                      {fab.certifications.map(c => (
                        <span key={c} style={{ fontSize: '0.6rem', padding: '1px 4px', border: '1px solid var(--border-color)', borderRadius: '2px', background: 'var(--bg-secondary)', fontWeight: '600' }}>
                          {c}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 4. Batch Size Slider */}
            <div className="control-group">
              <div className="quantity-slider-container">
                <div className="slider-header">
                  <h4>4. Batch Volume Units</h4>
                  <span className="slider-val">{quantity.toLocaleString()} Pcs</span>
                </div>
                <input
                  type="range"
                  min="100"
                  max="10000"
                  step="50"
                  value={quantity}
                  onChange={(e) => setQuantity(parseInt(e.target.value, 10))}
                  className="slider-input"
                />
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                  <span>Min: 100 units</span>
                  <span>Volume discount active at 500+</span>
                  <span>Max: 10,000</span>
                </div>
              </div>
            </div>
            </div>

            {/* Price & Sustainability Summary Sheet — pinned to panel bottom */}
            <div className="builder-summary-anchor">
            <div className="builder-summary glass-card">
              <div className="summary-title">
                <h3 style={{ fontSize: '1.1rem' }}>Instant Cost Worksheet</h3>
                <div className="certifications-wrap">
                  <span className="cert-badge" style={{ color: 'var(--success)' }}>Ethical Audited</span>
                  <span className="cert-badge">AQL 2.5 Audit</span>
                </div>
              </div>

              <div className="summary-metrics">
                <div className="metric-box">
                  <strong>${unitCost.toFixed(2)}</strong>
                  <span>Unit Price</span>
                </div>
                <div className="metric-box">
                  <strong>${totalCost.toLocaleString()}</strong>
                  <span>Total Est. FOB</span>
                </div>
                <div className="metric-box">
                  <strong>{estimatedDays} Days</strong>
                  <span>Lead Time</span>
                </div>
              </div>

              <div className="builder-impact">
                <p className="builder-impact-title">
                  <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Green compound impact
                </p>
                <div className="builder-impact-grid">
                  <div>
                    <span>Water Saved: </span>
                    <strong>{totalWaterSaved.toLocaleString()} Liters</strong>
                  </div>
                  <div>
                    <span>CO2 Reduction: </span>
                    <strong>{totalCo2Saved.toLocaleString()} Kg</strong>
                  </div>
                </div>
              </div>

              <div className="builder-cta">
                <a href="#quote" className="btn btn-primary" style={{ width: '100%' }}>
                  Submit Configuration to Line Booking
                </a>
              </div>
            </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
