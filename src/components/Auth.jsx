import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Auth() {
  const { login, signup } = useAuth();
  const [mode, setMode] = useState("login"); // "login" | "register"
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const submit = async (e) => {
    e?.preventDefault?.();
    try {
      if (mode === "login") await login(email, password);
      else await signup(email, password);
      navigate("/");
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <section className="min-h-screen bg-gradient-to-b from-green-900 via-green-800 to-green-950 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md bg-purple-900/20 backdrop-blur-md border border-purple-500/30 rounded-2xl shadow-xl p-8">
        <h2 className="text-3xl font-extrabold text-center text-white tracking-tight">
          {mode === "login" ? "Sign In" : "Create Your Account"}
        </h2>
        <p className="text-center text-purple-200 mt-2 text-sm">
          {mode === "login"
            ? "Welcome back to Fantasy Football"
            : "Join the game and build your dream team"}
        </p>

        <form className="mt-8 space-y-5" onSubmit={submit}>
          <div>
            <label className="block text-xs font-semibold text-purple-200 mb-2 uppercase tracking-wide">
              Email
            </label>
            <input
              type="email"
              className="w-full bg-white/5 border border-purple-500/30 rounded-lg px-4 py-3 text-white placeholder-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
              placeholder="you@example.com"
              value={email} onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-purple-200 mb-2 uppercase tracking-wide">
              Password
            </label>
            <input
              type="password"
              className="w-full bg-white/5 border border-purple-500/30 rounded-lg px-4 py-3 text-white placeholder-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
              placeholder="••••••••"
              value={password} onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-lg font-semibold text-white bg-gradient-to-r from-green-600 to-purple-600 hover:from-green-700 hover:to-purple-700 focus:outline-none focus:ring-4 focus:ring-purple-500/50 transition-all"
          >
            {mode === "login" ? "Sign In" : "Register"}
          </button>
        </form>

        <p className="text-center text-sm mt-6 text-purple-200">
          {mode === "login" ? "No account?" : "Already registered?"}{" "}
          <button
            className="underline font-semibold hover:text-white transition"
            onClick={() =>
              setMode(mode === "login" ? "register" : "login")
            }
          >
            {mode === "login" ? "Register here" : "Login here"}
          </button>
        </p>
      </div>
    </section>
  );
}
