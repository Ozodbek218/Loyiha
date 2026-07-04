import './Icon.css';

export function Icon({ d, className = 'w-5 h-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className={className}>
      <path d={d} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function formatUZS(n) {
  return new Intl.NumberFormat('ru-RU').format(n) + " so'm";
}
