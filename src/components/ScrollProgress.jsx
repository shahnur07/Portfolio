/**
 * Fixed top scroll indicator bar reflecting overall page scroll progress.
 */
export function ScrollProgress({ progress }) {
  return (
    <div
      className="scroll-progress"
      role="progressbar"
      aria-label="Page scroll progress"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(progress)}
      style={{ width: `${progress}%` }}
    />
  );
}
