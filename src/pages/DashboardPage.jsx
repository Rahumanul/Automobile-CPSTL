import { useMemo, useState } from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import {
  FiMessageSquare,
  FiStar,
  FiThumbsUp,
  FiTrendingUp,
  FiAlertTriangle,
  FiEye,
} from 'react-icons/fi';
import { useLanguage } from '../context/LanguageContext';
import { useFeedback } from '../context/FeedbackContext';
import { calculateMetrics, formatDate } from '../utils/helpers';
import { TypeBadge, StatusBadge } from '../components/Badges';
import { StarRatingDisplay } from '../components/StarRating';
import FeedbackDetailModal from '../components/FeedbackDetailModal';
import { TERMINALS } from '../data/seedFeedback';

const COLORS = {
  navy: '#0b2545',
  crimson: '#b81d24',
  gold: '#d99b26',
  teal: '#0f766e',
  blue: '#1d4ed8',
  amber: '#d97706',
  red: '#dc2626',
};

export default function DashboardPage() {
  const { t, lang } = useLanguage();
  const { feedbacks, updateFeedbackStatus, deleteFeedback } = useFeedback();

  const [typeFilter, setTypeFilter] = useState('All');
  const [period, setPeriod] = useState('all');
  const [terminalFilter, setTerminalFilter] = useState('All');
  const [selectedRecord, setSelectedRecord] = useState(null);

  const filtered = useMemo(() => {
    const now = new Date('2026-12-21T23:59:59Z');
    return feedbacks.filter((item) => {
      if (typeFilter !== 'All' && item.type !== typeFilter) return false;
      if (terminalFilter !== 'All' && item.terminal !== terminalFilter) return false;
      if (period !== 'all') {
        const d = new Date(item.serviceDate || item.createdAt);
        const diffDays = (now - d) / (1000 * 60 * 60 * 24);
        if (period === '30' && diffDays > 30) return false;
        if (period === '90' && diffDays > 90) return false;
      }
      return true;
    });
  }, [feedbacks, typeFilter, period, terminalFilter]);

  const metrics = useMemo(() => calculateMetrics(filtered), [filtered]);

  // Monthly Trend Data
  const trendData = useMemo(() => {
    const map = {};
    filtered.forEach((item) => {
      const d = new Date(item.serviceDate || item.createdAt);
      if (Number.isNaN(d.getTime())) return;
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
      if (!map[key]) {
        map[key] = {
          key,
          month: d.toLocaleDateString('en-US', { month: 'short', year: '2-digit' }),
          sum: 0,
          count: 0,
        };
      }
      map[key].sum += item.ratings?.overall || 0;
      map[key].count += 1;
    });
    return Object.values(map)
      .sort((a, b) => a.key.localeCompare(b.key))
      .map((m) => ({
        month: m.month,
        avg: Number((m.sum / m.count).toFixed(2)),
        count: m.count,
      }));
  }, [filtered]);

  // Rating Distribution
  const distData = useMemo(() => {
    const counts = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    filtered.forEach((item) => {
      const r = Math.round(item.ratings?.overall || 0);
      if (counts[r] !== undefined) counts[r] += 1;
    });
    return [
      { label: '5 ★', count: counts[5], fill: '#0f766e' },
      { label: '4 ★', count: counts[4], fill: '#1d4ed8' },
      { label: '3 ★', count: counts[3], fill: '#d99b26' },
      { label: '2 ★', count: counts[2], fill: '#ea580c' },
      { label: '1 ★', count: counts[1], fill: '#b81d24' },
    ];
  }, [filtered]);

  // Internal vs External Criteria Comparison
  const compareData = useMemo(() => {
    const criteria = [
      { key: 'quality', name: 'Quality' },
      { key: 'timeliness', name: 'Timeliness' },
      { key: 'courtesy', name: 'Courtesy' },
      { key: 'technical', name: 'Technical' },
      { key: 'communication', name: 'Comm.' },
      { key: 'safety', name: 'Safety' },
    ];
    const internals = filtered.filter((r) => r.type === 'Internal');
    const externals = filtered.filter((r) => r.type === 'External');

    const avgFor = (arr, key) => {
      if (!arr.length) return 0;
      const sum = arr.reduce((a, b) => a + (b.ratings?.[key] || 0), 0);
      return Number((sum / arr.length).toFixed(2));
    };

    return criteria.map((c) => ({
      name: c.name,
      Internal: avgFor(internals, c.key),
      External: avgFor(externals, c.key),
    }));
  }, [filtered]);

  // Type Mix Pie
  const mixData = [
    { name: t.common.internal, value: metrics.internalCount, color: COLORS.navy },
    { name: t.common.external, value: metrics.externalCount, color: COLORS.crimson },
  ].filter((d) => d.value > 0);

  // Status Pie
  const statusData = [
    { name: t.common.resolved, value: metrics.resolvedCount, color: COLORS.teal },
    { name: t.common.inReview, value: metrics.inReviewCount, color: COLORS.blue },
    { name: t.common.open, value: metrics.openCount, color: COLORS.gold },
  ].filter((d) => d.value > 0);

  // Service Breakdown
  const serviceBreakdown = useMemo(() => {
    const map = {};
    filtered.forEach((item) => {
      const s = item.serviceType || 'Other';
      if (!map[s]) map[s] = { service: s, sum: 0, count: 0 };
      map[s].sum += item.ratings?.overall || 0;
      map[s].count += 1;
    });
    return Object.values(map)
      .map((x) => ({ ...x, avg: x.sum / x.count }))
      .sort((a, b) => b.avg - a.avg);
  }, [filtered]);

  // Low rating attention alerts
  const alerts = useMemo(
    () => filtered.filter((r) => (r.ratings?.overall || 0) <= 3).slice(0, 6),
    [filtered]
  );

  return (
    <div className="d-flex flex-column gap-4">
      {/* Header + Filter Controls */}
      <div className="page-hero-compact">
        <div className="d-flex flex-column flex-xl-row justify-content-between align-items-xl-center gap-3">
          <div>
            <h3 className="fw-bold mb-1">{t.dashboard.title}</h3>
            <p className="mb-0 small opacity-75">{t.dashboard.subtitle}</p>
          </div>
          <div className="d-flex flex-wrap gap-2">
            <select
              className="form-select form-select-sm bg-white"
              style={{ width: 'auto' }}
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
            >
              <option value="All">{t.history.customerType}: {t.common.all}</option>
              <option value="Internal">{t.common.internal}</option>
              <option value="External">{t.common.external}</option>
            </select>
            <select
              className="form-select form-select-sm bg-white"
              style={{ width: 'auto' }}
              value={period}
              onChange={(e) => setPeriod(e.target.value)}
            >
              <option value="all">{t.dashboard.periodAll}</option>
              <option value="90">{t.dashboard.period90}</option>
              <option value="30">{t.dashboard.period30}</option>
            </select>
            <select
              className="form-select form-select-sm bg-white"
              style={{ width: 'auto', maxWidth: '240px' }}
              value={terminalFilter}
              onChange={(e) => setTerminalFilter(e.target.value)}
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

      {/* KPI Row */}
      <div className="row g-3">
        <div className="col-sm-6 col-xl">
          <div className="kpi-card" style={{ '--kpi-accent': '#0b2545' }}>
            <div className="d-flex justify-content-between align-items-start">
              <div>
                <div className="kpi-label">{t.dashboard.kpiTotal}</div>
                <div className="kpi-value">{metrics.total}</div>
                <div className="small text-muted mt-1">
                  {metrics.internalCount} INT · {metrics.externalCount} EXT
                </div>
              </div>
              <div className="kpi-icon-wrap" style={{ background: '#e6f0fc', color: '#0b2545' }}>
                <FiMessageSquare />
              </div>
            </div>
          </div>
        </div>

        <div className="col-sm-6 col-xl">
          <div className="kpi-card" style={{ '--kpi-accent': '#d99b26' }}>
            <div className="d-flex justify-content-between align-items-start">
              <div>
                <div className="kpi-label">{t.dashboard.kpiAvg}</div>
                <div className="kpi-value">
                  {metrics.avgOverall.toFixed(2)}
                  <span className="fs-6 text-muted fw-normal"> /5</span>
                </div>
                <div className="mt-1">
                  <StarRatingDisplay value={metrics.avgOverall} showNumber={false} size="0.8rem" />
                </div>
              </div>
              <div className="kpi-icon-wrap" style={{ background: '#fdf4df', color: '#b45309' }}>
                <FiStar />
              </div>
            </div>
          </div>
        </div>

        <div className="col-sm-6 col-xl">
          <div className="kpi-card" style={{ '--kpi-accent': '#0f766e' }}>
            <div className="d-flex justify-content-between align-items-start">
              <div>
                <div className="kpi-label">{t.dashboard.kpiPositive}</div>
                <div className="kpi-value">{metrics.positiveRate.toFixed(1)}%</div>
                <div className="small text-muted mt-1">{metrics.positiveCount} {t.common.responses}</div>
              </div>
              <div className="kpi-icon-wrap" style={{ background: '#e6f6f4', color: '#0f766e' }}>
                <FiThumbsUp />
              </div>
            </div>
          </div>
        </div>

        <div className="col-sm-6 col-xl">
          <div className="kpi-card" style={{ '--kpi-accent': '#1d4ed8' }}>
            <div className="d-flex justify-content-between align-items-start">
              <div>
                <div className="kpi-label">{t.dashboard.kpiNps}</div>
                <div className="kpi-value">
                  {metrics.avgNps.toFixed(1)}
                  <span className="fs-6 text-muted fw-normal"> /10</span>
                </div>
                <div className="small text-muted mt-1">{metrics.resolutionRate.toFixed(0)}% {t.common.resolved}</div>
              </div>
              <div className="kpi-icon-wrap" style={{ background: '#eaf1ff', color: '#1d4ed8' }}>
                <FiTrendingUp />
              </div>
            </div>
          </div>
        </div>

        <div className="col-sm-6 col-xl">
          <div className="kpi-card" style={{ '--kpi-accent': '#b81d24' }}>
            <div className="d-flex justify-content-between align-items-start">
              <div>
                <div className="kpi-label">{t.dashboard.kpiPending}</div>
                <div className="kpi-value">{metrics.openCount + metrics.inReviewCount}</div>
                <div className="small text-muted mt-1">
                  {metrics.openCount} {t.common.open} · {metrics.inReviewCount} {t.common.inReview}
                </div>
              </div>
              <div className="kpi-icon-wrap" style={{ background: '#fcebec', color: '#b81d24' }}>
                <FiAlertTriangle />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Charts Row 1 */}
      <div className="row g-3">
        <div className="col-lg-8">
          <div className="corp-card h-100">
            <div className="corp-card-header">
              <h6 className="fw-bold mb-0" style={{ color: 'var(--cpstl-navy)' }}>
                {t.dashboard.chartTrendTitle}
              </h6>
            </div>
            <div className="corp-card-body" style={{ height: 310 }}>
              {trendData.length === 0 ? (
                <div className="h-100 d-flex align-items-center justify-content-center text-muted small">
                  {t.common.noData}
                </div>
              ) : (
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={trendData} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
                    <defs>
                      <linearGradient id="csatFill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#0b2545" stopOpacity={0.28} />
                        <stop offset="95%" stopColor="#0b2545" stopOpacity={0.02} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="month" fontSize={12} />
                    <YAxis domain={[0, 5]} ticks={[0, 1, 2, 3, 4, 5]} fontSize={12} />
                    <Tooltip />
                    <Legend />
                    <Area
                      type="monotone"
                      dataKey="avg"
                      name={t.dashboard.avgRating}
                      stroke="#0b2545"
                      strokeWidth={3}
                      fill="url(#csatFill)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              )}
            </div>
          </div>
        </div>

        <div className="col-lg-4">
          <div className="corp-card h-100">
            <div className="corp-card-header">
              <h6 className="fw-bold mb-0" style={{ color: 'var(--cpstl-navy)' }}>
                {t.dashboard.chartDistTitle}
              </h6>
            </div>
            <div className="corp-card-body" style={{ height: 310 }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={distData} layout="vertical" margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" horizontal={false} />
                  <XAxis type="number" allowDecimals={false} fontSize={12} />
                  <YAxis dataKey="label" type="category" fontSize={12} width={45} />
                  <Tooltip />
                  <Bar dataKey="count" name={t.dashboard.volume} radius={[0, 6, 6, 0]}>
                    {distData.map((entry) => (
                      <Cell key={entry.label} fill={entry.fill} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>

      {/* Charts Row 2 */}
      <div className="row g-3">
        <div className="col-lg-6">
          <div className="corp-card h-100">
            <div className="corp-card-header">
              <h6 className="fw-bold mb-0" style={{ color: 'var(--cpstl-navy)' }}>
                {t.dashboard.chartCompareTitle}
              </h6>
            </div>
            <div className="corp-card-body" style={{ height: 300 }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={compareData} margin={{ top: 10, right: 15, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="name" fontSize={11} />
                  <YAxis domain={[0, 5]} ticks={[0, 1, 2, 3, 4, 5]} fontSize={12} />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="Internal" name={t.common.internal} fill={COLORS.navy} radius={[5, 5, 0, 0]} />
                  <Bar dataKey="External" name={t.common.external} fill={COLORS.crimson} radius={[5, 5, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className="col-md-6 col-lg-3">
          <div className="corp-card h-100">
            <div className="corp-card-header">
              <h6 className="fw-bold mb-0" style={{ color: 'var(--cpstl-navy)' }}>
                {t.dashboard.chartMixTitle}
              </h6>
            </div>
            <div className="corp-card-body" style={{ height: 300 }}>
              {mixData.length === 0 ? (
                <div className="h-100 d-flex align-items-center justify-content-center text-muted small">
                  {t.common.noData}
                </div>
              ) : (
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={mixData}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="45%"
                      innerRadius={52}
                      outerRadius={80}
                      paddingAngle={3}
                    >
                      {mixData.map((entry) => (
                        <Cell key={entry.name} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend verticalAlign="bottom" />
                  </PieChart>
                </ResponsiveContainer>
              )}
            </div>
          </div>
        </div>

        <div className="col-md-6 col-lg-3">
          <div className="corp-card h-100">
            <div className="corp-card-header">
              <h6 className="fw-bold mb-0" style={{ color: 'var(--cpstl-navy)' }}>
                {t.dashboard.chartStatusTitle}
              </h6>
            </div>
            <div className="corp-card-body" style={{ height: 300 }}>
              {statusData.length === 0 ? (
                <div className="h-100 d-flex align-items-center justify-content-center text-muted small">
                  {t.common.noData}
                </div>
              ) : (
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={statusData}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="45%"
                      innerRadius={52}
                      outerRadius={80}
                      paddingAngle={3}
                    >
                      {statusData.map((entry) => (
                        <Cell key={entry.name} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend verticalAlign="bottom" />
                  </PieChart>
                </ResponsiveContainer>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Row 3: Service Category Table + Alerts */}
      <div className="row g-3">
        <div className="col-lg-6">
          <div className="corp-card h-100">
            <div className="corp-card-header">
              <h6 className="fw-bold mb-0" style={{ color: 'var(--cpstl-navy)' }}>
                {t.dashboard.serviceTableTitle}
              </h6>
            </div>
            <div className="corp-card-body d-flex flex-column gap-3">
              {serviceBreakdown.length === 0 ? (
                <div className="text-muted small text-center py-4">{t.common.noData}</div>
              ) : (
                serviceBreakdown.map((item) => {
                  const color =
                    item.avg >= 4.2 ? '#0f766e' : item.avg >= 3.5 ? '#1d4ed8' : '#b81d24';
                  return (
                    <div key={item.service}>
                      <div className="d-flex justify-content-between align-items-center small mb-1">
                        <span className="fw-semibold text-dark">{item.service}</span>
                        <span className="text-muted">
                          <strong className="text-dark">{item.avg.toFixed(2)}</strong>/5 · {item.count}{' '}
                          {t.common.responses}
                        </span>
                      </div>
                      <div className="rating-progress">
                        <div
                          className="rating-progress-bar"
                          style={{ width: `${(item.avg / 5) * 100}%`, background: color }}
                        />
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>

        <div className="col-lg-6">
          <div className="corp-card h-100">
            <div className="corp-card-header">
              <h6 className="fw-bold mb-0 d-flex align-items-center gap-2" style={{ color: '#9e1a21' }}>
                <FiAlertTriangle /> {t.dashboard.alertsTitle}
              </h6>
              <span className="badge bg-danger-subtle text-danger rounded-pill">{alerts.length}</span>
            </div>
            <div className="corp-card-body">
              {alerts.length === 0 ? (
                <div className="text-center text-success py-4 small fw-semibold">
                  {t.dashboard.noAlerts}
                </div>
              ) : (
                <div className="d-flex flex-column gap-2">
                  {alerts.map((a) => (
                    <div
                      key={a.id}
                      className="p-3 rounded-3 border d-flex justify-content-between align-items-start gap-3"
                      style={{ background: '#fffafa', borderColor: '#fecaca' }}
                    >
                      <div className="min-w-0">
                        <div className="d-flex align-items-center gap-2 flex-wrap mb-1">
                          <span className="font-monospace small fw-bold text-primary">{a.id}</span>
                          <TypeBadge type={a.type} />
                          <StatusBadge status={a.status} />
                        </div>
                        <div className="small fw-semibold text-dark">{a.serviceType}</div>
                        <div className="small text-muted text-truncate" style={{ maxWidth: '380px' }}>
                          {a.comments}
                        </div>
                        <div className="mt-1 d-flex align-items-center gap-2">
                          <StarRatingDisplay value={a.ratings?.overall || 0} size="0.78rem" />
                          <span className="small text-muted">
                            {formatDate(a.serviceDate || a.createdAt, lang)}
                          </span>
                        </div>
                      </div>
                      <button
                        type="button"
                        className="btn btn-sm btn-outline-primary flex-shrink-0"
                        onClick={() => setSelectedRecord(a)}
                      >
                        <FiEye />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <FeedbackDetailModal
        record={selectedRecord}
        onClose={() => setSelectedRecord(null)}
        onUpdateStatus={(id, status, note) => {
          updateFeedbackStatus(id, status, note);
          setSelectedRecord((prev) =>
            prev ? { ...prev, status, resolutionNote: note } : null
          );
        }}
        onDelete={deleteFeedback}
      />
    </div>
  );
}
