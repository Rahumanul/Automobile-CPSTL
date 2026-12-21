import { useState } from 'react';
import { FaStar, FaRegStar } from 'react-icons/fa';

export function StarRatingInput({ value = 0, onChange, labels = {}, size = '1.55rem' }) {
  const [hovered, setHovered] = useState(0);
  const displayVal = hovered || value;

  return (
    <div className="d-flex align-items-center gap-2">
      <div
        className="star-rating-group"
        role="radiogroup"
        onMouseLeave={() => setHovered(0)}
      >
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            className={`star-btn ${star <= displayVal ? 'filled' : ''}`}
            style={{ fontSize: size }}
            onMouseEnter={() => setHovered(star)}
            onClick={() => onChange(star)}
            aria-label={`${star} star${star > 1 ? 's' : ''}`}
          >
            {star <= displayVal ? <FaStar /> : <FaRegStar />}
          </button>
        ))}
      </div>
      <span
        className={`small fw-semibold ${displayVal > 0 ? 'text-dark' : 'text-muted'}`}
        style={{ minWidth: '88px' }}
      >
        {displayVal > 0 ? `${displayVal}/5 · ${labels[displayVal] || ''}` : labels[0] || 'Not rated'}
      </span>
    </div>
  );
}

export function StarRatingDisplay({ value = 0, showNumber = true, size = '0.92rem' }) {
  const rounded = Math.round(value);
  return (
    <span className="d-inline-flex align-items-center gap-1" style={{ lineHeight: 1 }}>
      {[1, 2, 3, 4, 5].map((star) => (
        <span
          key={star}
          style={{
            color: star <= rounded ? '#e5a01d' : '#cbd5e1',
            fontSize: size,
            display: 'inline-flex',
          }}
        >
          {star <= rounded ? <FaStar /> : <FaRegStar />}
        </span>
      ))}
      {showNumber && (
        <span className="ms-1 fw-bold text-dark" style={{ fontSize: '0.84rem' }}>
          {Number(value).toFixed(1)}
        </span>
      )}
    </span>
  );
}
