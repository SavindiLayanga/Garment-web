import { useState, useEffect } from 'react';

const INITIAL_LINES = [
  { id: 1, name: 'Assembly Line A: Organic Tees', style: 'tshirt', status: 'active', progress: 96.8, target: '25,000 Pcs/Week' },
  { id: 2, name: 'Assembly Line B: Recycled Hoodies', style: 'hoodie', status: 'active', progress: 93.4, target: '12,000 Pcs/Week' },
  { id: 3, name: 'Assembly Line C: Premium Crewnecks', style: 'sweatshirt', status: 'changeover', progress: 0, target: '15,000 Pcs/Week' },
  { id: 4, name: 'Assembly Line D: Sustainable Tote Bags', style: 'totebag', status: 'active', progress: 98.2, target: '40,000 Pcs/Week' },
];

export default function CapacityTracker() {
  const [lines, setLines] = useState(INITIAL_LINES);
  const [garmentsProducedToday, setGarmentsProducedToday] = useState(16420);
  const [globalEfficiency, setGlobalEfficiency] = useState(96.1);

  useEffect(() => {
    // 1. Simulate garments produced incrementing in real-time
    const productionInterval = setInterval(() => {
      setGarmentsProducedToday((prev) => prev + Math.floor(Math.random() * 3) + 1);
    }, 1500);

    // 2. Simulate slight line efficiency fluctuations for realism
    const efficiencyInterval = setInterval(() => {
      setLines((prevLines) =>
        prevLines.map((line) => {
          if (line.status !== 'active') return line;
          
          // Random offset between -0.4% and +0.4%
          const offset = parseFloat((Math.random() * 0.8 - 0.4).toFixed(1));
          const newProgress = Math.min(100, Math.max(80, parseFloat((line.progress + offset).toFixed(1))));
          return { ...line, progress: newProgress };
        })
      );

      // Fluctuate global eff
      setGlobalEfficiency((prev) => {
        const offset = parseFloat((Math.random() * 0.4 - 0.2).toFixed(2));
        return Math.min(99.9, Math.max(90, parseFloat((prev + offset).toFixed(2))));
      });
    }, 3000);

    return () => {
      clearInterval(productionInterval);
      clearInterval(efficiencyInterval);
    };
  }, []);

  return (
    <section className="capacity-section section" id="quality">
      <div className="container">
        
        <div className="capacity-grid">
          {/* Dashboard Left Column */}
          <div className="capacity-dashboard glass-card">
            <div className="dashboard-header">
              <h3>
                <span className="pulse-dot" />
                Live Line Operations Log
              </h3>
              <span className="live-status">
                Facility Online
              </span>
            </div>

            <div className="production-lines">
              {lines.map((line) => (
                <div key={line.id} className="line-item">
                  <div className="line-info">
                    <span className="line-name">{line.name}</span>
                    <span className={`line-status-badge ${line.status}`}>
                      {line.status}
                    </span>
                  </div>
                  
                  <div className="line-progress-container">
                    <div className="progress-bar-wrap">
                      <div
                        className={`progress-bar-fill${line.status === 'changeover' ? ' striped' : ''}`}
                        style={{ width: `${line.status === 'changeover' ? 100 : line.progress}%`, backgroundColor: line.status === 'changeover' ? 'var(--border-color)' : undefined }}
                      />
                    </div>
                    <span className="progress-val">
                      {line.status === 'changeover' ? '0%' : `${line.progress}%`}
                    </span>
                  </div>

                  <div className="line-meta-desc">
                    <span>Batch Capacity: {line.target}</span>
                    <span>
                      {line.status === 'changeover' ? 'Tooling adjustment in progress' : 'Operating normal limits'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Stats Sheet Right Column */}
          <div className="capacity-stats-content">
            <span className="section-label">Live Factory Metrics</span>
            <h2 className="section-title" style={{ marginTop: '0.5rem' }}>Automated Line Tracking & QA Audit Logs</h2>
            <p className="section-desc" style={{ marginBottom: '2.5rem' }}>
              Our cutting and sewing facilities run integrated telemetry sensors. Brands receive a live portal 
              to trace batch schedules, compliance gates, and AQL audit passes.
            </p>

            <div className="tracker-stats-grid">
              <div className="stat-card glass-card">
                <span className="stat-card-title">Garments Sewn Today</span>
                <div className="stat-card-value">{garmentsProducedToday.toLocaleString()}</div>
                <div className="stat-card-meta">
                  <svg style={{ width: '14px', height: '14px' }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                  Live incrementing
                </div>
              </div>

              <div className="stat-card glass-card">
                <span className="stat-card-title">Avg Line Efficiency</span>
                <div className="stat-card-value">{globalEfficiency}%</div>
                <div className="stat-card-meta">
                  <svg style={{ width: '14px', height: '14px' }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4" />
                  </svg>
                  Limit target met
                </div>
              </div>

              <div className="stat-card glass-card">
                <span className="stat-card-title">AQL Quality Pass Rate</span>
                <div className="stat-card-value">99.87%</div>
                <div className="stat-card-meta" style={{ color: 'var(--success)' }}>
                  +0.04% vs last week
                </div>
              </div>

              <div className="stat-card glass-card">
                <span className="stat-card-title">Environmental Index</span>
                <div className="stat-card-value">A+ Score</div>
                <div className="stat-card-meta" style={{ color: 'var(--success)' }}>
                  ISO 14001 Certified
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
