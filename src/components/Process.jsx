import { useState } from 'react';
import { PROCESS_STEPS, IMAGES } from '../data/content';

const PROCESS_DETAILS = [
  {
    duration: '2-3 Days',
    equipment: '3D CLO CAD / Digital Specs',
    milestone: 'Tech Pack Approved',
    icon: (
      <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    )
  },
  {
    duration: '5-7 Days',
    equipment: 'Automated Sample Lines',
    milestone: 'Golden Sample Signed',
    icon: (
      <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
      </svg>
    )
  },
  {
    duration: '1-2 Days',
    equipment: 'ERP Systems & Capacity Logs',
    milestone: 'BOM Locked & Lines Set',
    icon: (
      <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    )
  },
  {
    duration: '10-15 Days',
    equipment: 'Laser Cutters & Sewing Terminals',
    milestone: 'Apparel Fabricated & Finished',
    icon: (
      <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
      </svg>
    )
  },
  {
    duration: '1-2 Days',
    equipment: 'AQL 2.5 Checks & Metal Detectors',
    milestone: 'Batch Quality Audited',
    icon: (
      <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    )
  },
  {
    duration: '2-5 Days (Freight)',
    equipment: 'Retail Packing & Global Customs Logs',
    milestone: 'Dispatch & Customs Cleared',
    icon: (
      <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
      </svg>
    )
  }
];

export default function Process() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section className="process section" id="process">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Operations Workflow</span>
          <h2 className="section-title">End-to-End Production Process</h2>
          <p className="section-desc">
            We follow a structured manufacturing path designed to ensure consistent quality, 
            rapid turnaround, and transparent communication at every gate.
          </p>
        </div>

        <div className="process-grid">
          <div className="process-visual">
            <div className="process-image-wrap">
              <img
                src={IMAGES.process}
                alt="Production planning and fabric inspection"
                width={600}
                height={750}
                loading="lazy"
              />
            </div>
          </div>

          <div className="timeline">
            {PROCESS_STEPS.map((step, idx) => {
              const isActive = activeStep === idx;
              const detail = PROCESS_DETAILS[idx];

              return (
                <div
                  key={step.num}
                  className={`timeline-accordion-item${isActive ? ' active' : ''}`}
                  onClick={() => setActiveStep(idx)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      setActiveStep(idx);
                    }
                  }}
                  aria-expanded={isActive}
                >
                  <div className="timeline-header">
                    <span className="timeline-num">{step.num}</span>
                    <h4 className="timeline-title">{step.title}</h4>
                  </div>
                  
                  {isActive && (
                    <div className="timeline-content">
                      <p style={{ marginBottom: '1rem' }}>{step.description}</p>
                      
                      <div className="timeline-meta">
                        <div className="timeline-meta-item">
                          {detail.icon}
                          <span>Timeframe: {detail.duration}</span>
                        </div>
                        <div className="timeline-meta-item">
                          <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                          </svg>
                          <span>System: {detail.equipment}</span>
                        </div>
                        <div className="timeline-meta-item">
                          <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          <span>Gate: {detail.milestone}</span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
