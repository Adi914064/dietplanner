import { Link } from "react-router-dom";

const VALUES = [
  { icon: "🎯", title: "Personalized", desc: "Every recommendation adapts to your age, weight, and goals — never one-size-fits-all advice." },
  { icon: "🔬", title: "Evidence-Based", desc: "Our tips and tools are grounded in real nutrition science, not fad-diet hype." },
  { icon: "🤖", title: "AI-Powered", desc: "We use advanced AI to generate diet plans in seconds, saving you hours of research." },
  { icon: "🌍", title: "Accessible", desc: "100% free, no signup required to explore — built for everyone, everywhere." },
];

const TEAM = [
  { name: "Groq AI Engine", role: "Instant Diet Generation", emoji: "🤖" },
  { name: "React + Vite", role: "Fast, Modern Front-End", emoji: "⚛️" },
  { name: "You", role: "Feedback Shapes Every Update", emoji: "💬" },
];

export default function About() {
  return (
    <div className="px-4 md:px-10 max-w-[1280px] mx-auto py-16">
      <div className="text-center mb-16">
        <span className="inline-block bg-[#C1D5C0]/30 dark:bg-white/10 text-[#43643d] dark:text-[#8fc78a] px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
          🌿 Our Story
        </span>
        <h1 className="text-4xl md:text-5xl font-bold text-[#1b1c1a] dark:text-white mb-6" style={{ fontFamily: "'Quicksand', sans-serif" }}>
          Making Healthy Eating <span className="text-[#43643d]">Simple</span>
        </h1>
        <p className="text-lg text-[#434840] dark:text-white/70 max-w-2xl mx-auto">
          NutriPlan was built on a simple idea: nutrition advice shouldn't be complicated, expensive, or one-size-fits-all.
          We combine AI with proven nutrition principles to give you a plan you'll actually stick to.
        </p>
      </div>

      <div className="flex flex-col md:flex-row items-center gap-12 mb-24">
        <div className="flex-1">
          <img
            className="rounded-3xl shadow-2xl w-full h-[360px] object-cover"
            src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=900&q=80"
            alt="Fresh healthy ingredients"
          />
        </div>
        <div className="flex-1">
          <h2 className="text-3xl font-bold text-[#1b1c1a] dark:text-white mb-4" style={{ fontFamily: "'Quicksand', sans-serif" }}>
            Why We Built NutriPlan
          </h2>
          <p className="text-[#434840] dark:text-white/70 leading-relaxed mb-4">
            Most diet apps either overwhelm you with tracking or oversimplify with generic advice. We wanted something
            different — a tool that listens to your numbers (age, weight, goals) and gives you a real, usable plan
            in seconds, backed by an easy BMI check so you always know where you stand.
          </p>
          <p className="text-[#434840] dark:text-white/70 leading-relaxed">
            Whether you're chasing weight loss, muscle gain, or just trying to eat a little better, NutriPlan meets
            you where you are — no judgment, no jargon, no subscriptions.
          </p>
        </div>
      </div>

      {/* Values */}
      <div className="mb-24">
        <h2 className="text-3xl md:text-4xl font-bold text-[#1b1c1a] dark:text-white text-center mb-12" style={{ fontFamily: "'Quicksand', sans-serif" }}>
          What We Stand For
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {VALUES.map((v) => (
            <div key={v.title} className="bg-white dark:bg-[#1f2118] rounded-2xl p-8 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all border border-[#C1D5C0]/30 dark:border-white/10 text-center">
              <div className="text-4xl mb-4">{v.icon}</div>
              <h3 className="text-lg font-bold text-[#1b1c1a] dark:text-white mb-2" style={{ fontFamily: "'Quicksand', sans-serif" }}>{v.title}</h3>
              <p className="text-sm text-[#434840] dark:text-white/70 leading-relaxed">{v.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Founder Section */}
      <div className="mb-24">
        <div className="text-center mb-12">
          <span className="inline-block bg-[#C1D5C0]/30 dark:bg-white/10 text-[#43643d] dark:text-[#8fc78a] px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
            👋 Meet the Founder
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#1b1c1a] dark:text-white" style={{ fontFamily: "'Quicksand', sans-serif" }}>
            Built Solo, by a Student Who Wanted Better Tools
          </h2>
        </div>

        <div className="bg-white dark:bg-[#1f2118] rounded-3xl p-8 md:p-12 shadow-xl border border-[#C1D5C0]/30 dark:border-white/10">
          <div className="flex flex-col md:flex-row gap-10 items-start">
            <div className="w-full md:w-64 flex-shrink-0 text-center">
              <div className="w-40 h-40 mx-auto rounded-full bg-gradient-to-br from-[#43643d] to-[#5a7f53] flex items-center justify-center text-7xl shadow-lg mb-4">
                👨‍💻
              </div>
              <h3 className="text-xl font-bold text-[#1b1c1a] dark:text-white" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                Aditya
              </h3>
              <p className="text-[#43643d] dark:text-[#8fc78a] font-semibold text-sm">Founder & Developer</p>
              <p className="text-[#434840] dark:text-white/60 text-sm mt-1">B.Tech CSE, SRMCEM Lucknow</p>
              <p className="text-[#434840] dark:text-white/60 text-sm">Batch 2023–2027</p>
            </div>

            <div className="flex-1">
              <h4 className="font-bold text-[#1b1c1a] dark:text-white mb-2" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                The Journey
              </h4>
              <p className="text-[#434840] dark:text-white/70 leading-relaxed mb-4">
                I'm a Computer Science student at Shri Ramswaroop Memorial College of Engineering and Management,
                Lucknow, and NutriPlan started as a personal project to sharpen my full-stack skills while building
                something I'd actually use. I hold a Full Stack Web Development with Python certification from SRDT,
                and I built NutriPlan end-to-end — from the React + Vite front-end to wiring up the Groq AI API for
                instant diet generation — entirely on my own, with no team and no funding.
              </p>
              <p className="text-[#434840] dark:text-white/70 leading-relaxed mb-6">
                What began as a single-page demo grew into a full multi-page product with authentication, a personal
                dashboard, a calorie tracker, and dark mode — each feature added as I learned it, shipped it, and
                tested it on real users. It's as much a learning log as it is a product.
              </p>

              <h4 className="font-bold text-[#1b1c1a] dark:text-white mb-3" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                Skills & Stack
              </h4>
              <div className="flex flex-wrap gap-2 mb-6">
                {["React", "Vite", "JavaScript", "Tailwind CSS", "Node.js / MERN", "Groq AI API", "Git & GitHub", "DSA (C++/Java)", "MySQL"].map((skill) => (
                  <span
                    key={skill}
                    className="bg-[#C1D5C0]/30 dark:bg-white/10 text-[#43643d] dark:text-[#8fc78a] px-4 py-1.5 rounded-full text-sm font-semibold"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              <h4 className="font-bold text-[#1b1c1a] dark:text-white mb-2" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                The Mission
              </h4>
              <p className="text-[#434840] dark:text-white/70 leading-relaxed">
                I believe student-built products can be just as polished as anything from a funded startup — they
                just take more late nights. My goal with NutriPlan is to keep it free, fast, and genuinely useful,
                while using it as a live portfolio piece that shows real product thinking, not just a tutorial clone.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Powered By */}
      <div className="mb-24">
        <h2 className="text-3xl md:text-4xl font-bold text-[#1b1c1a] dark:text-white text-center mb-12" style={{ fontFamily: "'Quicksand', sans-serif" }}>
          What Powers NutriPlan
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {TEAM.map((m) => (
            <div key={m.name} className="bg-white dark:bg-[#1f2118] rounded-2xl p-8 shadow-lg text-center border border-[#C1D5C0]/30 dark:border-white/10">
              <div className="w-20 h-20 rounded-full bg-[#C1D5C0]/30 dark:bg-white/10 flex items-center justify-center text-4xl mx-auto mb-4">
                {m.emoji}
              </div>
              <h3 className="font-bold text-[#1b1c1a] dark:text-white" style={{ fontFamily: "'Quicksand', sans-serif" }}>{m.name}</h3>
              <p className="text-sm text-[#43643d] dark:text-[#8fc78a]">{m.role}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-gradient-to-br from-[#43643d] to-[#5a7f53] rounded-3xl p-8 md:p-16 text-center shadow-2xl">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4" style={{ fontFamily: "'Quicksand', sans-serif" }}>
          Ready to start your journey?
        </h2>
        <p className="text-white/90 max-w-xl mx-auto mb-8">
          Create a free account and get your first AI-powered diet plan in under a minute.
        </p>
        <Link
          to="/signup"
          className="inline-block bg-[#FF7F50] text-white px-8 py-4 rounded-full font-semibold shadow-lg hover:scale-105 transition-transform"
        >
          Get Started Free
        </Link>
      </div>
    </div>
  );
}
