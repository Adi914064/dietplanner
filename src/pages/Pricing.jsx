import { Link } from "react-router-dom";

const PLANS = [
  {
    name: "Free",
    price: "₹0",
    period: "forever",
    desc: "Everything you need to get started with smarter eating.",
    features: [
      "Unlimited BMI calculations",
      "AI Diet Generator (1-day plans)",
      "Calorie Tracker",
      "Browse all meal plans & blog",
      "Light & dark mode",
    ],
    cta: "Get Started Free",
    to: "/signup",
    highlight: false,
  },
  {
    name: "Premium",
    price: "₹99",
    period: "/month",
    desc: "For people serious about hitting their goals consistently.",
    features: [
      "Everything in Free",
      "Save unlimited diet plans to Dashboard",
      "7-day meal plan generation",
      "Priority AI response speed",
      "Weekly progress summary email",
      "Early access to new tools",
    ],
    cta: "Upgrade to Premium",
    to: "/signup",
    highlight: true,
  },
];

export default function Pricing() {
  return (
    <div className="px-4 md:px-10 max-w-[1100px] mx-auto py-16">
      <div className="text-center mb-16">
        <span className="inline-block bg-[#C1D5C0]/30 dark:bg-white/10 text-[#43643d] dark:text-[#8fc78a] px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
          💸 Simple Pricing
        </span>
        <h1 className="text-4xl md:text-5xl font-bold text-[#1b1c1a] dark:text-white mb-4" style={{ fontFamily: "'Quicksand', sans-serif" }}>
          Start Free, Upgrade Anytime
        </h1>
        <p className="text-lg text-[#434840] dark:text-white/70 max-w-2xl mx-auto">
          No hidden fees. No credit card required to start. Cancel Premium whenever you like.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {PLANS.map((plan) => (
          <div
            key={plan.name}
            className={`rounded-3xl p-8 md:p-10 shadow-xl relative ${
              plan.highlight
                ? "bg-gradient-to-br from-[#43643d] to-[#5a7f53] text-white scale-[1.02] md:scale-105"
                : "bg-white dark:bg-[#1f2118] border border-[#C1D5C0]/30 dark:border-white/10"
            }`}
          >
            {plan.highlight && (
              <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#FF7F50] text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-lg">
                MOST POPULAR
              </span>
            )}
            <h3
              className={`text-2xl font-bold mb-1 ${plan.highlight ? "text-white" : "text-[#1b1c1a] dark:text-white"}`}
              style={{ fontFamily: "'Quicksand', sans-serif" }}
            >
              {plan.name}
            </h3>
            <p className={`mb-6 ${plan.highlight ? "text-white/80" : "text-[#434840] dark:text-white/70"}`}>{plan.desc}</p>
            <div className="mb-8">
              <span className={`text-5xl font-bold ${plan.highlight ? "text-white" : "text-[#1b1c1a] dark:text-white"}`} style={{ fontFamily: "'Quicksand', sans-serif" }}>
                {plan.price}
              </span>
              <span className={plan.highlight ? "text-white/70" : "text-[#434840] dark:text-white/60"}> {plan.period}</span>
            </div>
            <ul className="space-y-3 mb-10">
              {plan.features.map((f) => (
                <li key={f} className="flex items-start gap-3">
                  <span className={plan.highlight ? "text-[#FF7F50]" : "text-[#43643d] dark:text-[#8fc78a]"}>✓</span>
                  <span className={plan.highlight ? "text-white/90" : "text-[#434840] dark:text-white/80"}>{f}</span>
                </li>
              ))}
            </ul>
            <Link
              to={plan.to}
              className={`block text-center py-4 rounded-full font-semibold transition-all hover:scale-[1.02] shadow-lg ${
                plan.highlight
                  ? "bg-[#FF7F50] text-white"
                  : "bg-[#43643d] dark:bg-[#8fc78a] text-white dark:text-[#15170f]"
              }`}
            >
              {plan.cta}
            </Link>
          </div>
        ))}
      </div>

      <p className="text-center text-sm text-[#434840] dark:text-white/50 mt-10">
        🚧 Premium is in active development as a portfolio feature — payments are not yet processed.
      </p>
    </div>
  );
}
