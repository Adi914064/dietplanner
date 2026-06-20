import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  function validate() {
    const errs = {};
    if (!form.name.trim()) errs.name = "Please enter your name";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = "Please enter a valid email";
    if (form.message.trim().length < 10) errs.message = "Message should be at least 10 characters";
    return errs;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length === 0) {
      setSent(true);
      setForm({ name: "", email: "", message: "" });
      setTimeout(() => setSent(false), 4000);
    }
  }

  return (
    <div className="px-4 md:px-10 max-w-[1280px] mx-auto py-16">
      <div className="text-center mb-16">
        <span className="inline-block bg-[#C1D5C0]/30 dark:bg-white/10 text-[#43643d] dark:text-[#8fc78a] px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
          💬 Get In Touch
        </span>
        <h1 className="text-4xl md:text-5xl font-bold text-[#1b1c1a] dark:text-white mb-4" style={{ fontFamily: "'Quicksand', sans-serif" }}>
          We'd Love to Hear From You
        </h1>
        <p className="text-lg text-[#434840] dark:text-white/70 max-w-2xl mx-auto">
          Questions, feedback, or partnership ideas — send us a message and we'll get back to you soon.
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-12 items-start">
        <div className="flex-1 w-full bg-white dark:bg-[#1f2118] rounded-2xl p-8 md:p-12 shadow-xl border border-[#C1D5C0]/30 dark:border-white/10">
          {sent && (
            <div className="mb-6 p-4 bg-[#C1D5C0]/20 dark:bg-white/5 border-2 border-[#43643d] rounded-xl text-[#43643d] font-semibold text-center animate-fade-in">
              ✅ Thanks! Your message has been sent.
            </div>
          )}
          <form onSubmit={handleSubmit} noValidate className="space-y-6">
            <div>
              <label className="block text-[#1b1c1a] dark:text-white font-semibold mb-2">Name</label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Your full name"
                className="w-full px-4 py-3 border-2 border-[#C1D5C0] rounded-xl focus:border-[#43643d] focus:outline-none transition-colors bg-white dark:bg-[#1f2118] dark:text-white"
              />
              {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
            </div>
            <div>
              <label className="block text-[#1b1c1a] dark:text-white font-semibold mb-2">Email</label>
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
              <label className="block text-[#1b1c1a] dark:text-white font-semibold mb-2">Message</label>
              <textarea
                rows="5"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="How can we help?"
                className="w-full px-4 py-3 border-2 border-[#C1D5C0] rounded-xl focus:border-[#43643d] focus:outline-none transition-colors bg-white dark:bg-[#1f2118] dark:text-white resize-none"
              />
              {errors.message && <p className="text-red-500 text-sm mt-1">{errors.message}</p>}
            </div>
            <button
              type="submit"
              className="w-full bg-[#FF7F50] hover:bg-opacity-90 text-white py-4 rounded-xl font-semibold text-lg shadow-lg transition-all hover:scale-[1.02]"
            >
              Send Message
            </button>
          </form>
        </div>

        <div className="flex-1 w-full space-y-6">
          <div className="bg-[#C1D5C0]/20 dark:bg-white/5 rounded-2xl p-8 border border-[#C1D5C0]/40 dark:border-white/10">
            <h3 className="font-bold text-[#1b1c1a] dark:text-white mb-2 flex items-center gap-2">📧 Email Us</h3>
            <p className="text-[#434840] dark:text-white/70">support@nutriplan.app</p>
          </div>
          <div className="bg-[#C1D5C0]/20 dark:bg-white/5 rounded-2xl p-8 border border-[#C1D5C0]/40 dark:border-white/10">
            <h3 className="font-bold text-[#1b1c1a] dark:text-white mb-2 flex items-center gap-2">📍 Based In</h3>
            <p className="text-[#434840] dark:text-white/70">Lucknow, Uttar Pradesh, India</p>
          </div>
          <div className="bg-[#C1D5C0]/20 dark:bg-white/5 rounded-2xl p-8 border border-[#C1D5C0]/40 dark:border-white/10">
            <h3 className="font-bold text-[#1b1c1a] dark:text-white mb-2 flex items-center gap-2">⏱️ Response Time</h3>
            <p className="text-[#434840] dark:text-white/70">We usually reply within 24-48 hours.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
