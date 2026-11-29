import type { Pattern } from "../_data/patterns";

export default function Swatch({ pattern, className = "" }: { pattern: Pattern; className?: string }) {
  return <div className={`gp-swatch gp-swatch--${pattern.key} ${className}`} aria-hidden="true" />;
}
