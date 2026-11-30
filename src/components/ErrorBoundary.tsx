import React from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, RotateCcw, Home } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { APP_ROUTES } from '../constants';

interface ErrorViewProps {
  onRetry: () => void;
}

export const ErrorView: React.FC<ErrorViewProps> = ({ onRetry }) => {
  const { t } = useTranslation();

  return (
    <section className="min-h-[80dvh] flex flex-col items-center justify-center px-6 text-center fade-in">
      <div className="w-16 h-16 rounded-3xl bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-700 mb-6 shadow-sm">
        <AlertTriangle className="w-8 h-8" aria-hidden="true" />
      </div>
      <span className="text-xs uppercase tracking-widest text-red-700 font-semibold mb-2">
        {t('error.label')}
      </span>
      <h1 className="text-3xl sm:text-4xl serif text-text mb-3">{t('error.title')}</h1>
      <p className="text-sm text-soft max-w-md mb-8 leading-relaxed">{t('error.subtitle')}</p>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={onRetry}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-accent text-warm hover:bg-accent/90 transition-all text-sm font-medium shadow-sm cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" aria-hidden="true" />
          <span>{t('error.retry')}</span>
        </button>
        <Link
          to={APP_ROUTES.HOME}
          onClick={onRetry}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl border border-surface bg-surface/50 hover:bg-surface text-text transition-all text-sm font-medium"
        >
          <Home className="w-4 h-4 text-soft" aria-hidden="true" />
          <span>{t('error.backHome')}</span>
        </Link>
      </div>
    </section>
  );
};

interface ErrorBoundaryProps {
  children: React.ReactNode;
  /** When this changes (e.g. the route), a shown error is cleared. */
  resetKey?: string;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error) {
    console.error('Unhandled application error:', error);
  }

  componentDidUpdate(prevProps: ErrorBoundaryProps) {
    if (this.state.hasError && prevProps.resetKey !== this.props.resetKey) {
      this.setState({ hasError: false });
    }
  }

  reset = () => this.setState({ hasError: false });

  render() {
    if (this.state.hasError) return <ErrorView onRetry={this.reset} />;
    return this.props.children;
  }
}

export default ErrorBoundary;
