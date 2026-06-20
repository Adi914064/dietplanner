import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Signup() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [errors, setErrors] = useState({});
  const [showPw, setShowPw] = useState(false);

  function validate() {
    const errs = {};
    if (!form.name.trim()) errs.name = "Please enter your name";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = "Please enter a valid email";
    if (form.password.length < 6) errs.password = "Password must be at least 6 characters";
    if (form.confirm !== form.password) errs.confirm = "Passwords do not match";
    return errs;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    const users = JSON.parse(localStorage.getItem("np_users") || "[]");
    if (users.some((u) => u.email === form.email)) {
      setErrors({ email: "An account with this email already exists" });
      return;
    }

    const newUser = { name: form.name, email: form.email, password: form.password };
    users.push(newUser);
    localStorage.setItem("np_users", JSON.stringify(users));
    login({ name: newUser.name, email: newUser.email });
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
            Create Your Account
          </h1>
          <p className="text-[#434840] dark:text-white/70">Start your personalized nutrition journey today.</p>
        </div>

        <div className="bg-white dark:bg-[#1f2118] rounded-2xl p-8 shadow-xl border border-[#C1D5C0]/30 dark:border-white/10">
          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <div>
              <label className="block text-[#1b1c1a] dark:text-white font-semibold mb-2 text-sm">Full Name</label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Aditya Sharma"
                className="w-full px-4 py-3 border-2 border-[#C1D5C0] rounded-xl focus:border-[#43643d] focus:outline-none transition-colors bg-white dark:bg-[#1f2118] dark:text-white"
              />
              {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
            </div>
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
                  placeholder="At least 6 characters"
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
            <div>
              <label className="block text-[#1b1c1a] dark:text-white font-semibold mb-2 text-sm">Confirm Password</label>
              <input
                type={showPw ? "text" : "password"}
                value={form.confirm}
                onChange={(e) => setForm({ ...form, confirm: e.target.value })}
                placeholder="Re-enter your password"
                className="w-full px-4 py-3 border-2 border-[#C1D5C0] rounded-xl focus:border-[#43643d] focus:outline-none transition-colors bg-white dark:bg-[#1f2118] dark:text-white"
              />
              {errors.confirm && <p className="text-red-500 text-sm mt-1">{errors.confirm}</p>}
            </div>
            <button
              type="submit"
              className="w-full bg-[#FF7F50] hover:bg-opacity-90 text-white py-3.5 rounded-xl font-semibold text-lg shadow-lg transition-all hover:scale-[1.02]"
            >
              Create Account
            </button>
          </form>
        </div>

        <p className="text-center text-[#434840] dark:text-white/70 mt-6">
          Already have an account?{" "}
          <Link to="/login" className="text-[#43643d] font-semibold hover:underline">
            Log In
          </Link>
        </p>
      </div>
    </div>
  );
}
