import { useMemo, useState } from 'react';
import {
  FiSearch,
  FiDownload,
  FiEye,
  FiTrash2,
  FiRotateCcw,
  FiCheckCircle,
  FiFilter,
} from 'react-icons/fi';
import { useLanguage } from '../context/LanguageContext';
import { useFeedback } from '../context/FeedbackContext';
import { TypeBadge, StatusBadge } from '../components/Badges';
import { StarRatingDisplay } from '../components/StarRating';
import FeedbackDetailModal from '../components/FeedbackDetailModal';
import { exportFeedbackToCsv, formatDate } from '../utils/helpers';
import { TERMINALS } from '../data/seedFeedback';

export default function FeedbackHistoryPage() {
  const { t, lang } = useLanguage();
  const { feedbacks, updateFeedbackStatus, deleteFeedback } = useFeedback();

  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [ratingFilter, setRatingFilter] = useState('All');
  const [terminalFilter, setTerminalFilter] = useState('All');
  const [sortBy, setSortBy] = useState('newest');
  const [page, setPage] = useState(1);
  const [selectedRecord, setSelectedRecord] = useState(null);
  const [toast, setToast] = useState('');

  const pageSize = 8;

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = feedbacks.filter((item) => {
      if (typeFilter !== 'All' && item.type !== typeFilter) return false;
      if (statusFilter !== 'All' && item.status !== statusFilter) return false;
      if (terminalFilter !== 'All' && item.terminal !== terminalFilter) return false;
      if (ratingFilter === '5' && item.ratings?.overall !== 5) return false;
      if (ratingFilter === '4' && item.ratings?.overall !== 4) return false;
      if (ratingFilter === '3' && item.ratings?.overall !== 3) return false;
      if (ratingFilter === 'low' && (item.ratings?.overall || 0) > 2) return false;

      if (q) {
        const hay = [
          item.id,
          item.name,
          item.source,
          item.epfOrCompany,
          item.vehicleNo,
          item.serviceType,
          item.terminal,
          item.comments,
        ]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'newest') {
        return new Date(b.serviceDate || b.createdAt) - new Date(a.serviceDate || a.createdAt);
      }
      if (sortBy === 'oldest') {
        return new Date(a.serviceDate || a.createdAt) - new Date(b.serviceDate || b.createdAt);
      }
      if (sortBy === 'high') {
        return (b.ratings?.overall || 0) - (a.ratings?.overall || 0);
      }
      if (sortBy === 'low') {
        return (a.ratings?.overall || 0) - (b.ratings?.overall || 0);
      }
      return 0;
    });
  }, [feedbacks, search, typeFilter, statusFilter, ratingFilter, terminalFilter, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const paginated = filtered.slice((safePage - 1) * pageSize, safePage * pageSize);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2600);
  };

  const clearFilters = () => {
    setSearch('');
    setTypeFilter('All');
    setStatusFilter('All');
    setRatingFilter('All');
    setTerminalFilter('All');
    setSortBy('newest');
    setPage(1);
  };

  const handleExport = () => {
    exportFeedbackToCsv(filtered, `cpstl-feedback-history-${new Date().toISOString().slice(0, 10)}.csv`);
    showToast(t.history.exportSuccess);
  };

  const handleDelete = (id) => {
    if (window.confirm(t.history.deleteConfirm)) {
      deleteFeedback(id);
    }
  };

  return (
    <div className="d-flex flex-column gap-4">
      {/* Header */}
      <div className="page-hero-compact">
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3">
          <div>
            <h3 className="fw-bold mb-1">{t.history.title}</h3>
            <p className="mb-0 small opacity-75">{t.history.subtitle}</p>
          </div>
          <button
            type="button"
            className="btn btn-cpstl-gold btn-sm d-inline-flex align-items-center gap-2 align-self-start"
            onClick={handleExport}
            disabled={filtered.length === 0}
          >
            <FiDownload /> {t.common.exportCsv}
          </button>
        </div>
      </div>

      {toast && (
        <div className="alert alert-success py-2 px-3 small mb-0 d-flex align-items-center gap-2">
          <FiCheckCircle /> {toast}
        </div>
      )}

      {/* Filter Bar */}
      <div className="corp-card">
        <div className="corp-card-body">
          <div className="d-flex align-items-center justify-content-between flex-wrap gap-2 mb-3">
            <span className="small fw-bold text-uppercase text-muted d-flex align-items-center gap-2">
              <FiFilter /> {t.common.filter}
            </span>
            <button
              type="button"
              className="btn btn-link btn-sm text-decoration-none p-0 d-inline-flex align-items-center gap-1"
              onClick={clearFilters}
            >
              <FiRotateCcw size={13} /> {t.common.clearFilters}
            </button>
          </div>

          <div className="row g-2">
            <div className="col-lg-4 col-md-6">
              <div className="input-group">
                <span className="input-group-text bg-white">
                  <FiSearch className="text-muted" />
                </span>
                <input
                  type="text"
                  className="form-control"
                  placeholder={t.history.searchPlaceholder}
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setPage(1);
                  }}
                />
              </div>
            </div>

            <div className="col-lg-2 col-md-3 col-6">
              <select
                className="form-select"
                value={typeFilter}
                onChange={(e) => {
                  setTypeFilter(e.target.value);
                  setPage(1);
                }}
              >
                <option value="All">{t.history.customerType}: {t.common.all}</option>
                <option value="Internal">{t.common.internal}</option>
                <option value="External">{t.common.external}</option>
              </select>
            </div>

            <div className="col-lg-2 col-md-3 col-6">
              <select
                className="form-select"
                value={statusFilter}
                onChange={(e) => {
                  setStatusFilter(e.target.value);
                  setPage(1);
                }}
              >
                <option value="All">{t.common.status}: {t.common.all}</option>
                <option value="Open">{t.common.open}</option>
                <option value="In Review">{t.common.inReview}</option>
                <option value="Resolved">{t.common.resolved}</option>
              </select>
            </div>

            <div className="col-lg-2 col-md-6 col-6">
              <select
                className="form-select"
                value={ratingFilter}
                onChange={(e) => {
                  setRatingFilter(e.target.value);
                  setPage(1);
                }}
              >
                <option value="All">{t.history.minRating}: {t.common.all}</option>
                <option value="5">5 ★</option>
                <option value="4">4 ★</option>
                <option value="3">3 ★</option>
                <option value="low">1–2 ★</option>
              </select>
            </div>

            <div className="col-lg-2 col-md-6 col-6">
              <select
                className="form-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="newest">{t.history.sortNewest}</option>
                <option value="oldest">{t.history.sortOldest}</option>
                <option value="high">{t.history.sortHigh}</option>
                <option value="low">{t.history.sortLow}</option>
              </select>
            </div>

            <div className="col-12 mt-2">
              <select
                className="form-select form-select-sm"
                style={{ maxWidth: '340px' }}
                value={terminalFilter}
                onChange={(e) => {
                  setTerminalFilter(e.target.value);
                  setPage(1);
                }}
              >
                <option value="All">{t.common.location}: {t.common.all}</option>
                {TERMINALS.map((term) => (
                  <option key={term} value={term}>
                    {term}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="corp-card">
        <div className="corp-card-header">
          <div className="small text-muted fw-semibold">
            {t.history.showing}{' '}
            <strong className="text-dark">
              {filtered.length === 0 ? 0 : (safePage - 1) * pageSize + 1}–
              {Math.min(safePage * pageSize, filtered.length)}
            </strong>{' '}
            {t.history.of} <strong className="text-dark">{filtered.length}</strong>{' '}
            {t.history.records}
          </div>
        </div>

        <div className="table-responsive">
          <table className="table corp-table align-middle">
            <thead>
              <tr>
                <th>{t.history.colRef}</th>
                <th>{t.history.colDate}</th>
                <th>{t.history.colType}</th>
                <th>{t.history.colSource}</th>
                <th>{t.history.colService}</th>
                <th>{t.history.colRating}</th>
                <th>{t.history.colStatus}</th>
                <th className="text-end">{t.history.colAction}</th>
              </tr>
            </thead>
            <tbody>
              {paginated.length === 0 ? (
                <tr>
                  <td colSpan={8} className="text-center py-5 text-muted">
                    {t.common.noData}
                  </td>
                </tr>
              ) : (
                paginated.map((item) => (
                  <tr key={item.id}>
                    <td className="font-monospace fw-semibold text-primary text-nowrap">{item.id}</td>
                    <td className="text-nowrap text-muted">
                      {formatDate(item.serviceDate || item.createdAt, lang)}
                    </td>
                    <td>
                      <TypeBadge type={item.type} />
                    </td>
                    <td>
                      <div className="fw-semibold text-dark">{item.source}</div>
                      <div className="small text-muted">
                        {item.anonymous ? t.common.anonymous : item.name}
                      </div>
                    </td>
                    <td>
                      <div>{item.serviceType}</div>
                      <div className="small text-muted">
                        {item.vehicleNo || '—'} · {item.terminal.split('–')[0].trim()}
                      </div>
                    </td>
                    <td className="text-nowrap">
                      <StarRatingDisplay value={item.ratings?.overall || 0} size="0.82rem" />
                    </td>
                    <td>
                      <StatusBadge status={item.status} />
                    </td>
                    <td className="text-end text-nowrap">
                      <button
                        type="button"
                        className="btn btn-sm btn-outline-primary me-1"
                        title={t.common.viewDetails}
                        onClick={() => setSelectedRecord(item)}
                      >
                        <FiEye />
                      </button>
                      <button
                        type="button"
                        className="btn btn-sm btn-outline-danger"
                        title={t.common.delete}
                        onClick={() => handleDelete(item.id)}
                      >
                        <FiTrash2 />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="d-flex justify-content-between align-items-center p-3 border-top bg-light flex-wrap gap-2">
            <div className="small text-muted">
              Page {safePage} of {totalPages}
            </div>
            <div className="btn-group btn-group-sm">
              <button
                type="button"
                className="btn btn-outline-secondary"
                disabled={safePage <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
              >
                Prev
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((pNum) => (
                <button
                  key={pNum}
                  type="button"
                  className={`btn ${
                    pNum === safePage ? 'btn-primary' : 'btn-outline-secondary'
                  }`}
                  onClick={() => setPage(pNum)}
                >
                  {pNum}
                </button>
              ))}
              <button
                type="button"
                className="btn btn-outline-secondary"
                disabled={safePage >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>

      <FeedbackDetailModal
        record={selectedRecord}
        onClose={() => setSelectedRecord(null)}
        onUpdateStatus={(id, status, note) => {
          updateFeedbackStatus(id, status, note);
          setSelectedRecord((prev) =>
            prev ? { ...prev, status, resolutionNote: note } : null
          );
          showToast(t.history.statusUpdated);
        }}
        onDelete={(id) => {
          deleteFeedback(id);
        }}
      />
    </div>
  );
}
