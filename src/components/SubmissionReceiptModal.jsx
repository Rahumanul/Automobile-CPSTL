import { Link } from 'react-router-dom';
import { FiCheckCircle, FiPrinter, FiList, FiPlusCircle } from 'react-icons/fi';
import { useLanguage } from '../context/LanguageContext';
import { StarRatingDisplay } from './StarRating';
import { TypeBadge } from './Badges';
import { formatDate } from '../utils/helpers';

export default function SubmissionReceiptModal({ record, onClose }) {
  const { t, lang } = useLanguage();
  if (!record) return null;

  return (
    <div className="custom-modal-backdrop" onClick={onClose}>
      <div
        className="custom-modal-dialog"
        style={{ maxWidth: '560px' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="text-center p-4 pb-3 border-bottom"
          style={{
            background: 'linear-gradient(135deg, #0b2545 0%, #163e6c 100%)',
            color: '#fff',
          }}
        >
          <div
            className="mx-auto mb-3 d-inline-flex align-items-center justify-content-center rounded-circle"
            style={{
              width: 64,
              height: 64,
              background: 'rgba(15, 118, 110, 0.25)',
              border: '2px solid #5eead4',
            }}
          >
            <FiCheckCircle size={32} color="#5eead4" />
          </div>
          <h4 className="fw-bold mb-1">{t.forms.successTitle}</h4>
          <p className="mb-0 small opacity-75">{t.forms.successDesc}</p>
        </div>

        <div className="p-4">
          <div className="text-center p-3 rounded-3 mb-3 border" style={{ background: '#f8fafc' }}>
            <div className="small text-muted text-uppercase fw-semibold mb-1">
              {t.forms.refLabel}
            </div>
            <div className="fs-4 fw-bold font-monospace" style={{ color: 'var(--cpstl-navy)' }}>
              {record.id}
            </div>
          </div>

          <div className="row g-2 small mb-4">
            <div className="col-6 text-muted">{t.history.colType}</div>
            <div className="col-6 text-end">
              <TypeBadge type={record.type} />
            </div>
            <div className="col-6 text-muted">{t.common.date}</div>
            <div className="col-6 text-end fw-semibold">{formatDate(record.createdAt, lang)}</div>
            <div className="col-6 text-muted">{t.forms.terminal}</div>
            <div className="col-6 text-end fw-semibold">{record.terminal}</div>
            <div className="col-6 text-muted">{t.forms.serviceType}</div>
            <div className="col-6 text-end fw-semibold">{record.serviceType}</div>
            <div className="col-6 text-muted">{t.forms.criteria.overall}</div>
            <div className="col-6 text-end">
              <StarRatingDisplay value={record.ratings?.overall || 0} />
            </div>
          </div>

          <div className="d-flex flex-wrap gap-2 justify-content-center no-print">
            <button
              type="button"
              className="btn btn-cpstl-outline btn-sm d-inline-flex align-items-center gap-2"
              onClick={() => window.print()}
            >
              <FiPrinter /> {t.common.printReceipt}
            </button>
            <Link
              to="/history"
              className="btn btn-cpstl-primary btn-sm d-inline-flex align-items-center gap-2"
            >
              <FiList /> {t.common.viewHistory}
            </Link>
            <button
              type="button"
              className="btn btn-cpstl-gold btn-sm d-inline-flex align-items-center gap-2"
              onClick={onClose}
            >
              <FiPlusCircle /> {t.common.submitAnother}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
