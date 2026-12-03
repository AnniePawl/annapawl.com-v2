import "./clip-title.css";

/** The page title with a shimmer running through it. The look lives in
    clip-title.css under .ct-title-shimmer. */
export default function ClipTitle() {
  return (
    <span className="ct-title-shimmer">
      Text, <span className="post-header-title-last">Dressed Up</span>
    </span>
  );
}
