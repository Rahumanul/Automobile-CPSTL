import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FiUser,
  FiTruck,
  FiStar,
  FiMessageSquare,
  FiArrowLeft,
  FiSend,
  FiRotateCcw,
  FiAlertCircle,
} from 'react-icons/fi';
import { useLanguage } from '../context/LanguageContext';
import { useFeedback } from '../context/FeedbackContext';
import { StarRatingInput } from '../components/StarRating';
import SubmissionReceiptModal from '../components/SubmissionReceiptModal';
import {
  DEPARTMENTS,
  STAKEHOLDER_TYPES,
  TERMINALS,
  SERVICE_TYPES,
  FEEDBACK_TYPES,
} from '../data/seedFeedback';

const initialRatings = {
  quality: 0,
  timeliness: 0,
  courtesy: 0,
  technical: 0,
  communication: 0,
  safety: 0,
  overall: 0,
};

export default function FeedbackFormPage({ customerType = 'Internal' }) {
  const { t } = useLanguage();
  const { addFeedback } = useFeedback();
  const isInternal = customerType === 'Internal';

  const today = new Date().toISOString().split('T')[0];

  const defaultState = {
    anonymous: false,
    name: '',
    epfOrCompany: isInternal ? '' : STAKEHOLDER_TYPES[0],
    source: isInternal ? DEPARTMENTS[0] : '',
    email: '',
    phone: '',
    terminal: TERMINALS[0],
    vehicleNo: '',
    serviceType: SERVICE_TYPES[0],
    serviceDate: today,
    jobCardNo: '',
    feedbackType: FEEDBACK_TYPES[1],
    ratings: { ...initialRatings },
    nps: 8,
    wouldRecommend: true,
    comments: '',
    suggestions: '',
    followUpRequested: false,
  };

  const [form, setForm] = useState(defaultState);
  const [error, setError] = useState('');
  const [submittedRecord, setSubmittedRecord] = useState(null);

  const criteriaItems = [
    { key: 'quality', label: t.forms.criteria.quality },
    { key: 'timeliness', label: t.forms.criteria.timeliness },
    { key: 'courtesy', label: t.forms.criteria.courtesy },
    { key: 'technical', label: t.forms.criteria.technical },
    { key: 'communication', label: t.forms.criteria.communication },
    { key: 'safety', label: t.forms.criteria.safety },
    { key: 'overall', label: t.forms.criteria.overall },
  ];

  const handleRatingChange = (key, val) => {
    setForm((prev) => ({
      ...prev,
      ratings: { ...prev.ratings, [key]: val },
    }));
  };

  const handleReset = () => {
    setForm({ ...defaultState, ratings: { ...initialRatings } });
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    const missingRatings = Object.values(form.ratings).some((r) => r === 0);
    if (missingRatings) {
      setError(t.forms.validationError);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (!form.anonymous && !form.name.trim()) {
      setError(t.forms.validationError);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (!form.source.trim() || !form.comments.trim()) {
      setError(t.forms.validationError);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const record = addFeedback({
      type: customerType,
      anonymous: form.anonymous,
      name: form.anonymous ? 'Anonymous' : form.name.trim(),
      epfOrCompany: form.anonymous ? (isInternal ? 'N/A' : form.epfOrCompany) : form.epfOrCompany.trim(),
      source: form.source.trim(),
      email: form.anonymous ? '' : form.email.trim(),
      phone: form.anonymous ? '' : form.phone.trim(),
      terminal: form.terminal,
      vehicleNo: form.vehicleNo.trim().toUpperCase(),
      serviceType: form.serviceType,
      serviceDate: form.serviceDate,
      jobCardNo: form.jobCardNo.trim().toUpperCase(),
      feedbackType: form.feedbackType,
      ratings: form.ratings,
      nps: Number(form.nps),
      wouldRecommend: Boolean(form.wouldRecommend),
      comments: form.comments.trim(),
      suggestions: form.suggestions.trim(),
      followUpRequested: form.followUpRequested,
    });

    setSubmittedRecord(record);
    handleReset();
  };

  return (
    <div className="d-flex flex-column gap-4">
      {/* Header Banner */}
      <div className={`page-hero-compact ${isInternal ? '' : 'external-accent'}`}>
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3">
          <div>
            <span className="badge bg-warning text-dark mb-2 fw-bold">
              {isInternal ? t.common.internal : t.common.external}
            </span>
            <h3 className="fw-bold mb-1">
              {isInternal ? t.forms.internalTitle : t.forms.externalTitle}
            </h3>
            <p className="mb-0 small opacity-75">
              {isInternal ? t.forms.internalSubtitle : t.forms.externalSubtitle}
            </p>
          </div>
          <Link
            to="/feedback"
            className="btn btn-outline-light btn-sm d-inline-flex align-items-center gap-2 align-self-start"
          >
            <FiArrowLeft /> {t.common.backToPortal}
          </Link>
        </div>
      </div>

      {error && (
        <div className="alert alert-danger d-flex align-items-center gap-2 mb-0">
          <FiAlertCircle size={18} />
          <span>{error}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="corp-card">
        <div className="corp-card-body p-4 d-flex flex-column gap-4">
          {/* Section 1: Respondent Details */}
          <section>
            <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 form-section-title">
              <span className="d-flex align-items-center gap-2">
                <FiUser /> {t.forms.secRespondent}
              </span>
              <div className="form-check form-switch mb-0">
                <input
                  className="form-check-input"
                  type="checkbox"
                  id={`anonToggle-${customerType}`}
                  checked={form.anonymous}
                  onChange={(e) => setForm((prev) => ({ ...prev, anonymous: e.target.checked }))}
                />
                <label
                  className="form-check-label small fw-semibold text-secondary"
                  htmlFor={`anonToggle-${customerType}`}
                >
                  {t.forms.submitAnon}
                </label>
              </div>
            </div>

            <div className="row g-3">
              {!form.anonymous && (
                <div className="col-md-6">
                  <label className="form-label">
                    {isInternal ? t.forms.employeeName : t.forms.fullName}{' '}
                    <span className="text-danger">*</span>
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    value={form.name}
                    onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                    placeholder={isInternal ? 'e.g. K. A. Nuwan Perera' : 'e.g. Ruwan Bandara'}
                    required={!form.anonymous}
                  />
                </div>
              )}

              {isInternal ? (
                <>
                  {!form.anonymous && (
                    <div className="col-md-6">
                      <label className="form-label">{t.forms.epfNumber}</label>
                      <input
                        type="text"
                        className="form-control"
                        value={form.epfOrCompany}
                        onChange={(e) => setForm((prev) => ({ ...prev, epfOrCompany: e.target.value }))}
                        placeholder="e.g. EPF-4182"
                      />
                    </div>
                  )}
                  <div className="col-md-6">
                    <label className="form-label">
                      {t.forms.department} <span className="text-danger">*</span>
                    </label>
                    <select
                      className="form-select"
                      value={form.source}
                      onChange={(e) => setForm((prev) => ({ ...prev, source: e.target.value }))}
                      required
                    >
                      {DEPARTMENTS.map((dept) => (
                        <option key={dept} value={dept}>
                          {dept}
                        </option>
                      ))}
                    </select>
                  </div>
                </>
              ) : (
                <>
                  <div className="col-md-6">
                    <label className="form-label">
                      {t.forms.stakeholderType} <span className="text-danger">*</span>
                    </label>
                    <select
                      className="form-select"
                      value={form.epfOrCompany}
                      onChange={(e) => setForm((prev) => ({ ...prev, epfOrCompany: e.target.value }))}
                      required
                    >
                      {STAKEHOLDER_TYPES.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">
                      {t.forms.organization} <span className="text-danger">*</span>
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      value={form.source}
                      onChange={(e) => setForm((prev) => ({ ...prev, source: e.target.value }))}
                      placeholder="e.g. Lanka Horizon Logistics (Pvt) Ltd"
                      required
                    />
                  </div>
                </>
              )}

              {!form.anonymous && (
                <>
                  <div className="col-md-3">
                    <label className="form-label">{t.forms.email}</label>
                    <input
                      type="email"
                      className="form-control"
                      value={form.email}
                      onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
                      placeholder={isInternal ? 'name@cpstl.lk' : 'name@company.lk'}
                    />
                  </div>
                  <div className="col-md-3">
                    <label className="form-label">{t.forms.phone}</label>
                    <input
                      type="tel"
                      className="form-control"
                      value={form.phone}
                      onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))}
                      placeholder="07X-XXXXXXX"
                    />
                  </div>
                </>
              )}
            </div>
          </section>

          {/* Section 2: Service Details */}
          <section>
            <div className="form-section-title">
              <FiTruck /> {t.forms.secService}
            </div>
            <div className="row g-3">
              <div className="col-md-6">
                <label className="form-label">
                  {t.forms.terminal} <span className="text-danger">*</span>
                </label>
                <select
                  className="form-select"
                  value={form.terminal}
                  onChange={(e) => setForm((prev) => ({ ...prev, terminal: e.target.value }))}
                  required
                >
                  {TERMINALS.map((term) => (
                    <option key={term} value={term}>
                      {term}
                    </option>
                  ))}
                </select>
              </div>
              <div className="col-md-6">
                <label className="form-label">
                  {t.forms.serviceType} <span className="text-danger">*</span>
                </label>
                <select
                  className="form-select"
                  value={form.serviceType}
                  onChange={(e) => setForm((prev) => ({ ...prev, serviceType: e.target.value }))}
                  required
                >
                  {SERVICE_TYPES.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>
              <div className="col-md-3">
                <label className="form-label">{t.forms.vehicleNo}</label>
                <input
                  type="text"
                  className="form-control"
                  value={form.vehicleNo}
                  onChange={(e) => setForm((prev) => ({ ...prev, vehicleNo: e.target.value }))}
                  placeholder="e.g. WP LB-4821"
                />
              </div>
              <div className="col-md-3">
                <label className="form-label">{t.forms.jobCardNo}</label>
                <input
                  type="text"
                  className="form-control"
                  value={form.jobCardNo}
                  onChange={(e) => setForm((prev) => ({ ...prev, jobCardNo: e.target.value }))}
                  placeholder="e.g. JC-2026-882"
                />
              </div>
              <div className="col-md-3">
                <label className="form-label">
                  {t.forms.serviceDate} <span className="text-danger">*</span>
                </label>
                <input
                  type="date"
                  className="form-control"
                  value={form.serviceDate}
                  max={today}
                  onChange={(e) => setForm((prev) => ({ ...prev, serviceDate: e.target.value }))}
                  required
                />
              </div>
              <div className="col-md-3">
                <label className="form-label">{t.forms.feedbackType}</label>
                <select
                  className="form-select"
                  value={form.feedbackType}
                  onChange={(e) => setForm((prev) => ({ ...prev, feedbackType: e.target.value }))}
                >
                  {FEEDBACK_TYPES.map((ft) => (
                    <option key={ft} value={ft}>
                      {ft}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </section>

          {/* Section 3: Performance Ratings */}
          <section>
            <div className="form-section-title">
              <FiStar /> {t.forms.secRatings} <span className="text-danger">*</span>
            </div>
            <div className="d-flex flex-column gap-2">
              {criteriaItems.map(({ key, label }) => (
                <div
                  className="rating-criteria-row"
                  key={key}
                  style={
                    key === 'overall'
                      ? { background: '#eef4fc', borderColor: '#bfdbfe' }
                      : undefined
                  }
                >
                  <div className={key === 'overall' ? 'fw-bold text-dark' : 'fw-medium text-dark'}>
                    {label}
                  </div>
                  <StarRatingInput
                    value={form.ratings[key]}
                    onChange={(val) => handleRatingChange(key, val)}
                    labels={t.ratingLabels}
                  />
                </div>
              ))}
            </div>

            {/* NPS + Recommend */}
            <div className="row g-3 mt-2 align-items-center">
              <div className="col-lg-8">
                <label className="form-label d-block mb-2">{t.forms.npsLabel}</label>
                <div className="d-flex flex-wrap gap-1">
                  {Array.from({ length: 11 }, (_, n) => {
                    const cls = n <= 6 ? 'low' : n <= 8 ? 'mid' : 'high';
                    return (
                      <button
                        key={n}
                        type="button"
                        className={`nps-btn ${form.nps === n ? `active ${cls}` : ''}`}
                        onClick={() => setForm((prev) => ({ ...prev, nps: n }))}
                      >
                        {n}
                      </button>
                    );
                  })}
                </div>
              </div>
              <div className="col-lg-4">
                <label className="form-label d-block mb-2">{t.forms.wouldRecommend}</label>
                <div className="d-flex gap-2">
                  <button
                    type="button"
                    className={`btn btn-sm px-4 ${
                      form.wouldRecommend ? 'btn-success' : 'btn-outline-secondary'
                    }`}
                    onClick={() => setForm((prev) => ({ ...prev, wouldRecommend: true }))}
                  >
                    {t.common.yes}
                  </button>
                  <button
                    type="button"
                    className={`btn btn-sm px-4 ${
                      !form.wouldRecommend ? 'btn-danger' : 'btn-outline-secondary'
                    }`}
                    onClick={() => setForm((prev) => ({ ...prev, wouldRecommend: false }))}
                  >
                    {t.common.no}
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* Section 4: Comments */}
          <section>
            <div className="form-section-title">
              <FiMessageSquare /> {t.forms.secComments}
            </div>
            <div className="row g-3">
              <div className="col-12">
                <label className="form-label">
                  {t.forms.comments} <span className="text-danger">*</span>
                </label>
                <textarea
                  className="form-control"
                  rows={4}
                  value={form.comments}
                  onChange={(e) => setForm((prev) => ({ ...prev, comments: e.target.value }))}
                  placeholder={t.forms.commentsPlaceholder}
                  required
                />
              </div>
              <div className="col-12">
                <label className="form-label">
                  {t.forms.suggestions}{' '}
                  <span className="text-muted fw-normal">({t.common.optional})</span>
                </label>
                <textarea
                  className="form-control"
                  rows={2}
                  value={form.suggestions}
                  onChange={(e) => setForm((prev) => ({ ...prev, suggestions: e.target.value }))}
                  placeholder={t.forms.suggestionsPlaceholder}
                />
              </div>
              <div className="col-12">
                <div className="form-check">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    id={`followUp-${customerType}`}
                    checked={form.followUpRequested}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, followUpRequested: e.target.checked }))
                    }
                  />
                  <label className="form-check-label small fw-semibold" htmlFor={`followUp-${customerType}`}>
                    {t.forms.followUpRequested}
                  </label>
                </div>
              </div>
            </div>
          </section>

          {/* Actions */}
          <div className="d-flex flex-wrap justify-content-end gap-2 pt-3 border-top">
            <button
              type="button"
              className="btn btn-cpstl-outline d-inline-flex align-items-center gap-2"
              onClick={handleReset}
            >
              <FiRotateCcw /> {t.common.reset}
            </button>
            <button
              type="submit"
              className={`btn ${
                isInternal ? 'btn-cpstl-primary' : 'btn-cpstl-crimson'
              } px-4 d-inline-flex align-items-center gap-2`}
            >
              <FiSend /> {t.common.submit}
            </button>
          </div>
        </div>
      </form>

      <SubmissionReceiptModal
        record={submittedRecord}
        onClose={() => setSubmittedRecord(null)}
      />
    </div>
  );
}
