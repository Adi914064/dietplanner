import { useState, useEffect } from "react";
import { Link, Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Dashboard() {
  const { user } = useAuth();
  const [plans, setPlans] = useState([]);

  useEffect(() => {
    if (!user) return;
    const stored = localStorage.getItem(`np_plans_${user.email}`);
    setPlans(stored ? JSON.parse(stored) : []);
  }, [user]);

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  function deletePlan(id) {
    const updated = plans.filter((p) => p.id !== id);
    setPlans(updated);
    localStorage.setItem(`np_plans_${user.email}`, JSON.stringify(updated));
  }

  return (
    <div className="px-4 md:px-10 max-w-[1100px] mx-auto py-16">
      <div className="mb-12">
        <span className="inline-block bg-[#C1D5C0]/30 dark:bg-white/10 text-[#43643d] dark:text-[#8fc78a] px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
          📊 Your Dashboard
        </span>
        <h1 className="text-4xl md:text-5xl font-bold text-[#1b1c1a] dark:text-white mb-2" style={{ fontFamily: "'Quicksand', sans-serif" }}>
          Welcome back, {user.name.split(" ")[0]} 👋
        </h1>
        <p className="text-lg text-[#434840] dark:text-white/70">{user.email}</p>
      </div>

      {/* Quick actions */}
      <div className="grid sm:grid-cols-3 gap-6 mb-14">
        <Link
          to="/tools"
          className="bg-gradient-to-br from-[#FF7F50] to-[#ff9a7a] text-white rounded-2xl p-6 shadow-lg hover:scale-[1.02] transition-transform"
        >
          <p className="text-3xl mb-2">🤖</p>
          <p className="font-bold">Generate New Plan</p>
          <p className="text-sm opacity-90 mt-1">AI diet generator</p>
        </Link>
        <Link
          to="/tracker"
          className="bg-gradient-to-br from-[#43643d] to-[#5a7f53] text-white rounded-2xl p-6 shadow-lg hover:scale-[1.02] transition-transform"
        >
          <p className="text-3xl mb-2">🔥</p>
          <p className="font-bold">Log Calories</p>
          <p className="text-sm opacity-90 mt-1">Track today's intake</p>
        </Link>
        <Link
          to="/meal-plans"
          className="bg-white dark:bg-[#1f2118] border border-[#C1D5C0]/40 dark:border-white/10 text-[#1b1c1a] dark:text-white rounded-2xl p-6 shadow-lg hover:scale-[1.02] transition-transform"
        >
          <p className="text-3xl mb-2">🍽️</p>
          <p className="font-bold">Browse Meal Plans</p>
          <p className="text-sm text-[#434840] dark:text-white/60 mt-1">Curated ideas</p>
        </Link>
      </div>

      {/* Saved plans */}
      <h2 className="text-2xl font-bold text-[#1b1c1a] dark:text-white mb-6" style={{ fontFamily: "'Quicksand', sans-serif" }}>
        Saved Diet Plans ({plans.length})
      </h2>

      {plans.length === 0 ? (
        <div className="bg-[#C1D5C0]/20 dark:bg-white/5 border-2 border-dashed border-[#C1D5C0] dark:border-white/15 rounded-2xl p-12 text-center">
          <p className="text-5xl mb-4">📭</p>
          <p className="text-[#434840] dark:text-white/70 mb-6">
            You haven't saved any diet plans yet. Generate one and hit "Save This Plan".
          </p>
          <Link
            to="/tools"
            className="inline-block bg-[#FF7F50] text-white px-7 py-3 rounded-full font-semibold shadow-lg hover:scale-105 transition-transform"
          >
            Generate a Plan
          </Link>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-6">
          {plans.map((plan) => (
            <div key={plan.id} className="bg-white dark:bg-[#1f2118] rounded-2xl p-6 shadow-lg border border-[#C1D5C0]/30 dark:border-white/10">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <p className="text-sm text-[#43643d] dark:text-[#8fc78a] font-semibold">
                    {new Date(plan.id).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                  </p>
                  <p className="text-xs text-[#434840] dark:text-white/50 mt-0.5">
                    Goal: {plan.goal} • {plan.preference === "veg" ? "Vegetarian" : "Non-Vegetarian"}
                  </p>
                </div>
                <button
                  onClick={() => deletePlan(plan.id)}
                  className="text-red-400 hover:text-red-600 transition-colors text-xl leading-none"
                  aria-label="Delete plan"
                >
                  🗑️
                </button>
              </div>
              <div className="max-h-48 overflow-y-auto text-sm text-[#434840] dark:text-white/70 leading-relaxed pr-1">
                <pre className="whitespace-pre-wrap font-sans">{plan.content}</pre>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
