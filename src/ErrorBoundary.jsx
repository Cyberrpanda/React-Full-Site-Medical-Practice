// src/ErrorBoundary.jsx
import React from "react";

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error("Error caught by Error Boundary:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="section-shell text-center">
          <h2>Something went wrong</h2>
          <p className="text-muted">
            We could not load this view. Refresh the page or return to the home screen.
          </p>
          <a href="/home" className="btn btn-success">
            Back to Home
          </a>
        </main>
      );
    }
    return this.props.children;
  }
}