import { useState } from "react";
import { useAuth } from "../context/AuthContext";

// Fantasy Football themed login that mirrors the structure of the provided screenshot
// while using a purple palette and subtle atmospheric background.
export default function Login() {
  const { login, signup } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSignup, setIsSignup] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      if (isSignup) {
        await signup(email, password);
      } else {
        await login(email, password);
      }
    } catch (err) {
      setError(err?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Sky gradient background (purple theme) */}
      <div className="absolute inset-0 bg-gradient-to-b from-purple-400 via-purple-300 to-indigo-200" />

      {/* Subtle clouds (blurred shapes) */}
      <div className="absolute -top-24 -left-24 h-72 w-96 rounded-full bg-white/50 blur-3xl" />
      <div className="absolute top-24 left-1/2 -translate-x-1/2 h-64 w-[36rem] rounded-full bg-white/40 blur-3xl" />
      <div className="absolute bottom-0 right-0 h-80 w-[28rem] rounded-full bg-white/40 blur-3xl" />

      {/* Decorative floating particles for fantasy vibe */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-16 top-24 h-2 w-2 rounded-full bg-white/60" />
        <div className="absolute right-24 top-40 h-1.5 w-1.5 rounded-full bg-white/70" />
        <div className="absolute left-1/3 bottom-24 h-1.5 w-1.5 rounded-full bg-white/70" />
        <div className="absolute right-1/3 top-20 h-1.5 w-1.5 rounded-full bg-white/70" />
      </div>

      {/* Card */}
      <div className="relative z-10 w-[380px] rounded-2xl bg-white/70 backdrop-blur-xl shadow-xl border border-white/60">
        {/* Header */}
        <div className="flex items-center justify-center gap-2 pt-8">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-purple-600 to-indigo-700 shadow-md text-white font-bold">
            {/* simple ball glyph */}
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Z" />
              <path d="M6.5 6.5 9 8m6 0 2.5-1.5M12 2v4m0 12v4M3.5 12h4m9 0h4M8 15l4 2 4-2-4-2-4 2Zm0-6 4-2 4 2-4 2-4-2Z" />
            </svg>
          </span>
        </div>
        <h2 className="px-8 pt-3 text-center text-[22px] font-bold text-purple-900">
          {isSignup ? "Create your Fantasy League account" : "Sign in with email"}
        </h2>

        {/* Form */}
        <form onSubmit={handleSubmit} className="px-8 pt-6 pb-4 space-y-3">
          <label className="block text-sm text-purple-900/80">Email</label>
          <input
            type="email"
            placeholder="you@league.com"
            className="w-full rounded-xl border border-purple-300/60 bg-white/80 px-4 py-2.5 text-purple-900 placeholder-purple-900/40 outline-none focus:ring-4 focus:ring-purple-300/50 focus:border-purple-500"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label className="block pt-2 text-sm text-purple-900/80">Password</label>
          <input
            type="password"
            placeholder="••••••••"
            className="w-full rounded-xl border border-purple-300/60 bg-white/80 px-4 py-2.5 text-purple-900 placeholder-purple-900/40 outline-none focus:ring-4 focus:ring-purple-300/50 focus:border-purple-500"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {error && (
            <div className="text-sm text-red-600/90 pt-2">{error}</div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="mt-4 w-full rounded-xl bg-gradient-to-b from-purple-700 to-indigo-800 text-white py-2.5 font-medium shadow-lg shadow-purple-400/20 hover:from-purple-800 hover:to-indigo-900 focus:ring-4 focus:ring-purple-300/50 disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {loading ? (isSignup ? "Creating..." : "Signing in...") : isSignup ? "Create Account" : "Continue"}
          </button>
        </form>

        {/* Divider */}
        <div className="mx-8 flex items-center gap-4">
          <div className="h-px w-full bg-purple-300/60" />
          <span className="text-xs text-purple-900/60">or</span>
          <div className="h-px w-full bg-purple-300/60" />
        </div>

        {/* Secondary action row (mirrors small icon strip from reference) */}
        <div className="px-8 py-4 flex items-center justify-center gap-6">
          <div className="h-10 w-10 rounded-xl border border-purple-300/60 bg-white/70 backdrop-blur-sm shadow-sm flex items-center justify-center">
            <span className="text-xs font-medium text-purple-900/80">A</span>
          </div>
          <div className="h-10 w-10 rounded-xl border border-purple-300/60 bg-white/70 backdrop-blur-sm shadow-sm flex items-center justify-center">
            <span className="text-xs font-medium text-purple-900/80">B</span>
          </div>
          <div className="h-10 w-10 rounded-xl border border-purple-300/60 bg-white/70 backdrop-blur-sm shadow-sm flex items-center justify-center">
            <span className="text-xs font-medium text-purple-900/80">C</span>
          </div>
        </div>

        {/* Footer toggle */}
        <div className="px-8 pb-8">
          <p
            className="text-center text-sm text-purple-900/80 hover:text-purple-900 cursor-pointer underline decoration-purple-300/80"
            onClick={() => setIsSignup((v) => !v)}
          >
            {isSignup ? "Already have an account? Sign in" : "Don’t have an account? Create one"}
          </p>
        </div>
      </div>

      {/* Subtle top-left brand mark to mimic screenshot layout */}
      <div className="absolute left-6 top-6 flex items-center gap-2 text-purple-900/80">
        <div className="h-6 w-6 rounded-lg bg-white/80 backdrop-blur border border-white/60 shadow-md flex items-center justify-center font-bold">F</div>
        <span className="text-sm font-semibold">Fantasy</span>
      </div>
    </div>
  );
}
