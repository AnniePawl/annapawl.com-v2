const FAMILY = [
  { key: "radial-soft", label: "radial, soft" },
  { key: "radial-hard", label: "radial, hard stops" },
  { key: "conic-soft", label: "conic, soft" },
  { key: "conic-hard", label: "conic, hard stops" },
];

/** A quick peek at linear-gradient's siblings, soft and with hard stops. */
export default function GradientFamily() {
  return (
    <div className="lg1-family">
      {FAMILY.map(({ key, label }) => (
        <div key={key}>
          <div className={`lg1-family-swatch lg1-family-swatch--${key}`} aria-hidden="true" />
          <span className="lg1-tile-label">{label}</span>
        </div>
      ))}
    </div>
  );
}
