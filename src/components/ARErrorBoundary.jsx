import React from 'react';

// The AR code is downloaded on demand, which can fail on a dropped connection or when the
// site was redeployed since this tab was opened. Offer a reload instead of a blank page.
export default class ARErrorBoundary extends React.Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div role="alert" className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-4 bg-[#0a0f1d] p-6 text-center text-white">
        <p className="text-sm font-semibold">The AR view couldn’t load. Check your connection and try again.</p>
        <button onClick={() => window.location.reload()} className="btn-primary">Reload</button>
      </div>
    );
  }
}
