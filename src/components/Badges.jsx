import { useLanguage } from '../context/LanguageContext';

export function TypeBadge({ type }) {
  const { t } = useLanguage();
  if (type === 'Internal') {
    return (
      <span className="badge rounded-pill badge-soft-internal px-2 py-1">
        {t.common.internal}
      </span>
    );
  }
  return (
    <span className="badge rounded-pill badge-soft-external px-2 py-1">
      {t.common.external}
    </span>
  );
}

export function StatusBadge({ status }) {
  const { t } = useLanguage();
  let cls = 'badge-status-open';
  let label = t.common.open;

  if (status === 'In Review') {
    cls = 'badge-status-review';
    label = t.common.inReview;
  } else if (status === 'Resolved') {
    cls = 'badge-status-resolved';
    label = t.common.resolved;
  }

  return (
    <span className={`badge rounded-pill px-2 py-1 ${cls}`}>
      {label}
    </span>
  );
}
