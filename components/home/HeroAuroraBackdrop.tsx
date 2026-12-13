export function HeroAuroraBackdrop() {
  return (
    <div aria-hidden="true" className="hero-aurora-backdrop pointer-events-none absolute inset-0">
      <div className="hero-aurora-glow hero-aurora-glow--red" />
      <div className="hero-aurora-glow hero-aurora-glow--silver" />
      <svg
        className="hero-aurora-ribbons"
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        focusable="false"
      >
        <defs>
          <linearGradient id="hero-ribbon-crimson" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#e11d2e" stopOpacity="0" />
            <stop offset="46%" stopColor="#ff5361" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#e11d2e" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="hero-ribbon-silver" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#c7cdd6" stopOpacity="0" />
            <stop offset="52%" stopColor="#eef1f5" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#c7cdd6" stopOpacity="0" />
          </linearGradient>
          <filter id="hero-ribbon-glow" x="-20%" y="-50%" width="140%" height="200%">
            <feGaussianBlur stdDeviation="4" />
          </filter>
        </defs>
        <path
          className="hero-aurora-ribbon-base"
          d="M-100 650 C 210 430, 480 760, 760 560 S 1220 390, 1540 580"
        />
        <path
          className="hero-aurora-ribbon-flow hero-aurora-ribbon-flow--crimson"
          d="M-100 650 C 210 430, 480 760, 760 560 S 1220 390, 1540 580"
          pathLength="1000"
        />
        <path
          className="hero-aurora-ribbon-base hero-aurora-ribbon-base--silver"
          d="M-100 760 C 210 590, 490 420, 790 610 S 1210 750, 1540 470"
        />
        <path
          className="hero-aurora-ribbon-flow hero-aurora-ribbon-flow--silver"
          d="M-100 760 C 210 590, 490 420, 790 610 S 1210 750, 1540 470"
          pathLength="1000"
        />
      </svg>
      <div className="hero-aurora-orbit hero-aurora-orbit--wide">
        <span className="hero-aurora-satellite" />
      </div>
      <div className="hero-aurora-orbit hero-aurora-orbit--tall">
        <span className="hero-aurora-satellite hero-aurora-satellite--silver" />
      </div>
      <div className="hero-aurora-beam" />
    </div>
  );
}