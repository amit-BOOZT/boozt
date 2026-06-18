import { Component } from "react";

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <main dir="rtl" className="grid min-h-screen place-items-center bg-[#030406] px-6 text-center text-white">
          <div className="max-w-md space-y-4">
            <h1 className="text-2xl font-black">משהו השתבש בטעינת העמוד</h1>
            <p className="text-slate-400">רעננו את הדף. אם הבעיה נמשכת, נסו לנקות cache בדפדפן.</p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="rounded-full bg-cyan-400 px-6 py-3 font-black text-slate-950"
            >
              רענון
            </button>
          </div>
        </main>
      );
    }

    return this.props.children;
  }
}
