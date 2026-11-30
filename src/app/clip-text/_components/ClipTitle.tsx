import "./clip-title.css";

/** The page title with a shimmer running through it. The look lives in
    clip-title.css under .ct-title-shimmer. */
export default function ClipTitle() {
  return (
    <span className="ct-title-shimmer">
      Clip <span className="post-header-title-last">Art</span>
    </span>
  );
}
