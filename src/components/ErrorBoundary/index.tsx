import React from 'react';
import { useTranslation } from 'react-i18next';

interface ErrorBoundaryProps {
  children: React.ReactNode;
  sectionName?: string;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class ErrorBoundaryInner extends React.Component<
  ErrorBoundaryProps & { title: string; desc: string; retry: string },
  ErrorBoundaryState
> {
  constructor(props: ErrorBoundaryProps & { title: string; desc: string; retry: string }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error) {
    if (import.meta.env.DEV) {
      console.error(`[ErrorBoundary:${this.props.sectionName ?? 'unknown'}]`, error);
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className='border-[3px] border-ink bg-panel p-5 shadow-pop'>
          <p className='font-display text-2xl tracking-wide uppercase'>{this.props.title}</p>
          <p className='mt-1 text-sm'>{this.props.desc}</p>
          <button
            type='button'
            onClick={() => this.setState({ hasError: false })}
            className='btn-pop mt-4 cursor-pointer border-2 border-ink bg-yellow px-4 py-2 text-sm font-bold text-on-accent uppercase shadow-pop-sm'
          >
            {this.props.retry}
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

const ErrorBoundary: React.FC<ErrorBoundaryProps> = ({ children, sectionName }) => {
  const { t } = useTranslation();
  return (
    <ErrorBoundaryInner
      sectionName={sectionName}
      title={t('error_boundary_title')}
      desc={t('error_boundary_desc')}
      retry={t('error_boundary_retry')}
    >
      {children}
    </ErrorBoundaryInner>
  );
};

export default ErrorBoundary;
