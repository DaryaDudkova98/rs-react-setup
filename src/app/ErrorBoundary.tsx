import { Component, type ErrorInfo, type ReactNode } from 'react';
import { ErrorFallback } from '../shared/ui/ErrorFallback/ErrorFallback';

interface Props {
  children: ReactNode;
  fallback?: ReactNode; // Позволяет передать свой UI для ошибки
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null,
  };

  // 1. Этот метод вызывается при ошибке и обновляет стейт
  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  // 2. Этот метод используется для логирования (например, в Sentry)
  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error:', error, errorInfo);
  }

  // Функция для сброса ошибки (кнопка Retry)
  private handleReset = () => {
    this.setState({ hasError: false, error: null });
  };

    public render() {
    if (this.state.hasError) {
      // Если передан кастомный fallback, показываем его
      if (this.props.fallback) {
        return this.props.fallback;
      }

      // Используем наш новый красивый Fallback
      return (
        <ErrorFallback 
          error={this.state.error} 
          onRetry={this.handleReset} 
        />
      );
    }

    return this.props.children;
  }
}