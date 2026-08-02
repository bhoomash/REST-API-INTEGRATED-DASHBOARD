import React from 'react';
import { Button } from '../common/Button';
import { FiAlertOctagon, FiRotateCcw } from 'react-icons/fi';

export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Uncaught error caught by ErrorBoundary:', error, errorInfo);
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null });
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center p-6 bg-white text-slate-900">
          <div className="max-w-md w-full text-center p-8 bg-white rounded-2xl border border-slate-300 shadow-xl">
            <div className="mx-auto h-12 w-12 rounded-full bg-rose-50 text-rose-600 border border-rose-200 flex items-center justify-center mb-4">
              <FiAlertOctagon className="h-6 w-6" />
            </div>
            <h2 className="text-xl font-extrabold mb-2 text-slate-900">Something went wrong</h2>
            <p className="text-xs text-slate-600 font-medium mb-6 leading-relaxed">
              An unexpected application error occurred. Please refresh or contact support if the issue persists.
            </p>
            <Button variant="primary" icon={FiRotateCcw} onClick={this.handleReset} className="w-full">
              Reload Application
            </Button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
