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
  // `visit` counts page changes, so returning to the same path still plays the entrance.
  const [shown, setShown] = useState({ location, visit: 0 });
  const pageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const latestRef = useRef(location);
  const stopLeaveRef = useRef<() => void>();
  const stopEnterRef = useRef<() => void>();

  // Enter: position the new page and form its text. Runs before the leave
  // effect so a click made while this page was rendering can start a fresh leave.
  useLayoutEffect(() => {
    stopLeaveRef.current?.();
    stopLeaveRef.current = undefined;
    window.scrollTo({ top: 0, behavior: 'instant' });
    // A link can ask to open the new page at one of its sections.
    const target = (latestRef.current.state as { scrollTo?: string } | null)?.scrollTo;
    if (target) document.getElementById(target)?.scrollIntoView({ behavior: 'instant', block: 'start' });
    const page = pageRef.current;
    const canvas = canvasRef.current;
    if (!page || !canvas || prefersReducedMotion()) return;
    const fade = page.animate({ opacity: [0, 1] }, { duration: FADE_IN_MS, easing: 'ease-out' });
    const stopText = animateAsciiText(page, canvas, 'form', ENTER_MS);
    const stop = () => {
      stopText();
      fade.cancel();
    };
    stopEnterRef.current = stop;
    return stop;
  }, [shown.visit]);

  // Leave: dissolve the old page, then keep it hidden until the new one replaces it.
  useLayoutEffect(() => {
    latestRef.current = location;
    // A leave already under way lands on the latest location instead of restarting.
    if (location === shown.location || stopLeaveRef.current) return;
    if (location.pathname === shown.location.pathname) {
      setShown((current) => ({ ...current, location }));
      return;
    }
    const showLatest = () =>
      setShown((current) => ({ location: latestRef.current, visit: current.visit + 1 }));
    const page = pageRef.current;
    const canvas = canvasRef.current;
    if (!page || !canvas || prefersReducedMotion()) {
      showLatest();
      return;
    }
    // Pick up from the current opacity if the page was still fading in.
    const opacity = Number(getComputedStyle(page).opacity);
    stopEnterRef.current?.();
    const fade = page.animate(
      { opacity: [opacity, 0] },
      { duration: LEAVE_MS, easing: 'ease-in', fill: 'forwards' }
    );
    const stopText = animateAsciiText(page, canvas, 'dissolve', LEAVE_MS, () => {
      fade.finish();
      showLatest();
    });
    stopLeaveRef.current = () => {
      stopText();
      fade.cancel();
    };
  }, [location, shown]);

  return (
    <>
      <div ref={pageRef}>{children(shown.location)}</div>
      <canvas ref={canvasRef} className="ascii-text-canvas" aria-hidden="true" />
    </>
  );
}
