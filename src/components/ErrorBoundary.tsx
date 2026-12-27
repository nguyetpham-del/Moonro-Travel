import { Component, type ErrorInfo, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = {
    hasError: false,
    errorMessage: '',
  };

  static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      errorMessage: error.message || 'Đã có sự cố không mong muốn xảy ra.',
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('ErrorBoundary caught:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="min-h-screen bg-[#F8F9F8] flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-white border border-[#DFE5E1] rounded-xl p-8 text-center">
            <h1 className="font-display text-2xl font-semibold text-[#14201C] mb-3">
              Rất tiếc, đã xảy ra lỗi hiển thị
            </h1>
            <p className="text-sm text-[#44524C] leading-relaxed mb-6">
              {this.state.errorMessage.slice(0, 180)}
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-5 py-2.5 bg-[#0F5C52] text-white text-sm font-medium rounded-lg hover:bg-[#0B473F] transition-colors"
            >
              Tải lại trang
            </button>
          </div>
        </main>
      );
    }

    return this.props.children;
  }
}
