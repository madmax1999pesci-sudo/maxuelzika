import { Component, StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles.css';

// Shows a message instead of a blank page if something unexpected breaks.
class ErrorBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <main>
        <div className="card">
          <h2>Something went wrong</h2>
          <p>This page couldn't be shown. If you opened a link, ask for it to be sent again.</p>
          <a href="#/" onClick={() => this.setState({ failed: false })}>Go to quotes</a>
        </div>
      </main>
    );
  }
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </StrictMode>,
);
