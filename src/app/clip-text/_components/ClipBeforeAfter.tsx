/** The same background before and after clipping. Before, it fills the
    whole box and the outline shows where the letters will cut it. */
export default function ClipBeforeAfter() {
  return (
    <div className="ct-compare">
      <figure className="ct-compare-step">
        <div className="ct-compare-stage" aria-hidden="true">
          <span className="ct-compare-word ct-compare-word--before">Clip</span>
        </div>
        <figcaption className="type-note-label">Before: the background fills the box</figcaption>
      </figure>
      <figure className="ct-compare-step">
        <div className="ct-compare-stage" aria-hidden="true">
          <span className="ct-compare-word ct-compare-word--after">Clip</span>
        </div>
        <figcaption className="type-note-label">After: clipped to the letters</figcaption>
      </figure>
    </div>
  );
}
