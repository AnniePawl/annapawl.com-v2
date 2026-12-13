import SmoothScrollProvider from "../../components/layout/SmoothScroll/SmoothScrollProvider";

// Smooth wheel scrolling for the landing page only, the same setup as the
// design system. Mounted here, in the (landing) route group's own layout,
// so posts and every other page keep native scrolling.
export default function LandingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <SmoothScrollProvider>{children}</SmoothScrollProvider>;
}
