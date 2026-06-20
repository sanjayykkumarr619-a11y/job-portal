import { Routes, Route, Link } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import AppliedJobs from "./pages/AppliedJobs";
import Applicants from "./pages/Applicants";
import ApplicantDetail from "./pages/ApplicantDetail";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("user");
    window.location.href = "/login";
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <nav className="relative sticky top-0 z-50 bg-slate-950/90 backdrop-blur-xl border-b border-white/10">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 md:px-6 py-5">
          <Link to="/" className="inline-flex items-center gap-3 text-2xl font-black tracking-tight text-white cursor-pointer">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-400 ring-1 ring-emerald-400/20">
              💼
            </span>
            Job<span className="text-emerald-400">Portal</span>
          </Link>

          <div className="flex items-center gap-3">
            {!user && (
              <Link
                to="/login"
                className="rounded-2xl border border-white/10 bg-white/5 px-5 py-2 text-sm font-medium text-white transition hover:bg-white/10 cursor-pointer"
              >
                Login
              </Link>
            )}

            {!user && (
              <Link
                to="/register"
                className="rounded-2xl bg-emerald-500 px-5 py-2 text-sm font-medium text-slate-950 transition hover:bg-emerald-400 cursor-pointer"
              >
                Register
              </Link>
            )}

            {user?.role === "recruiter" && (
              <>
                <Link
                  to="/dashboard"
                  className="rounded-2xl border border-white/10 bg-white/5 px-5 py-2 text-sm font-medium text-white transition hover:bg-white/10"
                >
                  Dashboard
                </Link>
                <Link
                  to="/applicants"
                  className="rounded-2xl border border-white/10 bg-white/5 px-5 py-2 text-sm font-medium text-white transition hover:bg-white/10"
                >
                  Applicants
                </Link>
              </>
            )}

            {user && (
              <button
                onClick={handleLogout}
                className="rounded-2xl bg-red-500 px-5 py-2 text-sm font-medium text-white transition hover:bg-red-400"
              >
                Logout
              </button>
            )}
          </div>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/applied-jobs"
          element={
            <ProtectedRoute>
              <AppliedJobs />
            </ProtectedRoute>
          }
        />
        <Route
          path="/applicants"
          element={
            <ProtectedRoute>
              <Applicants />
            </ProtectedRoute>
          }
        />
        <Route
          path="/applicants/:id"
          element={
            <ProtectedRoute>
              <ApplicantDetail />
            </ProtectedRoute>
          }
        />
      </Routes>
    </div>
  );
}

export default App;