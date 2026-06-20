import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [showPw, setShowPw] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    const errs = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = "Please enter a valid email";
    if (!form.password) errs.password = "Please enter your password";
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    const users = JSON.parse(localStorage.getItem("np_users") || "[]");
    const match = users.find((u) => u.email === form.email && u.password === form.password);

    if (!match) {
      setErrors({ general: "Invalid email or password. Please try again or sign up." });
      return;
    }

    login({ name: match.name, email: match.email });
    navigate("/");
  }

  return (
    <div className="px-4 md:px-10 max-w-[1280px] mx-auto py-16 md:py-24 flex justify-center">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link to="/" className="text-3xl font-bold text-[#43643d]" style={{ fontFamily: "'Quicksand', sans-serif" }}>
            🌿 NutriPlan
          </Link>
          <h1 className="text-2xl font-bold text-[#1b1c1a] dark:text-white mt-6 mb-2" style={{ fontFamily: "'Quicksand', sans-serif" }}>
            Welcome Back
          </h1>
          <p className="text-[#434840] dark:text-white/70">Log in to access your personalized diet plans.</p>
        </div>

        <div className="bg-white dark:bg-[#1f2118] rounded-2xl p-8 shadow-xl border border-[#C1D5C0]/30 dark:border-white/10">
          {errors.general && (
            <div className="mb-5 p-3 bg-red-50 border-2 border-red-200 rounded-xl text-red-600 text-sm font-semibold text-center">
              ⚠️ {errors.general}
            </div>
          )}
          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <div>
              <label className="block text-[#1b1c1a] dark:text-white font-semibold mb-2 text-sm">Email</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@example.com"
                className="w-full px-4 py-3 border-2 border-[#C1D5C0] rounded-xl focus:border-[#43643d] focus:outline-none transition-colors bg-white dark:bg-[#1f2118] dark:text-white"
              />
              {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
            </div>
            <div>
              <label className="block text-[#1b1c1a] dark:text-white font-semibold mb-2 text-sm">Password</label>
              <div className="relative">
                <input
                  type={showPw ? "text" : "password"}
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  placeholder="Your password"
                  className="w-full px-4 py-3 border-2 border-[#C1D5C0] rounded-xl focus:border-[#43643d] focus:outline-none transition-colors bg-white dark:bg-[#1f2118] dark:text-white pr-12"
                />
                <button
                  type="button"
                  onClick={() => setShowPw(!showPw)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-[#43643d] font-semibold"
                >
                  {showPw ? "Hide" : "Show"}
                </button>
              </div>
              {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password}</p>}
            </div>
            <button
              type="submit"
              className="w-full bg-[#FF7F50] hover:bg-opacity-90 text-white py-3.5 rounded-xl font-semibold text-lg shadow-lg transition-all hover:scale-[1.02]"
            >
              Log In
            </button>
          </form>
        </div>

        <p className="text-center text-[#434840] dark:text-white/70 mt-6">
          Don't have an account?{" "}
          <Link to="/signup" className="text-[#43643d] font-semibold hover:underline">
            Sign Up
          </Link>
        </p>
      </div>
    </div>
  );
}
