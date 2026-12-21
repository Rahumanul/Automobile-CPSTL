import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FiUsers,
  FiGlobe,
  FiArrowRight,
  FiCheck,
  FiSearch,
  FiAlertCircle,
} from 'react-icons/fi';
import { useLanguage } from '../context/LanguageContext';
import { useFeedback } from '../context/FeedbackContext';
import FeedbackDetailModal from '../components/FeedbackDetailModal';
import { TypeBadge, StatusBadge } from '../components/Badges';
import { StarRatingDisplay } from '../components/StarRating';
import { formatDate } from '../utils/helpers';

export default function CustomerFeedbackPage() {
  const { t, lang } = useLanguage();
  const { feedbacks, updateFeedbackStatus, deleteFeedback } = useFeedback();
  const [query, setQuery] = useState('');
  const [lookupResult, setLookupResult] = useState(null);
  const [lookupError, setLookupError] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState(null);

  const handleLookup = (e) => {
    e.preventDefault();
    const cleaned = query.trim().toLowerCase();
    if (!cleaned) return;
    const found = feedbacks.find((f) => f.id.toLowerCase() === cleaned);
    if (found) {
      setLookupResult(found);
      setLookupError(false);
    } else {
      setLookupResult(null);
      setLookupError(true);
    }
  };

  return (
    <div className="d-flex flex-column gap-4">
      <div className="page-hero-compact">
        <h3 className="fw-bold mb-2">{t.feedbackHub.title}</h3>
        <p className="mb-0 opacity-75" style={{ maxWidth: '720px' }}>
          {t.feedbackHub.subtitle}
        </p>
      </div>

      {/* Choice Cards */}
      <div className="row g-4">
        <div className="col-lg-6">
          <div className="corp-card corp-card-hover h-100" style={{ borderTop: '4px solid #0b2545' }}>
            <div className="corp-card-body p-4 d-flex flex-column h-100">
              <div className="d-flex align-items-center gap-3 mb-3">
                <div className="feature-icon-box" style={{ background: '#e6f0fc', color: '#0b2545' }}>
                  <FiUsers />
                </div>
                <div>
                  <h4 className="fw-bold mb-0" style={{ color: 'var(--cpstl-navy)' }}>
                    {t.home.internalCardTitle}
                  </h4>
                  <span className="small text-muted">CPSTL Employees &amp; Divisions</span>
                </div>
              </div>
              <p className="text-secondary mb-3">{t.home.internalCardDesc}</p>
              <ul className="list-unstyled small d-flex flex-column gap-2 mb-4 flex-grow-1">
                {t.feedbackHub.internalBullets.map((b) => (
                  <li key={b} className="d-flex align-items-start gap-2">
                    <FiCheck className="text-success flex-shrink-0 mt-1" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              <Link
                to="/feedback/internal"
                className="btn btn-cpstl-primary d-inline-flex align-items-center justify-content-center gap-2 py-2"
              >
                <span>{t.home.ctaInternal}</span>
                <FiArrowRight />
              </Link>
            </div>
          </div>
        </div>

        <div className="col-lg-6">
          <div className="corp-card corp-card-hover h-100" style={{ borderTop: '4px solid #b81d24' }}>
            <div className="corp-card-body p-4 d-flex flex-column h-100">
              <div className="d-flex align-items-center gap-3 mb-3">
                <div className="feature-icon-box" style={{ background: '#fcebec', color: '#b81d24' }}>
                  <FiGlobe />
                </div>
                <div>
                  <h4 className="fw-bold mb-0" style={{ color: 'var(--cpstl-navy)' }}>
                    {t.home.externalCardTitle}
                  </h4>
                  <span className="small text-muted">Contractors, Dealers &amp; Visitors</span>
                </div>
              </div>
              <p className="text-secondary mb-3">{t.home.externalCardDesc}</p>
              <ul className="list-unstyled small d-flex flex-column gap-2 mb-4 flex-grow-1">
                {t.feedbackHub.externalBullets.map((b) => (
                  <li key={b} className="d-flex align-items-start gap-2">
                    <FiCheck className="text-success flex-shrink-0 mt-1" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              <Link
                to="/feedback/external"
                className="btn btn-cpstl-crimson d-inline-flex align-items-center justify-content-center gap-2 py-2"
              >
                <span>{t.home.ctaExternal}</span>
                <FiArrowRight />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Reference ID Tracker */}
      <div className="corp-card">
        <div className="corp-card-header">
          <h6 className="fw-bold mb-0" style={{ color: 'var(--cpstl-navy)' }}>
            <FiSearch className="me-2" />
            {t.feedbackHub.lookupTitle}
          </h6>
        </div>
        <div className="corp-card-body">
          <form onSubmit={handleLookup} className="row g-2 align-items-center">
            <div className="col-md-9">
              <input
                type="text"
                className="form-control"
                placeholder={t.feedbackHub.lookupPlaceholder}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
            <div className="col-md-3">
              <button type="submit" className="btn btn-cpstl-primary w-100">
                {t.feedbackHub.lookupBtn}
              </button>
            </div>
          </form>

          {lookupError && (
            <div className="alert alert-warning mt-3 mb-0 py-2 d-flex align-items-center gap-2 small">
              <FiAlertCircle /> {t.feedbackHub.lookupNotFound}
            </div>
          )}

          {lookupResult && (
            <div className="mt-3 p-3 rounded-3 border bg-light">
              <div className="d-flex flex-wrap justify-content-between align-items-center gap-2">
                <div>
                  <div className="d-flex align-items-center gap-2 mb-1">
                    <span className="fw-bold font-monospace text-primary">{lookupResult.id}</span>
                    <TypeBadge type={lookupResult.type} />
                    <StatusBadge status={lookupResult.status} />
                  </div>
                  <div className="small text-secondary">
                    <strong>{lookupResult.serviceType}</strong> · {lookupResult.terminal} ·{' '}
                    {formatDate(lookupResult.serviceDate || lookupResult.createdAt, lang)}
                  </div>
                </div>
                <div className="d-flex align-items-center gap-3">
                  <StarRatingDisplay value={lookupResult.ratings?.overall || 0} />
                  <button
                    type="button"
                    className="btn btn-cpstl-outline btn-sm"
                    onClick={() => setSelectedRecord(lookupResult)}
                  >
                    {t.common.viewDetails}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Process Steps */}
      <section>
        <h5 className="fw-bold mb-3" style={{ color: 'var(--cpstl-navy)' }}>
          {t.feedbackHub.howItWorksTitle}
        </h5>
        <div className="row g-3">
          {t.feedbackHub.steps.map((s) => (
            <div className="col-sm-6 col-xl-3" key={s.step}>
              <div className="corp-card h-100">
                <div className="corp-card-body">
                  <div
                    className="fw-bold mb-2 font-monospace"
                    style={{ fontSize: '1.35rem', color: 'var(--cpstl-gold)' }}
                  >
                    {s.step}
                  </div>
                  <h6 className="fw-bold mb-1" style={{ color: 'var(--cpstl-navy)' }}>
                    {s.title}
                  </h6>
                  <p className="small text-muted mb-0">{s.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <FeedbackDetailModal
        record={selectedRecord}
        onClose={() => setSelectedRecord(null)}
        onUpdateStatus={(id, status, note) => {
          updateFeedbackStatus(id, status, note);
          setSelectedRecord((prev) => (prev ? { ...prev, status, resolutionNote: note } : null));
          setLookupResult((prev) =>
            prev && prev.id === id ? { ...prev, status, resolutionNote: note } : prev
          );
        }}
        onDelete={(id) => {
          deleteFeedback(id);
          setLookupResult(null);
        }}
      />
    </div>
  );
}
