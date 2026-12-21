import { useMemo, useState } from 'react';
import {
  FiPrinter,
  FiDownload,
  FiFileText,
  FiRefreshCw,
  FiCheckCircle,
} from 'react-icons/fi';
import { useLanguage } from '../context/LanguageContext';
import { useFeedback } from '../context/FeedbackContext';
import {
  calculateMetrics,
  exportFeedbackToCsv,
  exportToJson,
  formatDate,
} from '../utils/helpers';
import { TypeBadge, StatusBadge } from '../components/Badges';
import { StarRatingDisplay } from '../components/StarRating';

export default function ReportsPage() {
  const { t, lang } = useLanguage();
  const { feedbacks, resetToSampleData } = useFeedback();

  const [reportType, setReportType] = useState('executive');
  const [statusFilter, setStatusFilter] = useState('All');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [notice, setNotice] = useState('');

  const scopedRecords = useMemo(() => {
    return feedbacks.filter((item) => {
      if (reportType === 'internal' && item.type !== 'Internal') return false;
      if (reportType === 'external' && item.type !== 'External') return false;
      if (reportType === 'actionLog' && item.status === 'Resolved') return false;
      if (statusFilter !== 'All' && item.status !== statusFilter) return false;
      const d = item.serviceDate || item.createdAt?.slice(0, 10);
      if (dateFrom && d < dateFrom) return false;
      if (dateTo && d > dateTo) return false;
      return true;
    });
  }, [feedbacks, reportType, statusFilter, dateFrom, dateTo]);

  const metrics = useMemo(() => calculateMetrics(scopedRecords), [scopedRecords]);

  // Group by Department / Organization or Service Type
  const breakdownRows = useMemo(() => {
    const keyField = reportType === 'service' ? 'serviceType' : 'source';
    const map = {};
    scopedRecords.forEach((r) => {
      const k = r[keyField] || 'Other';
      if (!map[k]) map[k] = { name: k, count: 0, sum: 0, resolved: 0 };
      map[k].count += 1;
      map[k].sum += r.ratings?.overall || 0;
      if (r.status === 'Resolved') map[k].resolved += 1;
    });
    return Object.values(map)
      .map((x) => ({
        ...x,
        avg: x.sum / x.count,
        resolutionPct: (x.resolved / x.count) * 100,
      }))
      .sort((a, b) => b.count - a.count || b.avg - a.avg);
  }, [scopedRecords, reportType]);

  // Criteria averages for insights
  const criteriaAvgs = useMemo(() => {
    const keys = ['quality', 'timeliness', 'courtesy', 'technical', 'communication', 'safety'];
    if (!scopedRecords.length) return [];
    return keys
      .map((k) => ({
        key: k,
        label: t.forms.criteria[k],
        avg: scopedRecords.reduce((a, b) => a + (b.ratings?.[k] || 0), 0) / scopedRecords.length,
      }))
      .sort((a, b) => b.avg - a.avg);
  }, [scopedRecords, t]);

  const handleResetSample = () => {
    if (window.confirm(t.reports.resetConfirm)) {
      resetToSampleData();
      setNotice('Sample data restored.');
      setTimeout(() => setNotice(''), 2500);
    }
  };

  return (
    <div className="d-flex flex-column gap-4">
      {/* Header */}
      <div className="page-hero-compact no-print">
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3">
          <div>
            <h3 className="fw-bold mb-1">{t.reports.title}</h3>
            <p className="mb-0 small opacity-75">{t.reports.subtitle}</p>
          </div>
          <div className="d-flex flex-wrap gap-2">
            <button
              type="button"
              className="btn btn-cpstl-gold btn-sm d-inline-flex align-items-center gap-2"
              onClick={() => window.print()}
            >
              <FiPrinter /> {t.common.print}
            </button>
            <button
              type="button"
              className="btn btn-outline-light btn-sm d-inline-flex align-items-center gap-2"
              onClick={() =>
                exportFeedbackToCsv(
                  scopedRecords,
                  `cpstl-${reportType}-report-${new Date().toISOString().slice(0, 10)}.csv`
                )
              }
              disabled={scopedRecords.length === 0}
            >
              <FiDownload /> {t.common.exportCsv}
            </button>
            <button
              type="button"
              className="btn btn-outline-light btn-sm d-inline-flex align-items-center gap-2"
              onClick={() =>
                exportToJson(
                  {
                    reportTitle: t.reports.types[reportType],
                    generatedAt: new Date().toISOString(),
                    metrics,
                    records: scopedRecords,
                  },
                  `cpstl-${reportType}-report.json`
                )
              }
              disabled={scopedRecords.length === 0}
            >
              <FiFileText /> {t.common.exportJson}
            </button>
          </div>
        </div>
      </div>

      {notice && (
        <div className="alert alert-success py-2 px-3 small mb-0 d-flex align-items-center gap-2 no-print">
          <FiCheckCircle /> {notice}
        </div>
      )}

      {/* Report Configuration */}
      <div className="corp-card no-print">
        <div className="corp-card-header">
          <h6 className="fw-bold mb-0" style={{ color: 'var(--cpstl-navy)' }}>
            {t.reports.configTitle}
          </h6>
          <button
            type="button"
            className="btn btn-outline-secondary btn-sm d-inline-flex align-items-center gap-1"
            onClick={handleResetSample}
          >
            <FiRefreshCw size={13} /> {t.reports.resetSeed}
          </button>
        </div>
        <div className="corp-card-body">
          <div className="row g-3">
            <div className="col-md-4">
              <label className="form-label">{t.reports.reportType}</label>
              <select
                className="form-select"
                value={reportType}
                onChange={(e) => setReportType(e.target.value)}
              >
                {Object.entries(t.reports.types).map(([key, label]) => (
                  <option key={key} value={key}>
                    {label}
                  </option>
                ))}
              </select>
            </div>
            <div className="col-md-2">
              <label className="form-label">{t.common.status}</label>
              <select
                className="form-select"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="All">{t.common.all}</option>
                <option value="Open">{t.common.open}</option>
                <option value="In Review">{t.common.inReview}</option>
                <option value="Resolved">{t.common.resolved}</option>
              </select>
            </div>
            <div className="col-md-3">
              <label className="form-label">From Date</label>
              <input
                type="date"
                className="form-control"
                value={dateFrom}
                onChange={(e) => setDateFrom(e.target.value)}
              />
            </div>
            <div className="col-md-3">
              <label className="form-label">To Date</label>
              <input
                type="date"
                className="form-control"
                value={dateTo}
                onChange={(e) => setDateTo(e.target.value)}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Printable Report Sheet */}
      <article className="corp-card print-report-sheet">
        <div className="corp-card-body p-4 p-md-5">
          {/* Corporate Letterhead */}
          <div
            className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 pb-4 mb-4"
            style={{ borderBottom: '3px solid var(--cpstl-navy)' }}
          >
            <div className="d-flex align-items-center gap-3">
              <img
                src="/cpstl-logo.svg"
                alt="CPSTL Logo"
                style={{ width: 64, height: 64, borderRadius: 12 }}
              />
              <div>
                <div className="small fw-bold text-uppercase" style={{ color: 'var(--cpstl-crimson)' }}>
                  {t.orgFullName}
                </div>
                <h4 className="fw-bold mb-0" style={{ color: 'var(--cpstl-navy)' }}>
                  {t.reports.types[reportType]}
                </h4>
                <div className="small text-muted">{t.systemTitle}</div>
              </div>
            </div>
            <div className="small text-md-end text-muted">
              <div>
                <strong>{t.reports.generatedOn}:</strong>{' '}
                {new Date().toLocaleDateString(lang === 'si' ? 'si-LK' : 'en-GB', {
                  year: 'numeric',
                  month: 'long',
                  day: '2-digit',
                })}
              </div>
              <div>
                <strong>{t.reports.preparedBy}:</strong> {t.reports.preparedByVal}
              </div>
              <div>
                <strong>Records Included:</strong> {scopedRecords.length}
              </div>
            </div>
          </div>

          {/* Summary KPI Grid */}
          <section className="mb-4">
            <h6 className="fw-bold text-uppercase mb-3" style={{ color: 'var(--cpstl-navy)' }}>
              {t.reports.summaryMetrics}
            </h6>
            <div className="row g-3">
              {[
                { label: t.dashboard.kpiTotal, value: metrics.total },
                { label: t.dashboard.kpiAvg, value: `${metrics.avgOverall.toFixed(2)} / 5.0` },
                { label: t.dashboard.kpiPositive, value: `${metrics.positiveRate.toFixed(1)}%` },
                { label: t.dashboard.kpiNps, value: `${metrics.avgNps.toFixed(1)} / 10` },
                { label: t.home.kpiResolution, value: `${metrics.resolutionRate.toFixed(1)}%` },
                { label: t.dashboard.kpiPending, value: metrics.openCount + metrics.inReviewCount },
              ].map((stat) => (
                <div className="col-6 col-md-4 col-lg-2" key={stat.label}>
                  <div className="p-3 rounded-3 border bg-light text-center h-100">
                    <div className="fw-bold fs-5" style={{ color: 'var(--cpstl-navy)' }}>
                      {stat.value}
                    </div>
                    <div className="text-muted" style={{ fontSize: '0.73rem' }}>
                      {stat.label}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Key Insights */}
          {criteriaAvgs.length > 0 && (
            <section className="mb-4">
              <h6 className="fw-bold text-uppercase mb-3" style={{ color: 'var(--cpstl-navy)' }}>
                {t.reports.keyInsights}
              </h6>
              <div className="row g-3">
                <div className="col-md-6">
                  <div className="p-3 rounded-3 border h-100" style={{ background: '#f0fdf9' }}>
                    <div className="small fw-bold text-success text-uppercase mb-2">
                      Top Performing Strengths
                    </div>
                    {criteriaAvgs.slice(0, 3).map((c) => (
                      <div key={c.key} className="d-flex justify-content-between small py-1">
                        <span>{c.label}</span>
                        <strong className="text-success">{c.avg.toFixed(2)} / 5.0</strong>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="p-3 rounded-3 border h-100" style={{ background: '#fffaf0' }}>
                    <div className="small fw-bold text-warning-emphasis text-uppercase mb-2">
                      Priority Improvement Areas
                    </div>
                    {criteriaAvgs
                      .slice(-3)
                      .reverse()
                      .map((c) => (
                        <div key={c.key} className="d-flex justify-content-between small py-1">
                          <span>{c.label}</span>
                          <strong className="text-warning-emphasis">{c.avg.toFixed(2)} / 5.0</strong>
                        </div>
                      ))}
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* Breakdown Table */}
          <section className="mb-4">
            <h6 className="fw-bold text-uppercase mb-3" style={{ color: 'var(--cpstl-navy)' }}>
              {reportType === 'service'
                ? t.dashboard.serviceTableTitle
                : t.reports.deptBreakdown}
            </h6>
            <div className="table-responsive border rounded-3">
              <table className="table corp-table mb-0">
                <thead>
                  <tr>
                    <th>{reportType === 'service' ? t.forms.serviceType : t.history.colSource}</th>
                    <th className="text-center">{t.dashboard.volume}</th>
                    <th className="text-center">{t.dashboard.avgRating}</th>
                    <th className="text-center">{t.home.kpiResolution}</th>
                  </tr>
                </thead>
                <tbody>
                  {breakdownRows.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="text-center text-muted py-4">
                        {t.common.noData}
                      </td>
                    </tr>
                  ) : (
                    breakdownRows.map((row) => (
                      <tr key={row.name}>
                        <td className="fw-semibold text-dark">{row.name}</td>
                        <td className="text-center">{row.count}</td>
                        <td className="text-center">
                          <StarRatingDisplay value={row.avg} size="0.8rem" />
                        </td>
                        <td className="text-center fw-semibold">{row.resolutionPct.toFixed(0)}%</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </section>

          {/* Included Records Table */}
          <section>
            <h6 className="fw-bold text-uppercase mb-3" style={{ color: 'var(--cpstl-navy)' }}>
              {t.reports.detailedTable}
            </h6>
            <div className="table-responsive border rounded-3">
              <table className="table corp-table mb-0">
                <thead>
                  <tr>
                    <th>{t.history.colRef}</th>
                    <th>{t.history.colDate}</th>
                    <th>{t.history.colType}</th>
                    <th>{t.history.colSource}</th>
                    <th>{t.forms.serviceType}</th>
                    <th>{t.history.colRating}</th>
                    <th>{t.history.colStatus}</th>
                  </tr>
                </thead>
                <tbody>
                  {scopedRecords.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="text-center text-muted py-4">
                        {t.common.noData}
                      </td>
                    </tr>
                  ) : (
                    scopedRecords.map((r) => (
                      <tr key={r.id}>
                        <td className="font-monospace fw-semibold text-primary text-nowrap">{r.id}</td>
                        <td className="text-nowrap">{formatDate(r.serviceDate || r.createdAt, lang)}</td>
                        <td>
                          <TypeBadge type={r.type} />
                        </td>
                        <td>{r.source}</td>
                        <td>{r.serviceType}</td>
                        <td className="fw-bold">{(r.ratings?.overall || 0).toFixed(1)} ★</td>
                        <td>
                          <StatusBadge status={r.status} />
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </article>
    </div>
  );
}
