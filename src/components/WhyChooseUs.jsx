import { WHY_FEATURES } from '../data/content';
import { WhyIcon } from './icons';

export default function WhyChooseUs() {
  return (
    <section className="why section" id="quality">
      <div className="container">
        <div className="section-header section-header--light">
          <span className="section-label">Why ThreadWorks</span>
          <h2 className="section-title">Reliable manufacturing partners</h2>
          <p className="section-desc">
            We focus on consistency, communication, and compliance—the foundations of
            long-term brand partnerships.
          </p>
        </div>
        <div className="why-grid">
          {WHY_FEATURES.map((feature) => (
            <article key={feature.id} className="why-card">
              <div className="why-icon">
                <WhyIcon name={feature.icon} />
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
