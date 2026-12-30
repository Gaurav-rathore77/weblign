import type { ReactNode } from 'react';

const PageTransition = ({ children }: { children: ReactNode }) => {
  // No entry animation: the previous opacity:0 fade wrapped the hero in SSR
  // HTML, so the LCP text could not paint until hydration + animation ran.
  // Rendering a plain visible wrapper keeps first paint (and LCP) immediate.
  return <div>{children}</div>;
};

export default PageTransition;
