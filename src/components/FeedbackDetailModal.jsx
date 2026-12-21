import { useEffect, useState } from 'react';
import {
  FiX,
  FiTrash2,
  FiSave,
  FiCalendar,
  FiMapPin,
  FiTruck,
  FiUser,
  FiMail,
  FiPhone,
  FiCheckCircle,
  FiAlertCircle,
} from 'react-icons/fi';
import { useLanguage } from '../context/LanguageContext';
import { TypeBadge, StatusBadge } from './Badges';
import { StarRatingDisplay } from './StarRating';
import { formatDate } from '../utils/helpers';

export default function FeedbackDetailModal({ record, onClose, onUpdateStatus, onDelete }) {
  const { t, lang } = useLanguage();
  const [status, setStatus] = useState(record?.status || 'Open');
  const [note, setNote] = useState(record?.resolutionNote || '');
  const [savedMsg, setSavedMsg] = useState(false);

  useEffect(() => {
    if (record) {
      setStatus(record.status);
      setNote(record.resolutionNote || '');
      setSavedMsg(false);
    }
  }, [record]);

  if (!record) return null;

  const criteriaList = [
    { key: 'quality', label: t.forms.criteria.quality },
    { key: 'timeliness', label: t.forms.criteria.timeliness },
    { key: 'courtesy', label: t.forms.criteria.courtesy },
    { key: 'technical', label: t.forms.criteria.technical },
    { key: 'communication', label: t.forms.criteria.communication },
    { key: 'safety', label: t.forms.criteria.safety },
    { key: 'overall', label: t.forms.criteria.overall },
  ];

  const handleSave = () => {
    onUpdateStatus(record.id, status, note);
    setSavedMsg(true);
    setTimeout(() => setSavedMsg(false), 2500);
  };

  const handleDelete = () => {
    if (window.confirm(t.history.deleteConfirm)) {
      onDelete(record.id);
      onClose();
    }
  };

  return (
    <div className="custom-modal-backdrop" onClick={onClose}>
      <div className="custom-modal-dialog" onClick={(e) => e.stopPropagation()}>
        <div
          className="d-flex align-items-start justify-content-between p-4 border-bottom"
          style={{ background: '#f8fafc' }}
        >
          <div>
            <div className="d-flex align-items-center gap-2 flex-wrap mb-1">
              <span className="fw-bold font-monospace text-primary fs-6">{record.id}</span>
              <TypeBadge type={record.type} />
              <StatusBadge status={record.status} />
            </div>
            <h5 className="mb-0 fw-bold" style={{ color: 'var(--cpstl-navy)' }}>
              {t.history.detailTitle}
            </h5>
          </div>
          <button
            type="button"
            className="btn btn-sm btn-light border rounded-circle p-2"
            onClick={onClose}
            aria-label={t.common.close}
          >
            <FiX size={18} />
          </button>
        </div>

        <div className="p-4">
          {/* Meta Info */}
          <div className="row g-3 mb-4">
            <div className="col-md-6">
              <div className="p-3 rounded-3 border bg-light h-100">
                <div className="small text-muted fw-semibold mb-2 text-uppercase">
                  {t.forms.secRespondent}
                </div>
                <div className="d-flex align-items-center gap-2 mb-1 fw-bold text-dark">
                  <FiUser className="text-secondary" />
                  <span>{record.anonymous ? t.common.anonymous : record.name}</span>
                </div>
                <div className="small text-secondary mb-1">
                  <strong>{record.type === 'Internal' ? t.forms.department : t.forms.organization}:</strong>{' '}
                  {record.source}
                </div>
                <div className="small text-secondary mb-1">
                  <strong>{record.type === 'Internal' ? t.forms.epfNumber : t.forms.stakeholderType}:</strong>{' '}
                  {record.epfOrCompany || '—'}
                </div>
                {!record.anonymous && record.email && (
                  <div className="small text-secondary d-flex align-items-center gap-2 mt-1">
                    <FiMail size={13} /> {record.email}
                  </div>
                )}
                {!record.anonymous && record.phone && (
                  <div className="small text-secondary d-flex align-items-center gap-2 mt-1">
                    <FiPhone size={13} /> {record.phone}
                  </div>
                )}
              </div>
            </div>

            <div className="col-md-6">
              <div className="p-3 rounded-3 border bg-light h-100">
                <div className="small text-muted fw-semibold mb-2 text-uppercase">
                  {t.forms.secService}
                </div>
                <div className="fw-bold text-dark mb-1">{record.serviceType}</div>
                <div className="small text-secondary d-flex align-items-center gap-2 mb-1">
                  <FiMapPin size={13} /> {record.terminal}
                </div>
                <div className="small text-secondary d-flex align-items-center gap-2 mb-1">
                  <FiTruck size={13} /> {record.vehicleNo || '—'} &middot; {record.jobCardNo || '—'}
                </div>
                <div className="small text-secondary d-flex align-items-center gap-2">
                  <FiCalendar size={13} /> {formatDate(record.serviceDate || record.createdAt, lang)}
                </div>
                {record.followUpRequested && (
                  <div className="mt-2 small fw-semibold text-danger d-flex align-items-center gap-1">
                    <FiAlertCircle size={14} /> Follow-up requested
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Rating Breakdown */}
          <div className="mb-4">
            <div className="d-flex justify-content-between align-items-center mb-2">
              <h6 className="fw-bold mb-0" style={{ color: 'var(--cpstl-navy)' }}>
                {t.history.ratingBreakdown}
              </h6>
              <span className="small fw-semibold text-muted">
                NPS: <strong className="text-dark">{record.nps ?? '—'}/10</strong> &middot;{' '}
                {t.forms.wouldRecommend}:{' '}
                <strong className={record.wouldRecommend ? 'text-success' : 'text-danger'}>
                  {record.wouldRecommend ? t.common.yes : t.common.no}
                </strong>
              </span>
            </div>
            <div className="border rounded-3 p-3 bg-white">
              <div className="row g-2">
                {criteriaList.map(({ key, label }) => {
                  const score = record.ratings?.[key] || 0;
                  const color =
                    score >= 4 ? '#0f766e' : score === 3 ? '#d97706' : '#dc2626';
                  return (
                    <div className="col-12" key={key}>
                      <div className="d-flex justify-content-between align-items-center small mb-1">
                        <span className={key === 'overall' ? 'fw-bold text-dark' : 'text-secondary'}>
                          {label}
                        </span>
                        <StarRatingDisplay value={score} size="0.82rem" />
                      </div>
                      <div className="rating-progress">
                        <div
                          className="rating-progress-bar"
                          style={{ width: `${(score / 5) * 100}%`, background: color }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Comments */}
          <div className="mb-4">
            <h6 className="fw-bold mb-2" style={{ color: 'var(--cpstl-navy)' }}>
              {t.forms.comments}
            </h6>
            <div className="p-3 rounded-3 border bg-light small" style={{ whiteSpace: 'pre-wrap' }}>
              {record.comments || '—'}
            </div>
            {record.suggestions && (
              <div className="mt-2 p-3 rounded-3 border bg-white small">
                <div className="fw-semibold text-muted mb-1">{t.forms.suggestions}</div>
                {record.suggestions}
              </div>
            )}
          </div>

          {/* Update Status */}
          <div className="p-3 rounded-3 border" style={{ background: '#f8fbff' }}>
            <h6 className="fw-bold mb-3" style={{ color: 'var(--cpstl-navy)' }}>
              {t.history.updateStatus}
            </h6>
            <div className="row g-3">
              <div className="col-md-4">
                <label className="form-label">{t.common.status}</label>
                <select
                  className="form-select"
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                >
                  <option value="Open">{t.common.open}</option>
                  <option value="In Review">{t.common.inReview}</option>
                  <option value="Resolved">{t.common.resolved}</option>
                </select>
              </div>
              <div className="col-md-8">
                <label className="form-label">{t.history.resolutionNote}</label>
                <textarea
                  className="form-control"
                  rows={2}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder={t.history.resolutionPlaceholder}
                />
              </div>
            </div>

            {savedMsg && (
              <div className="alert alert-success py-2 px-3 small mt-3 mb-0 d-flex align-items-center gap-2">
                <FiCheckCircle /> {t.history.statusUpdated}
              </div>
            )}
          </div>
        </div>

        <div className="d-flex justify-content-between align-items-center p-3 px-4 border-top bg-light">
          <button
            type="button"
            className="btn btn-outline-danger btn-sm d-inline-flex align-items-center gap-2"
            onClick={handleDelete}
          >
            <FiTrash2 /> {t.common.delete}
          </button>
          <div className="d-flex gap-2">
            <button type="button" className="btn btn-cpstl-outline btn-sm" onClick={onClose}>
              {t.common.close}
            </button>
            <button
              type="button"
              className="btn btn-cpstl-primary btn-sm d-inline-flex align-items-center gap-2"
              onClick={handleSave}
            >
              <FiSave /> {t.common.save}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
