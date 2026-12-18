import React from 'react';

interface SafeBoundaryProps {
  children: React.ReactNode;
}

interface SafeBoundaryState {
  error: Error | null;
}

export class SafeBoundary extends React.Component<
  SafeBoundaryProps,
  SafeBoundaryState
> {
  constructor(props: SafeBoundaryProps) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error: unknown): SafeBoundaryState {
    return {
      error: error instanceof Error ? error : new Error(String(error)),
    };
  }

  private handleRetry = () => {
    this.setState({ error: null });
  };

  private handleReload = () => {
    window.location.reload();
  };

  render() {
    if (this.state.error) {
      return (
        <div className="flex min-h-[100dvh] items-center justify-center bg-canvas p-6 text-ink">
          <div className="w-full max-w-md rounded-2xl border border-line bg-card p-6 space-y-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-gold">
                مدینہ ورس · MadinahVerse
              </p>
              <h1 className="mt-1 text-lg font-bold text-ink">
                Something went wrong
              </h1>
              <p className="mt-2 rounded-xl border border-line bg-inset px-3.5 py-2.5 text-xs text-muted break-words">
                {this.state.error.message || 'An unexpected rendering error occurred.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={this.handleRetry}
                className="inline-flex min-h-[42px] items-center justify-center rounded-xl bg-brand px-4 py-2 text-xs font-semibold text-on-brand hover:bg-brand-deep cursor-pointer"
              >
                Try Again
              </button>
              <button
                type="button"
                onClick={this.handleReload}
                className="inline-flex min-h-[42px] items-center justify-center rounded-xl border border-line bg-inset px-4 py-2 text-xs font-semibold text-brand-ink hover:border-brand-ink cursor-pointer"
              >
                Reload App
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
