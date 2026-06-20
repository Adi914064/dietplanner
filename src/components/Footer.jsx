import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-[#1b1c1a] dark:bg-[#0d0e09] text-white py-12 border-t border-white/5">
      <div className="px-4 md:px-10 max-w-[1280px] mx-auto">
        <div className="grid md:grid-cols-5 gap-8 mb-8">
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold mb-4 flex items-center gap-2" style={{ fontFamily: "'Quicksand', sans-serif" }}>
              <span>🌿</span> NutriPlan
            </h3>
            <p className="text-white/70 leading-relaxed max-w-sm">
              Your trusted partner in personalized nutrition and healthy living — built solo, powered by AI.
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-4">Explore</h4>
            <ul className="space-y-2">
              <li><Link to="/tools" className="text-white/70 hover:text-white transition-colors">Tools</Link></li>
              <li><Link to="/tracker" className="text-white/70 hover:text-white transition-colors">Calorie Tracker</Link></li>
              <li><Link to="/meal-plans" className="text-white/70 hover:text-white transition-colors">Meal Plans</Link></li>
              <li><Link to="/blog" className="text-white/70 hover:text-white transition-colors">Blog</Link></li>
              <li><Link to="/pricing" className="text-white/70 hover:text-white transition-colors">Pricing</Link></li>
              <li><Link to="/faq" className="text-white/70 hover:text-white transition-colors">FAQ</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Company</h4>
            <ul className="space-y-2">
              <li><Link to="/about" className="text-white/70 hover:text-white transition-colors">About / Founder</Link></li>
              <li><Link to="/contact" className="text-white/70 hover:text-white transition-colors">Contact</Link></li>
              <li><Link to="/dashboard" className="text-white/70 hover:text-white transition-colors">Dashboard</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Account</h4>
            <ul className="space-y-2">
              <li><Link to="/login" className="text-white/70 hover:text-white transition-colors">Log In</Link></li>
              <li><Link to="/signup" className="text-white/70 hover:text-white transition-colors">Sign Up</Link></li>
            </ul>
            <div className="flex gap-3 mt-5">
              <a href="#" className="w-9 h-9 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors">
                <span className="text-lg">📘</span>
              </a>
              <a href="#" className="w-9 h-9 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors">
                <span className="text-lg">📸</span>
              </a>
              <a href="#" className="w-9 h-9 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors">
                <span className="text-lg">🐦</span>
              </a>
            </div>
          </div>
        </div>
        <div className="border-t border-white/10 pt-8 text-center text-white/70">
          <p>&copy; 2026 NutriPlan. All rights reserved. Built with ❤️ by Aditya for healthier living.</p>
        </div>
      </div>
    </footer>
  );
}
