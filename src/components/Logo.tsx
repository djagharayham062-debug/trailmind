/** A ridge line with a trail running down from the summit. */
export function Logo() {
  return (
    <span className="logo" dir="ltr">
      <svg viewBox="10 15 46 34" aria-hidden width="38" height="28">
        <path d="M13 46 29 20l7 11 4-6 11 21" fill="none" stroke="currentColor" strokeWidth="4.5" strokeLinejoin="round" strokeLinecap="round" />
        <path d="M29 31c5 4-5 6 0 10 3 2.500 1 4 0 5" fill="none" stroke="var(--leaf)" strokeWidth="3.500" strokeLinecap="round" />
      </svg>
      <span>TrailMind</span>
    </span>
  );
}
