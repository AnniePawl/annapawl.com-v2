/** The cake dome from my shelf, with and without its 45deg shine. */
export default function DomeSample() {
  return (
    <div className="lg1-shelf-sample">
      <div className="lg1-shelf-sample-item">
        <div className="lg1-dome" aria-hidden="true" />
        <span className="lg1-tile-label">Plain glass</span>
      </div>
      <div className="lg1-shelf-sample-item">
        <div className="lg1-dome lg1-dome--shine" aria-hidden="true" />
        <span className="lg1-tile-label">With the 45deg shine</span>
      </div>
    </div>
  );
}
