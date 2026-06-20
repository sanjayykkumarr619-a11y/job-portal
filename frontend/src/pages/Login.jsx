import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import API_URL from "../config";

function Login() {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setMessage("");

      const res = await axios.post(
        `${API_URL}/api/auth/login`,
        {
          email: form.email,
          password: form.password,
        }
      );

      localStorage.setItem(
        "user",
        JSON.stringify({
          email: res.data.user.email,
          role: res.data.user.role,
        })
      );

      setMessage(res.data.message);

      navigate("/");
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Login failed"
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
          <div className="w-full max-w-md rounded-2xl border border-[#1B1E21] bg-[#0D0E10] p-8 mx-auto">
            <h1 className="text-3xl font-bold text-white text-center">Welcome Back</h1>

            <p className="text-center text-[#80868F] mt-2 mb-8">Sign in to continue</p>

            <form onSubmit={handleLogin} className="flex flex-col gap-4">
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={form.email}
                onChange={handleChange}
                className="w-full p-3 rounded-lg bg-[#0F1113] border border-[#222629] text-white outline-none"
              />

              <input
                type="password"
                name="password"
                placeholder="Password"
                value={form.password}
                onChange={handleChange}
                className="w-full p-3 rounded-lg bg-[#0F1113] border border-[#222629] text-white outline-none"
              />

              <button type="submit" className="w-full py-3 rounded-lg bg-emerald-400 text-black font-semibold">
                {loading ? "Logging in..." : "Login"}
              </button>

              {message && <p className="text-center text-emerald-400">{message}</p>}
            </form>

            {/* Google sign-in removed — using email/password for now */}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Login;