import { useState, useEffect } from 'react';
import { HERO_STATS, IMAGES } from '../data/content';
import HeroStatIcon, { BtnArrow } from './HeroStatIcon';

function AnimatedCounter({ value }) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    const match = value.match(/^(\d+)(.*)$/);
    if (!match) {
      setDisplayValue(value);
      return;
    }

    const number = parseInt(match[1], 10);
    const suffix = match[2];
    let start = 0;
    const duration = 1500;
    const stepTime = 20;
    const steps = duration / stepTime;
    const increment = number / steps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= number) {
        clearInterval(timer);
        setDisplayValue(number + suffix);
      } else {
        setDisplayValue(Math.floor(start) + suffix);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [value]);

  return <span>{displayValue}</span>;
}

export default function Hero() {
  return (
    <section className="hero hero-cinematic" id="home">
      <div className="hero-banner" aria-hidden="true">
        <img
          src={IMAGES.hero}
          alt=""
          width={1920}
          height={1080}
          loading="eager"
          fetchPriority="high"
        />
        <div className="hero-banner-gradient" />
        <div className="hero-banner-glow" />
      </div>

      <div className="container hero-inner">
        <div className="hero-content">
          <span className="badge hero-badge">
            <span className="pulse-dot" />
            Premium Garment Manufacturing
          </span>
          <h1 className="hero-title">
            <span className="hero-title-main">We stitch quality</span>
            <span className="hero-title-muted">you can trust.</span>
          </h1>
          <p className="hero-desc">
            <span className="hero-desc-line">
              ThreadWorks delivers export-ready apparel production—from
            </span>
            <span className="hero-desc-line">
              fabric sourcing and pattern development to precision
            </span>
            <span className="hero-desc-line">
              sewing and global delivery—with the
            </span>
            <span className="hero-desc-line">
              standards international brands expect.
            </span>
          </p>
          <div className="hero-cta">
            <a href="#builder" className="btn btn-primary btn-lg hero-btn">
              Design &amp; Preview Apparel
              <BtnArrow />
            </a>
            <a href="#quote" className="btn btn-outline btn-lg hero-btn">
              Request A Quote
              <BtnArrow />
            </a>
          </div>
          <div className="hero-stats">
            {HERO_STATS.map((stat) => (
              <article key={stat.label} className="hero-stat-card">
                <div className="hero-stat-card__icon">
                  <HeroStatIcon name={stat.icon} />
                </div>
                <strong className="hero-stat-card__value">
                  <AnimatedCounter value={stat.value} />
                </strong>
                <span className="hero-stat-card__label">{stat.label}</span>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
