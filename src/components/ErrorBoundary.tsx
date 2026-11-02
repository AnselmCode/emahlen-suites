import { Component, ErrorInfo, ReactNode } from 'react';
import { Link } from 'react-router-dom';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Emahlen Suites App Error:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#02131A] text-[#F5F1E6] flex items-center justify-center p-6 text-center">
          <div className="max-w-md bg-[#04202B] border-2 border-[#D4AF37] rounded-2xl p-8 shadow-2xl">
            <div className="w-16 h-16 rounded-full bg-[#02131A] border border-[#D4AF37] text-[#D4AF37] flex items-center justify-center mx-auto mb-4 font-serif text-2xl font-bold">
              ES
            </div>
            <h2 className="font-serif text-2xl font-bold text-[#F5F1E6] mb-2">
              Emahlen Suites
            </h2>
            <p className="text-xs text-[#D4AF37] uppercase tracking-widest font-semibold mb-4">
              Awka · Anambra State
            </p>
            <p className="text-sm text-[#F5F1E6]/80 mb-6 font-light leading-relaxed">
              We encountered a brief display interruption. Please return to the homepage or reservation portal.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                to="/book"
                className="btn-gold-shine bg-[#D4AF37] hover:bg-[#C59B27] text-[#02131A] font-bold text-xs uppercase tracking-wider py-3 px-5 rounded-xl shadow-lg transition-all"
              >
                Go to Room Reservation
              </Link>
              <Link
                to="/"
                className="border border-[#50411E] hover:border-[#D4AF37] text-[#F5F1E6] text-xs uppercase tracking-wider py-3 px-5 rounded-xl transition-all"
              >
                Return to Home
              </Link>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
