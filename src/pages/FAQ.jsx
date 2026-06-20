import { useState } from "react";
import { Link } from "react-router-dom";

const FAQS = [
  {
    q: "Is NutriPlan really free to use?",
    a: "Yes — the BMI calculator, AI diet generator, calorie tracker, and meal plan library are all free. We also offer an optional Premium tier for power users who want extra history and export options.",
  },
  {
    q: "How does the AI Diet Generator work?",
    a: "You enter your age, weight, fitness goal, and dietary preference. We send that to an AI model (via the Groq API) which generates a complete 1-day meal plan with breakfast, lunch, dinner, and snacks in seconds.",
  },
  {
    q: "Why is non-vegetarian only available on certain days?",
    a: "This is a deliberate design choice for the demo to showcase conditional logic — vegetarian is always available, while non-veg options unlock on Tuesday, Thursday, and Saturday.",
  },
  {
    q: "Do I need an account to use the tools?",
    a: "No — the BMI Calculator and AI Diet Generator work without signing up. Creating a free account lets you save diet plans to your Dashboard and track your calorie log across sessions.",
  },
  {
    q: "Is my data stored on a server?",
    a: "Currently, accounts and saved plans are stored locally in your browser (localStorage) — nothing is sent to an external database. This keeps things fast and private for this version of the app.",
  },
  {
    q: "Can I track my daily calories?",
    a: "Yes — the Calorie Tracker page lets you log foods and their calories throughout the day, see your running total, and clear your log whenever you want.",
  },
  {
    q: "Who built NutriPlan?",
    a: "NutriPlan is a solo project by Aditya, a B.Tech CSE student, built using React, Vite, and the Groq AI API. Read the full story on the About page.",
  },
  {
    q: "How do I report a bug or suggest a feature?",
    a: "Head to the Contact page and send a message — every suggestion is read and considered for future updates.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="px-4 md:px-10 max-w-[800px] mx-auto py-16">
      <div className="text-center mb-14">
        <span className="inline-block bg-[#C1D5C0]/30 dark:bg-white/10 text-[#43643d] dark:text-[#8fc78a] px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
          ❓ Got Questions?
        </span>
        <h1 className="text-4xl md:text-5xl font-bold text-[#1b1c1a] dark:text-white mb-4" style={{ fontFamily: "'Quicksand', sans-serif" }}>
          Frequently Asked Questions
        </h1>
        <p className="text-lg text-[#434840] dark:text-white/70">
          Everything you need to know about NutriPlan, answered.
        </p>
      </div>

      <div className="space-y-4">
        {FAQS.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={item.q}
              className="bg-white dark:bg-[#1f2118] rounded-2xl shadow-lg border border-[#C1D5C0]/30 dark:border-white/10 overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                className="w-full flex justify-between items-center gap-4 text-left px-6 py-5"
              >
                <span className="font-semibold text-[#1b1c1a] dark:text-white">{item.q}</span>
                <span
                  className={`text-2xl text-[#43643d] dark:text-[#8fc78a] flex-shrink-0 transition-transform duration-300 ${
                    isOpen ? "rotate-45" : ""
                  }`}
                >
                  +
                </span>
              </button>
              <div
                className={`px-6 overflow-hidden transition-all duration-300 ${
                  isOpen ? "max-h-60 pb-5" : "max-h-0"
                }`}
              >
                <p className="text-[#434840] dark:text-white/70 leading-relaxed">{item.a}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="text-center mt-16 bg-[#C1D5C0]/20 dark:bg-white/5 rounded-2xl p-10 border border-[#C1D5C0]/40 dark:border-white/10">
        <h2 className="text-xl font-bold text-[#1b1c1a] dark:text-white mb-2" style={{ fontFamily: "'Quicksand', sans-serif" }}>
          Still have a question?
        </h2>
        <p className="text-[#434840] dark:text-white/70 mb-6">We're happy to help — just reach out.</p>
        <Link
          to="/contact"
          className="inline-block bg-[#FF7F50] text-white px-8 py-3.5 rounded-full font-semibold shadow-lg hover:scale-105 transition-transform"
        >
          Contact Us
        </Link>
      </div>
    </div>
  );
}
