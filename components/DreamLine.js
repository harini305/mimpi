// The logo's looping gold line, reused as a small drawn underline (nav, coast switch).
export default function DreamLine({ className = '' }) {
  return (
    <svg className={`dream-line ${className}`} viewBox="0 0 60 8" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <path pathLength="1" d="M1 5 C6 1, 10 1, 13 4 S 19 8, 23 4 S 29 0, 33 4 S 39 8, 43 4 S 49 0, 53 4 S 57 6, 59 4" />
    </svg>
  );
}
