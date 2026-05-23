export default function CtaBanner() {
  return (
    <section className="cta-banner">
      <div className="container">
        <div className="cta-inner">
          {/* Live Water Wave Background */}
          <div className="water-waves" aria-hidden="true">
            <div className="wave-layer" />
            <div className="wave-layer" />
            <div className="wave-layer" />
          </div>
          <div className="cta-text">
            <h2>Launch your apparel collection today.</h2>
            <p>
              Get in touch with our engineers to discuss bulk custom garments, sustainable blends,
              flexible logistics plans, and exact pricing breakdowns.
            </p>
          </div>
          <div className="cta-actions">
            <a href="#quote" className="btn btn-white btn-lg">
              Get Free Quote
            </a>
            <a href="#builder" className="btn btn-outline btn-lg" style={{ color: '#ffffff', borderColor: '#ffffff' }}>
              Apparel Designer
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
