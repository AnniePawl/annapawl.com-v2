/** The teacup from my shelf, one flat color vs. its 50% hard stop. */
export default function TeacupSample() {
  return (
    <div className="lg1-shelf-sample">
      <div className="lg1-shelf-sample-item">
        <div className="lg1-cup" aria-hidden="true" />
        <span className="lg1-tile-label">One color</span>
      </div>
      <div className="lg1-shelf-sample-item">
        <div className="lg1-cup lg1-cup--split" aria-hidden="true" />
        <span className="lg1-tile-label">Hard stop at 50%</span>
      </div>
    </div>
  );
}
