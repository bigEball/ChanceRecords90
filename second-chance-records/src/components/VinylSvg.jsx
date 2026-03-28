export function VinylLogo({ size = 36, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 36 36" className={className}>
      <circle cx="18" cy="18" r="17" fill="#d16a47" />
      <circle cx="18" cy="18" r="12" fill="none" stroke="#fbfaf9" strokeWidth="0.5" opacity="0.5" />
      <circle cx="18" cy="18" r="8" fill="none" stroke="#fbfaf9" strokeWidth="0.5" opacity="0.5" />
      <circle cx="18" cy="18" r="4" fill="#fbfaf9" />
      <circle cx="18" cy="18" r="1.5" fill="#d16a47" />
    </svg>
  );
}

export function VinylDecoration({ className = '' }) {
  return (
    <div className={className}>
      <svg viewBox="0 0 200 200">
        <circle cx="100" cy="100" r="98" fill="#262626" />
        <circle cx="100" cy="100" r="70" fill="none" stroke="#fbfaf9" strokeWidth="0.3" />
        <circle cx="100" cy="100" r="50" fill="none" stroke="#fbfaf9" strokeWidth="0.3" />
        <circle cx="100" cy="100" r="30" fill="none" stroke="#fbfaf9" strokeWidth="0.3" />
        <circle cx="100" cy="100" r="15" fill="#fbfaf9" />
      </svg>
    </div>
  );
}

export function VinylPlaceholder({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 100 100">
      <circle cx="50" cy="50" r="48" fill="#262626" />
      <circle cx="50" cy="50" r="35" fill="none" stroke="#444" strokeWidth="0.5" />
      <circle cx="50" cy="50" r="25" fill="none" stroke="#444" strokeWidth="0.5" />
      <circle cx="50" cy="50" r="8" fill="#fbfaf9" />
    </svg>
  );
}
