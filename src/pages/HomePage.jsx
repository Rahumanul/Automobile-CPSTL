import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  FiUsers,
  FiGlobe,
  FiBarChart2,
  FiArrowRight,
  FiCheckCircle,
  FiClock,
  FiShield,
  FiTool,
  FiTruck,
  FiStar,
  FiMessageSquare,
} from 'react-icons/fi';
import { FaWrench } from 'react-icons/fa';
import { useLanguage } from '../context/LanguageContext';
import { useFeedback } from '../context/FeedbackContext';
import { calculateMetrics, formatDate } from '../utils/helpers';
import { TypeBadge, StatusBadge } from '../components/Badges';
import { StarRatingDisplay } from '../components/StarRating';

export default function HomePage() {
  const { t, lang } = useLanguage();
  const { feedbacks } = useFeedback();

  const metrics = useMemo(() => calculateMetrics(feedbacks), [feedbacks]);
  const recentFeedbacks = useMemo(() => feedbacks.slice(0, 5), [feedbacks]);

  const pillarIcons = [FiClock, FaWrench, FiTruck, FiShield];
  const pillarColors = [
    { bg: '#e6f0fc', color: '#0b4a8b' },
    { bg: '#fcebec', color: '#9e1a21' },
    { bg: '#fdf4df', color: '#b45309' },
    { bg: '#e6f6f4', color: '#0f766e' },
  ];

  return (
    <div className="d-flex flex-column gap-4">
      {/* Executive Hero Banner */}
      <section className="hero-banner">
        <div className="row align-items-center g-4 position-relative" style={{ zIndex: 1 }}>
          <div className="col-lg-8">
            <div className="hero-badge mb-3">
              <FiTool size={13} />
              <span>{t.home.badge}</span>
            </div>
            <h2 className="fw-bold mb-3" style={{ fontSize: 'clamp(1.65rem, 3vw, 2.35rem)', lineHeight: 1.2 }}>
              {t.home.heroTitle}
            </h2>
            <p className="mb-4 opacity-75" style={{ maxWidth: '680px', fontSize: '0.98rem' }}>
              {t.home.heroSubtitle}
            </p>
            <div className="d-flex flex-wrap gap-2">
              <Link
                to="/feedback/internal"
                className="btn btn-cpstl-gold d-inline-flex align-items-center gap-2"
              >
                <FiUsers /> {t.home.ctaInternal}
              </Link>
              <Link
                to="/feedback/external"
                className="btn btn-cpstl-crimson d-inline-flex align-items-center gap-2"
              >
                <FiGlobe /> {t.home.ctaExternal}
              </Link>
              <Link
                to="/dashboard"
                className="btn btn-outline-light d-inline-flex align-items-center gap-2"
              >
                <FiBarChart2 /> {t.home.ctaDashboard}
              </Link>
            </div>
          </div>

          <div className="col-lg-4">
            <div
              className="p-4 rounded-4"
              style={{
                background: 'rgba(255, 255, 255, 0.08)',
                border: '1px solid rgba(255, 255, 255, 0.16)',
                backdropFilter: 'blur(8px)',
              }}
            >
              <div className="d-flex align-items-center gap-3 mb-3">
                <img
                  src="/cpstl-logo.svg"
                  alt="CPSTL Automobile"
                  style={{ width: 52, height: 52, borderRadius: 12 }}
                />
                <div>
                  <div className="fw-bold fs-6 text-white">{t.brandShort} – {t.brandSub}</div>
                  <div className="small text-warning fw-semibold">{t.home.slaTitle}</div>
                </div>
              </div>
              <div className="row g-2 text-center">
                {t.home.slaItems.map((item) => (
                  <div className="col-4" key={item.label}>
                    <div
                      className="p-2 rounded-3 h-100"
                      style={{ background: 'rgba(7, 25, 47, 0.45)' }}
                    >
                      <div className="fw-bold text-warning" style={{ fontSize: '1rem' }}>
                        {item.value}
                      </div>
                      <div style={{ fontSize: '0.69rem', color: 'rgba(255,255,255,0.78)' }}>
                        {item.label}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Live KPI Snapshot */}
      <section>
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h5 className="fw-bold mb-0" style={{ color: 'var(--cpstl-navy)' }}>
            {t.home.quickStatsTitle}
          </h5>
          <Link to="/dashboard" className="small fw-semibold text-decoration-none d-inline-flex align-items-center gap-1">
            {t.home.ctaDashboard} <FiArrowRight />
          </Link>
        </div>
        <div className="row g-3">
          <div className="col-sm-6 col-xl-3">
            <div className="kpi-card" style={{ '--kpi-accent': '#0b2545' }}>
              <div className="d-flex justify-content-between align-items-start">
                <div>
                  <div className="kpi-label">{t.home.kpiTotal}</div>
                  <div className="kpi-value">{metrics.total}</div>
                  <div className="small text-muted mt-1">
                    {metrics.internalCount} {t.common.internal} · {metrics.externalCount} {t.common.external}
                  </div>
                </div>
                <div className="kpi-icon-wrap" style={{ background: '#e6f0fc', color: '#0b2545' }}>
                  <FiMessageSquare />
                </div>
              </div>
            </div>
          </div>

          <div className="col-sm-6 col-xl-3">
            <div className="kpi-card" style={{ '--kpi-accent': '#d99b26' }}>
              <div className="d-flex justify-content-between align-items-start">
                <div>
                  <div className="kpi-label">{t.home.kpiCsat}</div>
                  <div className="kpi-value">
                    {metrics.avgOverall.toFixed(1)}
                    <span className="fs-6 text-muted fw-semibold ms-1">{t.common.outOfFive}</span>
                  </div>
                  <div className="mt-1">
                    <StarRatingDisplay value={metrics.avgOverall} showNumber={false} size="0.85rem" />
                  </div>
                </div>
                <div className="kpi-icon-wrap" style={{ background: '#fdf4df', color: '#b45309' }}>
                  <FiStar />
                </div>
              </div>
            </div>
          </div>

          <div className="col-sm-6 col-xl-3">
            <div className="kpi-card" style={{ '--kpi-accent': '#0f766e' }}>
              <div className="d-flex justify-content-between align-items-start">
                <div>
                  <div className="kpi-label">{t.home.kpiRate}</div>
                  <div className="kpi-value">{metrics.positiveRate.toFixed(0)}%</div>
                  <div className="small text-muted mt-1">
                    {metrics.positiveCount} / {metrics.total} {t.common.responses}
                  </div>
                </div>
                <div className="kpi-icon-wrap" style={{ background: '#e6f6f4', color: '#0f766e' }}>
                  <FiCheckCircle />
                </div>
              </div>
            </div>
          </div>

          <div className="col-sm-6 col-xl-3">
            <div className="kpi-card" style={{ '--kpi-accent': '#b81d24' }}>
              <div className="d-flex justify-content-between align-items-start">
                <div>
                  <div className="kpi-label">{t.home.kpiResolution}</div>
                  <div className="kpi-value">{metrics.resolutionRate.toFixed(0)}%</div>
                  <div className="small text-muted mt-1">
                    {metrics.openCount + metrics.inReviewCount} {t.common.open} / {t.common.inReview}
                  </div>
                </div>
                <div className="kpi-icon-wrap" style={{ background: '#fcebec', color: '#b81d24' }}>
                  <FiShield />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feedback Channels */}
      <section>
        <div className="mb-3">
          <h5 className="fw-bold mb-1" style={{ color: 'var(--cpstl-navy)' }}>
            {t.home.channelsTitle}
          </h5>
          <p className="text-muted small mb-0">{t.home.channelsSubtitle}</p>
        </div>
        <div className="row g-3">
          <div className="col-md-6">
            <div className="corp-card corp-card-hover h-100" style={{ borderTop: '4px solid #0b2545' }}>
              <div className="corp-card-body d-flex flex-column h-100">
                <div className="d-flex align-items-center gap-3 mb-3">
                  <div className="feature-icon-box" style={{ background: '#e6f0fc', color: '#0b2545' }}>
                    <FiUsers />
                  </div>
                  <div>
                    <h5 className="fw-bold mb-0" style={{ color: 'var(--cpstl-navy)' }}>
                      {t.home.internalCardTitle}
                    </h5>
                    <span className="badge rounded-pill badge-soft-internal mt-1">
                      CPSTL Divisions &amp; Fleet
                    </span>
                  </div>
                </div>
                <p className="text-secondary small flex-grow-1">{t.home.internalCardDesc}</p>
                <div className="mt-2">
                  <Link
                    to="/feedback/internal"
                    className="btn btn-cpstl-primary d-inline-flex align-items-center gap-2"
                  >
                    <span>{t.home.openForm}</span>
                    <FiArrowRight />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <div className="col-md-6">
            <div className="corp-card corp-card-hover h-100" style={{ borderTop: '4px solid #b81d24' }}>
              <div className="corp-card-body d-flex flex-column h-100">
                <div className="d-flex align-items-center gap-3 mb-3">
                  <div className="feature-icon-box" style={{ background: '#fcebec', color: '#b81d24' }}>
                    <FiGlobe />
                  </div>
                  <div>
                    <h5 className="fw-bold mb-0" style={{ color: 'var(--cpstl-navy)' }}>
                      {t.home.externalCardTitle}
                    </h5>
                    <span className="badge rounded-pill badge-soft-external mt-1">
                      Contractors, Dealers &amp; Partners
                    </span>
                  </div>
                </div>
                <p className="text-secondary small flex-grow-1">{t.home.externalCardDesc}</p>
                <div className="mt-2">
                  <Link
                    to="/feedback/external"
                    className="btn btn-cpstl-crimson d-inline-flex align-items-center gap-2"
                  >
                    <span>{t.home.openForm}</span>
                    <FiArrowRight />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Pillars */}
      <section>
        <h5 className="fw-bold mb-3" style={{ color: 'var(--cpstl-navy)' }}>
          {t.home.pillarsTitle}
        </h5>
        <div className="row g-3">
          {t.home.pillars.map((pillar, idx) => {
            const Icon = pillarIcons[idx];
            const palette = pillarColors[idx];
            return (
              <div className="col-sm-6 col-xl-3" key={pillar.title}>
                <div className="corp-card corp-card-hover h-100">
                  <div className="corp-card-body">
                    <div
                      className="feature-icon-box mb-3"
                      style={{ background: palette.bg, color: palette.color, width: 44, height: 44, fontSize: '1.2rem' }}
                    >
                      <Icon />
                    </div>
                    <h6 className="fw-bold mb-2" style={{ color: 'var(--cpstl-navy)' }}>
                      {pillar.title}
                    </h6>
                    <p className="text-muted small mb-0">{pillar.desc}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Recent Feedback Activity */}
      <section className="corp-card">
        <div className="corp-card-header">
          <h6 className="fw-bold mb-0" style={{ color: 'var(--cpstl-navy)' }}>
            {t.home.recentTitle}
          </h6>
          <Link to="/history" className="btn btn-cpstl-outline btn-sm d-inline-flex align-items-center gap-1">
            {t.home.viewAll} <FiArrowRight />
          </Link>
        </div>
        <div className="table-responsive">
          <table className="table corp-table align-middle">
            <thead>
              <tr>
                <th>{t.history.colRef}</th>
                <th>{t.history.colType}</th>
                <th>{t.history.colSource}</th>
                <th>{t.history.colService}</th>
                <th>{t.history.colRating}</th>
                <th>{t.history.colStatus}</th>
                <th>{t.history.colDate}</th>
              </tr>
            </thead>
            <tbody>
              {recentFeedbacks.map((item) => (
                <tr key={item.id}>
                  <td className="font-monospace fw-semibold text-primary">{item.id}</td>
                  <td>
                    <TypeBadge type={item.type} />
                  </td>
                  <td>
                    <div className="fw-semibold text-dark">{item.source}</div>
                    <div className="small text-muted">{item.anonymous ? t.common.anonymous : item.name}</div>
                  </td>
                  <td>
                    <div>{item.serviceType}</div>
                    <div className="small text-muted">{item.vehicleNo || '—'}</div>
                  </td>
                  <td>
                    <StarRatingDisplay value={item.ratings?.overall || 0} size="0.82rem" />
                  </td>
                  <td>
                    <StatusBadge status={item.status} />
                  </td>
                  <td className="text-muted text-nowrap">{formatDate(item.serviceDate || item.createdAt, lang)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
