import {
  FiTarget,
  FiEye,
  FiShield,
  FiAward,
  FiZap,
  FiHeart,
  FiCheckCircle,
  FiMapPin,
} from 'react-icons/fi';
import { useLanguage } from '../context/LanguageContext';

export default function AboutUsPage() {
  const { t } = useLanguage();
  const valueIcons = [FiShield, FiAward, FiZap, FiHeart];
  const valueColors = [
    { bg: '#e6f6f4', color: '#0f766e' },
    { bg: '#e6f0fc', color: '#0b4a8b' },
    { bg: '#fdf4df', color: '#b45309' },
    { bg: '#fcebec', color: '#b81d24' },
  ];

  const terminals = [
    {
      name: 'Kolonnawa Terminal – Main Workshop',
      region: 'Western Province (Headquarters)',
      desc: 'Primary multi-bay automobile engineering facility handling heavy bowser overhauls, electrical diagnostics, pool vehicle servicing, and national spares dispatch.',
    },
    {
      name: 'Muthurajawela Terminal Unit',
      region: 'Kerawalapitiya, Wattala',
      desc: 'Modern satellite workshop supporting tanker inspection, HSE valve certification, preventive maintenance, and terminal equipment readiness.',
    },
    {
      name: 'Regional Bulk Depot Support Units',
      region: 'Anuradhapura · Galle · Peradeniya · Batticaloa',
      desc: 'Mobile mechanical support teams and depot-level servicing bays ensuring uninterrupted island-wide fuel distribution.',
    },
  ];

  return (
    <div className="d-flex flex-column gap-4">
      {/* Hero */}
      <section className="hero-banner">
        <div className="row align-items-center g-4 position-relative" style={{ zIndex: 1 }}>
          <div className="col-lg-9">
            <span className="hero-badge mb-3">
              {t.brandShort} • {t.brandSub}
            </span>
            <h2 className="fw-bold mb-2">{t.about.title}</h2>
            <p className="mb-0 opacity-75" style={{ maxWidth: '720px' }}>
              {t.about.subtitle}
            </p>
          </div>
          <div className="col-lg-3 text-lg-end">
            <img
              src="/cpstl-logo.svg"
              alt="CPSTL Logo"
              style={{ width: 92, height: 92, borderRadius: 18, boxShadow: '0 8px 24px rgba(0,0,0,0.3)' }}
            />
          </div>
        </div>
      </section>

      {/* Who We Are */}
      <section className="corp-card">
        <div className="corp-card-body p-4">
          <h5 className="fw-bold mb-3" style={{ color: 'var(--cpstl-navy)' }}>
            {t.about.overviewTitle}
          </h5>
          <p className="text-secondary mb-3">{t.about.overviewP1}</p>
          <p className="text-secondary mb-0">{t.about.overviewP2}</p>
        </div>
      </section>

      {/* Mission & Vision */}
      <div className="row g-3">
        <div className="col-md-6">
          <div className="corp-card h-100" style={{ borderTop: '4px solid var(--cpstl-navy)' }}>
            <div className="corp-card-body p-4">
              <div className="d-flex align-items-center gap-3 mb-3">
                <div className="feature-icon-box" style={{ background: '#e6f0fc', color: '#0b2545' }}>
                  <FiTarget />
                </div>
                <h5 className="fw-bold mb-0" style={{ color: 'var(--cpstl-navy)' }}>
                  {t.about.missionTitle}
                </h5>
              </div>
              <p className="text-secondary mb-0">{t.about.missionText}</p>
            </div>
          </div>
        </div>

        <div className="col-md-6">
          <div className="corp-card h-100" style={{ borderTop: '4px solid var(--cpstl-crimson)' }}>
            <div className="corp-card-body p-4">
              <div className="d-flex align-items-center gap-3 mb-3">
                <div className="feature-icon-box" style={{ background: '#fcebec', color: '#b81d24' }}>
                  <FiEye />
                </div>
                <h5 className="fw-bold mb-0" style={{ color: 'var(--cpstl-navy)' }}>
                  {t.about.visionTitle}
                </h5>
              </div>
              <p className="text-secondary mb-0">{t.about.visionText}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Core Values */}
      <section>
        <h5 className="fw-bold mb-3" style={{ color: 'var(--cpstl-navy)' }}>
          {t.about.valuesTitle}
        </h5>
        <div className="row g-3">
          {t.about.values.map((val, idx) => {
            const Icon = valueIcons[idx];
            const palette = valueColors[idx];
            return (
              <div className="col-sm-6 col-xl-3" key={val.title}>
                <div className="corp-card corp-card-hover h-100">
                  <div className="corp-card-body">
                    <div
                      className="feature-icon-box mb-3"
                      style={{ background: palette.bg, color: palette.color, width: 44, height: 44, fontSize: '1.2rem' }}
                    >
                      <Icon />
                    </div>
                    <h6 className="fw-bold mb-2" style={{ color: 'var(--cpstl-navy)' }}>
                      {val.title}
                    </h6>
                    <p className="small text-muted mb-0">{val.desc}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Capabilities */}
      <section className="corp-card">
        <div className="corp-card-header">
          <h6 className="fw-bold mb-0" style={{ color: 'var(--cpstl-navy)' }}>
            {t.about.capabilitiesTitle}
          </h6>
        </div>
        <div className="corp-card-body">
          <div className="row g-3">
            {t.about.capabilities.map((cap) => (
              <div className="col-md-6" key={cap}>
                <div className="d-flex align-items-center gap-2 p-2 px-3 rounded-3 bg-light border">
                  <FiCheckCircle className="text-success flex-shrink-0" />
                  <span className="small fw-semibold text-dark">{cap}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Key Locations */}
      <section>
        <h5 className="fw-bold mb-3" style={{ color: 'var(--cpstl-navy)' }}>
          {t.about.locationsTitle}
        </h5>
        <div className="row g-3">
          {terminals.map((term) => (
            <div className="col-lg-4" key={term.name}>
              <div className="corp-card h-100">
                <div className="corp-card-body p-4">
                  <div className="d-flex align-items-center gap-2 text-primary fw-semibold small mb-2">
                    <FiMapPin />
                    <span>{term.region}</span>
                  </div>
                  <h6 className="fw-bold mb-2" style={{ color: 'var(--cpstl-navy)' }}>
                    {term.name}
                  </h6>
                  <p className="small text-muted mb-0">{term.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
