import { Link } from "react-router-dom";

const TIPS = [
  { icon: "🥗", title: "Balance Your Plate", desc: "Fill half with colorful veggies, a quarter with lean protein, and the rest with whole grains to optimize nutrition." },
  { icon: "💧", title: "Hydrate Regularly", desc: "Aim for 8-10 glasses of water daily; proper hydration boosts metabolism and keeps your skin glowing." },
  { icon: "🚶", title: "Move After Meals", desc: "A short 10-minute walk after eating can aid digestion and stabilize blood sugar levels effectively." },
  { icon: "🍳", title: "Prep in Batches", desc: "Spend a couple of hours on weekends prepping meals—saves time and helps you stay on track all week." },
  { icon: "😴", title: "Prioritize Sleep", desc: "Quality sleep (7-9 hours) helps regulate hunger hormones and reduces cravings for junk food." },
  { icon: "🥜", title: "Snack Smarter", desc: "Choose nuts, fruits, or yogurt over chips and cookies to keep energy levels steady throughout the day." },
];

const STATS = [
  { value: "15K+", label: "Plans Generated" },
  { value: "4.9★", label: "Average Rating" },
  { value: "100%", label: "Free to Use" },
  { value: "24/7", label: "AI Availability" },
];

const TESTIMONIALS = [
  { name: "Sarah L.", role: "Fitness Enthusiast", text: "NutriPlan made it so easy to stick to my weight-loss goals. The meal plans are delicious and the BMI calculator keeps me on track!", rating: 5 },
  { name: "Raj K.", role: "Busy Professional", text: "I love how I can get a personalized diet plan in seconds. No more guessing what to eat—NutriPlan does the thinking for me.", rating: 5 },
  { name: "Emily T.", role: "New Mom", text: "The vegan options are fantastic! I never realized eating healthy could be this tasty and straightforward. Highly recommend!", rating: 5 },
];

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="px-4 md:px-10 max-w-[1280px] mx-auto py-16 md:py-28 flex flex-col md:flex-row items-center gap-12">
        <div className="flex-1 text-center md:text-left">
          <span className="inline-block bg-[#C1D5C0]/30 dark:bg-white/10 text-[#43643d] dark:text-[#8fc78a] px-4 py-1.5 rounded-full text-sm font-semibold mb-6 animate-fade-in">
            ✨ Simplifying Nutrition for You
          </span>
          <h1 className="text-5xl md:text-6xl font-bold text-[#1b1c1a] dark:text-white leading-tight mb-6" style={{ fontFamily: "'Quicksand', sans-serif" }}>
            Eat Smart, <br /><span className="text-[#43643d]">Live Better</span>
          </h1>
          <p className="text-lg text-[#434840] dark:text-white/70 max-w-xl mb-10">
            Discover personalized meal plans, expert nutrition advice, and intuitive tools designed to help you reach your health goals without the stress of clinical diets.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <Link
              to="/tools"
              className="bg-[#FF7F50] text-white px-8 py-4 rounded-full text-lg font-semibold shadow-lg hover:scale-105 hover:shadow-xl transition-all text-center"
            >
              Get My Free Diet Plan
            </Link>
            <Link
              to="/meal-plans"
              className="border-2 border-[#43643d] text-[#43643d] px-8 py-4 rounded-full text-lg font-semibold hover:bg-[#43643d]/5 transition-colors text-center"
            >
              Explore Plans
            </Link>
          </div>

          <div className="grid grid-cols-4 gap-4 mt-14 max-w-lg mx-auto md:mx-0">
            {STATS.map((s) => (
              <div key={s.label} className="text-center md:text-left">
                <p className="text-2xl font-bold text-[#43643d]" style={{ fontFamily: "'Quicksand', sans-serif" }}>{s.value}</p>
                <p className="text-xs text-[#434840] dark:text-white/70 mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="flex-1 relative w-full h-[400px] md:h-[500px]">
          <div className="absolute -top-6 -right-6 w-32 h-32 bg-[#FF7F50]/20 rounded-full blur-2xl" />
          <div className="absolute -bottom-6 -left-6 w-40 h-40 bg-[#43643d]/20 rounded-full blur-2xl" />
          <div className="absolute inset-0 bg-[#C1D5C0] rounded-3xl overflow-hidden shadow-2xl">
            <img
              className="w-full h-full object-cover"
              src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&q=80"
              alt="Healthy Mediterranean bowl"
            />
          </div>
        </div>
      </section>

      {/* Diet Tips Grid Section */}
      <section className="px-4 md:px-10 max-w-[1280px] mx-auto py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[#1b1c1a] dark:text-white mb-4" style={{ fontFamily: "'Quicksand', sans-serif" }}>
            Diet Tips You Can Trust
          </h2>
          <p className="text-lg text-[#434840] dark:text-white/70 max-w-2xl mx-auto">
            Evidence-based advice to help you build sustainable habits—not crash diets or passing trends.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TIPS.map((tip) => (
            <div key={tip.title} className="group bg-white dark:bg-[#1f2118] rounded-2xl p-8 shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 border border-[#C1D5C0]/30 dark:border-white/10">
              <div className="text-5xl mb-4 group-hover:scale-110 transition-transform inline-block">{tip.icon}</div>
              <h3 className="text-xl font-bold text-[#1b1c1a] dark:text-white mb-3" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                {tip.title}
              </h3>
              <p className="text-[#434840] dark:text-white/70 leading-relaxed">{tip.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="px-4 md:px-10 max-w-[1280px] mx-auto py-10">
        <div className="bg-gradient-to-br from-[#43643d] to-[#5a7f53] rounded-3xl p-8 md:p-14 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6 text-white">
          <div>
            <h3 className="text-2xl md:text-3xl font-bold mb-2" style={{ fontFamily: "'Quicksand', sans-serif" }}>
              Ready for a plan made just for you?
            </h3>
            <p className="opacity-90">Try our free AI Diet Generator & BMI Calculator — takes less than a minute.</p>
          </div>
          <Link
            to="/tools"
            className="bg-[#FF7F50] text-white px-8 py-4 rounded-full font-semibold shadow-lg hover:scale-105 transition-transform whitespace-nowrap"
          >
            Try the Tools →
          </Link>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="px-4 md:px-10 max-w-[1280px] mx-auto py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[#1b1c1a] dark:text-white mb-4" style={{ fontFamily: "'Quicksand', sans-serif" }}>
            What Our Users Say
          </h2>
          <p className="text-lg text-[#434840] dark:text-white/70 max-w-2xl mx-auto">
            Real people, real results. See how NutriPlan has transformed lives and eating habits.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t) => (
            <div key={t.name} className="bg-white dark:bg-[#1f2118] rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow border border-[#C1D5C0]/30 dark:border-white/10">
              <div className="flex gap-1 mb-4">
                {Array(t.rating).fill(0).map((_, i) => (
                  <span key={i} className="text-[#E1AD01] text-xl">★</span>
                ))}
              </div>
              <p className="text-[#434840] dark:text-white/70 leading-relaxed mb-6 italic">"{t.text}"</p>
              <div>
                <p className="font-bold text-[#1b1c1a] dark:text-white">{t.name}</p>
                <p className="text-sm text-[#43643d]">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="px-4 md:px-10 max-w-[1280px] mx-auto py-20">
        <div className="bg-gradient-to-r from-[#43643d] to-[#5a7f53] rounded-3xl p-8 md:p-16 text-center shadow-2xl">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4" style={{ fontFamily: "'Quicksand', sans-serif" }}>
            Stay in the Loop
          </h2>
          <p className="text-lg text-white/90 max-w-2xl mx-auto mb-8">
            Subscribe to our newsletter for weekly meal ideas, nutrition tips, and exclusive content delivered straight to your inbox.
          </p>
          <form className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto" onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              placeholder="Enter your email"
              required
              className="flex-1 px-6 py-4 rounded-full focus:outline-none focus:ring-4 focus:ring-white/50 transition-all"
            />
            <button
              type="submit"
              className="bg-[#FF7F50] hover:bg-opacity-90 text-white px-8 py-4 rounded-full font-semibold shadow-lg transition-all hover:scale-105"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </>
  );
}
