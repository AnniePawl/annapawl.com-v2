import "./clip-title.css";

/** The page title, filled with the flower photo from "Photo-filled
    text". The look lives in clip-title.css under .ct-title-photo. */
export default function ClipTitle() {
  return (
    <span className="ct-title-photo">
      Background <span className="post-header-title-last">Clip</span>
    </span>
  );
}

/** A few words of the lede, with a shimmer that keeps sweeping through. */
export function LedeShimmer({ children }: { children: React.ReactNode }) {
  return <span className="ct-lede-shimmer">{children}</span>;
}
