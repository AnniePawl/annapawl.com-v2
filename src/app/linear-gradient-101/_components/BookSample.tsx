/** A book from my shelf, plain pages vs. repeating page lines. */
export default function BookSample() {
  return (
    <div className="lg1-shelf-sample">
      <div className="lg1-shelf-sample-item">
        <div className="lg1-book" aria-hidden="true" />
        <span className="lg1-tile-label">Plain pages</span>
      </div>
      <div className="lg1-shelf-sample-item">
        <div className="lg1-book lg1-book--lines" aria-hidden="true" />
        <span className="lg1-tile-label">Repeating page lines</span>
      </div>
    </div>
  );
}
