import { Component, type ReactNode } from 'react';

interface ClipErrorBoundaryProps {
  onError: () => void;
  children: ReactNode;
}

/** Keeps a crash in a clip from taking the page down; the parent swaps in the still image. */
export class ClipErrorBoundary extends Component<ClipErrorBoundaryProps, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch() {
    this.props.onError();
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}
