// Crossed box shown until a real image is set in src/data.
function ImagePlaceholder({ label, note, children }) {
  return (
    <div className="placeholder" aria-hidden="true">
      <svg
        className="placeholder-cross"
        preserveAspectRatio="none"
        viewBox="0 0 100 100"
      >
        <path d="M0 0L100 100M100 0L0 100" vectorEffect="non-scaling-stroke" />
      </svg>

      <div className="placeholder-label">
        <span>{label}</span>
        <span>{note}</span>
      </div>

      {children}
    </div>
  );
}

export default ImagePlaceholder;
