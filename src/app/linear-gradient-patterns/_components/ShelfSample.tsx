/** A wee piece of a knick-knack from my shelf, drawn with the same CSS it uses there. */
export default function ShelfSample({ item, label }: { item: "radio" | "fabric" | "cake"; label: string }) {
  return (
    <div className="gp-shelf-sample">
      <div className={`gp-shelf-${item}`} aria-hidden="true" />
      <span className="gp-shelf-label">{label}</span>
    </div>
  );
}
