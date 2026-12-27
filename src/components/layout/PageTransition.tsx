import { ReactNode, useLayoutEffect, useRef, useState } from 'react';
import { Location, useLocation } from 'react-router-dom';
import { animateAsciiText } from './asciiText';

const LEAVE_MS = 160;
const ENTER_MS = 560;
const FADE_IN_MS = 220;

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

interface PageTransitionProps {
  /** Renders the routes for the location currently on screen. */
  children: (location: Location) => ReactNode;
}

/**
 * Wraps the routes once so every page gets the same change: the old page's text
 * dissolves into ASCII, then the new page's text forms out of it.
 */
export function PageTransition({ children }: PageTransitionProps) {
  const location = useLocation();
  const [shown, setShown] = useState(location);
  const pageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stopRef = useRef<() => void>();

  // Leave: keep the old page up until its text has dissolved.
  useLayoutEffect(() => {
    if (location === shown) return;
    const page = pageRef.current;
    const canvas = canvasRef.current;
    if (location.pathname === shown.pathname || !page || !canvas || prefersReducedMotion()) {
      setShown(location);
      return;
    }
    stopRef.current?.();
    const fade = page.animate({ opacity: [1, 0] }, { duration: LEAVE_MS, easing: 'ease-in', fill: 'forwards' });
    const stopText = animateAsciiText(page, canvas, 'dissolve', LEAVE_MS, () => setShown(location));
    return () => {
      stopText();
      fade.cancel();
    };
  }, [location, shown]);

  // Enter: start the new page at the top and form its text.
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    const page = pageRef.current;
    const canvas = canvasRef.current;
    if (!page || !canvas || prefersReducedMotion()) return;
    const fade = page.animate({ opacity: [0, 1] }, { duration: FADE_IN_MS, easing: 'ease-out' });
    const stopText = animateAsciiText(page, canvas, 'form', ENTER_MS);
    const stop = () => {
      stopText();
      fade.cancel();
    };
    stopRef.current = stop;
    return stop;
  }, [shown.pathname]);

  return (
    <>
      <div ref={pageRef}>{children(shown)}</div>
      <canvas ref={canvasRef} className="ascii-text-canvas" aria-hidden="true" />
    </>
  );
}
