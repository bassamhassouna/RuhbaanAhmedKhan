// App.jsx
import { useState } from "react";
import Home from "./pages/Home";
import Squad from "./pages/Squad";
import Login from "./pages/Login";
import Register from "./pages/Register";

export default function App() {
  const [page, setPage] = useState("home");

  // navigation callbacks
  const goToHome = () => setPage("home");
  const goToSquad = () => setPage("squad");
  const goToLogin = () => setPage("login");
  const goToRegister = () => setPage("register");

  return (
    <div className="min-h-screen w-full">
      {page === "home" && (
        <Home
          onCreateTeam={goToSquad}
          onLogin={goToLogin}
          onRegister={goToRegister}
        />
      )}

      {page === "squad" && (
        <div className="mx-auto max-w-7xl p-4">
          <Squad onBack={goToHome} />
        </div>
      )}

      {page === "login" && (
        <div className="mx-auto max-w-7xl p-4">
          <Login onBack={goToHome} onSuccess={goToSquad} />
        </div>
      )}

      {page === "register" && (
        <div className="mx-auto max-w-7xl p-4">
          <Register onBack={goToHome} onSuccess={goToSquad} />
        </div>
      )}
    </div>
  );
}
