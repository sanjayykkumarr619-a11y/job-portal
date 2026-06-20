import axios from "axios";
import { useState 
} from "react";
import { Link, useNavigate } from "react-router-dom";
import API_URL from "../config";

function FloatingInput({ id, type = "text", label, value, onChange }) {
  const [focused, setFocused] = useState(false);
  const active = focused || (value && value.length > 0);

  return (
    <div style={{ position: "relative" }}>
      <input
        id={id}
        type={type}
        value={value}
        onChange={onChange}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={{
          width: "100%",
          boxSizing: "border-box",
          paddingTop: 20,
          paddingBottom: 8,
          paddingLeft: 16,
          paddingRight: 16,
          borderRadius: 8,
          fontSize: 15,
          outline: "none",
          backgroundColor: "#0F1113",
          color: "#F2F3F5",
          border: `1px solid ${focused ? "rgba(52,211,153,0.7)" : "#222629"}`,
          transition: "border-color 150ms ease",
        }}
      />
      <label
        htmlFor={id}
        style={{
          position: "absolute",
          left: 16,
          top: active ? 6 : 14,
          fontSize: active ? 11 : 15,
          lineHeight: 1,
          color: active ? (focused ? "#34D399" : "#80868F") : "#5B6066",
          transition: "all 150ms ease",
          pointerEvents: "none",
        }}
      >
        {label}
      </label>
    </div>
  );
}

function Register() {
  const [role, setRole] = useState("jobseeker");
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  // Google sign-in removed per request

  const update = (key) => (e) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));
  const handleRegister = async (e) => {
  e.preventDefault();
  // basic client-side validation
  if (!form.name?.trim() || !form.email?.trim() || !form.password) {
    setMessage("Please enter name, email, and password");
    return;
  }

  try {
    setLoading(true);
    setMessage("");

    const response = await axios.post(
      `${API_URL}/api/auth/register`,
      {
        name: form.name,
        email: form.email,
        password: form.password,
        role,
      }
    );

    console.log(response.data);

    setMessage("Account created successfully!");

    setForm({
      name: "",
      email: "",
      password: "",
    });
  } catch (error) {
    setMessage(
      error.response?.data?.message || "Registration failed"
    );
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="min-h-screen bg-[#040d1d] text-slate-100">
      <section className="relative overflow-hidden border-b border-white/10 pb-12">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-[-12%] top-0 h-[420px] w-[420px] rounded-full bg-emerald-500/10 blur-[140px]" />
          <div className="absolute right-0 top-[20%] h-[320px] w-[320px] rounded-full bg-slate-800/70 blur-[110px]" />
          <div className="absolute right-[-10%] bottom-0 h-[240px] w-[240px] rounded-full bg-emerald-400/5 blur-[90px]" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6 md:px-12 pt-14">
          <div className="relative w-full max-w-[400px] mx-auto">
            <div className="relative flex items-center justify-center gap-2 mb-6">
              <div className="w-7 h-7 rounded-md bg-[#13231D] border border-emerald-400/30 flex items-center justify-center">
                <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 text-emerald-400" fill="none">
                  <path
                    d="M4 7L12 3L20 7M4 7V17L12 21M4 7L12 11M20 7V17L12 21M20 7L12 11M12 11V21"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <span className="text-[14.5px] font-medium text-[#D7D9DC] tracking-tight">JobPortal</span>
            </div>

            <div className="relative rounded-2xl border border-[#1B1E21] bg-[#0D0E10] overflow-hidden">
              <div className="h-[2px] w-full bg-gradient-to-r from-emerald-400 via-emerald-400/25 to-transparent" />

              <div className="px-7 py-8 sm:px-8">
                <div className="mb-7">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#5B6066]">Get started</span>
                  </div>
                  <h1 className="text-[26px] font-semibold text-white tracking-tight" style={{ textAlign: "center" }}>
                    Create your account
                  </h1>
                  <p className="text-[14px] text-[#80868F] mt-2 leading-relaxed" style={{ textAlign: "center", marginBottom: 24 }}>
                    Set up your profile and start matching with opportunities.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2 mb-6">
                  <button
                    type="button"
                    onClick={() => setRole("jobseeker")}
                    className={[
                      "flex items-center justify-center gap-1.5 py-2.5 rounded-lg text-[13px] font-medium border transition-colors duration-150",
                      role === "jobseeker"
                        ? "bg-emerald-400/[0.08] border-emerald-400/40 text-emerald-300"
                        : "bg-transparent border-[#1F2226] text-[#80868F] hover:border-[#2C3136] hover:text-[#B4B8BD]",
                    ].join(" ")}
                  >
                    <svg viewBox="0 0 24 24" fill="none" className="w-[15px] h-[15px]">
                      <rect x="3" y="7" width="18" height="13" rx="2" stroke="currentColor" strokeWidth="1.6" />
                      <path d="M8 7V5a2 2 0 012-2h4a2 2 0 012 2v2" stroke="currentColor" strokeWidth="1.6" />
                      <path d="M3 12h18" stroke="currentColor" strokeWidth="1.6" />
                    </svg>
                    Job Seeker
                  </button>
                  <button
                    type="button"
                    onClick={() => setRole("recruiter")}
                    className={[
                      "flex items-center justify-center gap-1.5 py-2.5 rounded-lg text-[13px] font-medium border transition-colors duration-150",
                      role === "recruiter"
                        ? "bg-emerald-400/[0.08] border-emerald-400/40 text-emerald-300"
                        : "bg-transparent border-[#1F2226] text-[#80868F] hover:border-[#2C3136] hover:text-[#B4B8BD]",
                    ].join(" ")}
                  >
                    <svg viewBox="0 0 24 24" fill="none" className="w-[15px] h-[15px]">
                      <path
                        d="M4 21V8a1 1 0 011-1h6a1 1 0 011 1v13M14 21V4a1 1 0 011-1h4a1 1 0 011 1v17M9 21H3M21 21h-2"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                      />
                    </svg>
                    Recruiter
                  </button>
                </div>

                <form onSubmit={handleRegister} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                  <FloatingInput id="name" label="Full name" value={form.name} onChange={update("name")} />
                  <FloatingInput id="email" type="email" label="Email address" value={form.email} onChange={update("email")} />

                  <div style={{ position: "relative" }}>
                    <FloatingInput id="password" type={showPassword ? "text" : "password"} label="Password" value={form.password} onChange={update("password")} />
                    <button
                      type="button"
                      onClick={() => setShowPassword((v) => !v)}
                      style={{ position: "absolute", right: 14, top: "50%", transform: "translateY(-50%)", color: "#5B6066" }}
                      className="hover:text-[#B4B8BD] transition-colors"
                      tabIndex={-1}
                    >
                      {showPassword ? (
                        <svg viewBox="0 0 24 24" fill="none" className="w-[17px] h-[17px]">
                          <path d="M3 3l18 18M10.6 10.6a2 2 0 002.8 2.8M9.5 5.3A10.4 10.4 0 0112 5c5 0 9 4 10 7-.5 1.5-1.6 3.2-3.1 4.6M6.1 6.6C4.5 7.9 3.4 9.6 2 12c1 3 5 7 10 7 1.1 0 2.1-.2 3-.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      ) : (
                        <svg viewBox="0 0 24 24" fill="none" className="w-[17px] h-[17px]">
                          <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7z" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                          <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.6" />
                        </svg>
                      )}
                    </button>
                  </div>

                                  <button
                                    type="submit"
                                    disabled={loading}
                                    className="w-full mt-3 py-3 rounded-lg bg-emerald-400 text-[#062017] text-[14px] font-semibold tracking-tight hover:bg-emerald-300 active:scale-[0.99] transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0D0E10] disabled:opacity-60"
                                  >
                                    {loading ? "Creating..." : "Create account"}
                                  </button>
                  {message && <p className="text-center text-sm text-emerald-400 mt-2">{message}</p>}
                </form>

                <div className="flex items-center gap-3 my-6">
                  <div className="h-px flex-1 bg-[#1B1E21]" />
                  <span className="text-[10.5px] font-mono uppercase tracking-wider text-[#454A4F]">or</span>
                  <div className="h-px flex-1 bg-[#1B1E21]" />
                </div>

                {/* Google sign-in removed — using email/password for now */}
              </div>
            </div>

            <p className="text-center text-[13.5px] text-[#5B6066] mt-7" style={{ margin: 15 }}>
              Already have an account?{' '}
              <Link to="/login" className="text-[#D7D9DC] font-medium hover:text-emerald-400 transition-colors">Sign in</Link>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Register;