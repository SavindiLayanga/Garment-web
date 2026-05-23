import { SERVICES } from '../data/content';
import { ServiceIcon } from './icons';

export default function Services() {
  return (
    <section className="services section" id="services">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Services</span>
          <h2 className="section-title">Manufacturing capabilities</h2>
          <p className="section-desc">
            Structured support across each stage of production, with clear milestones and
            documented quality standards.
          </p>
        </div>
        <div className="services-grid">
          {SERVICES.map((service) => (
            <article key={service.id} className="service-card">
              <div className="service-icon">
                <ServiceIcon name={service.icon} />
              </div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
