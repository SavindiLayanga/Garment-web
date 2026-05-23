import { SewingMachineLogo } from './icons';

export default function Logo({ footer = false }) {
  return (
    <a href="#home" className={`logo${footer ? ' logo--footer' : ''}`}>
      <span className="logo-icon" aria-hidden="true">
        <SewingMachineLogo />
      </span>
      <span className="logo-text">
        Thread<span className="logo-accent">Works</span>
      </span>
    </a>
  );
}
