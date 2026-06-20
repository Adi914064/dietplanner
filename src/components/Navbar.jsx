import { useState, useEffect, useRef } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { useTheme } from "../context/ThemeContext.jsx";

const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/tools", label: "Tools" },
  { to: "/tracker", label: "Tracker" },
  { to: "/meal-plans", label: "Meal Plans" },
  { to: "/pricing", label: "Pricing" },
];

const MORE_LINKS = [
  { to: "/blog", label: "Blog" },
  { to: "/about", label: "About / Founder" },
  { to: "/faq", label: "FAQ" },
  { to: "/contact", label: "Contact" },
];

const linkClass = ({ isActive }) =>
  `relative text-sm font-semibold transition-colors pb-1 ${
    isActive
      ? "text-[#43643d] dark:text-[#8fc78a] after:absolute after:left-0 after:-bottom-0.5 after:w-full after:h-[2px] after:bg-[#FF7F50] after:rounded-full"
      : "text-[#434840] dark:text-white/70 hover:text-[#43643d] dark:hover:text-white"
  }`;

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const moreRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll);
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    function onClickOutside(e) {
      if (moreRef.current && !moreRef.current.contains(e.target)) setMoreOpen(false);
    }
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  function handleLogout() {
    logout();
    navigate("/");
  }

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/90 dark:bg-[#15170f]/90 backdrop-blur-md shadow-sm"
          : "bg-white/60 dark:bg-[#15170f]/60 backdrop-blur-sm"
      }`}
    >
      <div className="flex justify-between items-center px-4 md:px-10 py-4 max-w-[1280px] mx-auto">
        <Link
          to="/"
          className="text-2xl font-bold text-[#43643d] dark:text-[#8fc78a] flex items-center gap-2"
          style={{ fontFamily: "'Quicksand', sans-serif" }}
          onClick={() => setOpen(false)}
        >
          <span className="text-3xl">🌿</span> NutriPlan
        </Link>

        {/* Desktop links */}
        <div className="hidden lg:flex items-center gap-6">
          {NAV_LINKS.map((link) => (
            <NavLink key={link.to} to={link.to} className={linkClass}>
              {link.label}
            </NavLink>
          ))}

          {/* More dropdown */}
          <div className="relative" ref={moreRef}>
            <button
              onClick={() => setMoreOpen(!moreOpen)}
              className="flex items-center gap-1 text-sm font-semibold text-[#434840] dark:text-white/70 hover:text-[#43643d] dark:hover:text-white transition-colors"
            >
              More
              <span className={`text-xs transition-transform ${moreOpen ? "rotate-180" : ""}`}>▾</span>
            </button>
            <div
              className={`absolute right-0 mt-3 w-52 bg-white dark:bg-[#1f2118] rounded-xl shadow-2xl border border-[#C1D5C0]/30 dark:border-white/10 overflow-hidden transition-all origin-top-right ${
                moreOpen ? "opacity-100 scale-100" : "opacity-0 scale-95 pointer-events-none"
              }`}
            >
              {MORE_LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  onClick={() => setMoreOpen(false)}
                  className={({ isActive }) =>
                    `block px-5 py-3 text-sm font-semibold transition-colors ${
                      isActive
                        ? "bg-[#C1D5C0]/20 dark:bg-white/10 text-[#43643d] dark:text-[#8fc78a]"
                        : "text-[#434840] dark:text-white/70 hover:bg-[#C1D5C0]/10 dark:hover:bg-white/5"
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              {user && (
                <NavLink
                  to="/dashboard"
                  onClick={() => setMoreOpen(false)}
                  className={({ isActive }) =>
                    `block px-5 py-3 text-sm font-semibold border-t border-[#C1D5C0]/30 dark:border-white/10 transition-colors ${
                      isActive
                        ? "bg-[#C1D5C0]/20 dark:bg-white/10 text-[#43643d] dark:text-[#8fc78a]"
                        : "text-[#434840] dark:text-white/70 hover:bg-[#C1D5C0]/10 dark:hover:bg-white/5"
                    }`
                  }
                >
                  📊 Dashboard
                </NavLink>
              )}
            </div>
          </div>
        </div>

        <div className="hidden lg:flex items-center gap-3">
          <button
            onClick={toggleTheme}
            aria-label="Toggle dark mode"
            className="w-10 h-10 rounded-full flex items-center justify-center bg-[#C1D5C0]/30 dark:bg-white/10 hover:scale-110 transition-transform text-lg"
          >
            {theme === "dark" ? "☀️" : "🌙"}
          </button>
          {user ? (
            <div className="flex items-center gap-3">
              <span className="text-sm font-semibold text-[#1b1c1a] dark:text-white">
                Hi, {user.name.split(" ")[0]} 👋
              </span>
              <button
                onClick={handleLogout}
                className="border-2 border-[#43643d] dark:border-[#8fc78a] text-[#43643d] dark:text-[#8fc78a] px-5 py-2 rounded-full text-sm font-semibold hover:bg-[#43643d]/5 dark:hover:bg-white/5 transition-colors"
              >
                Logout
              </button>
            </div>
          ) : (
            <>
              <Link
                to="/login"
                className="text-[#434840] dark:text-white/70 hover:text-[#43643d] dark:hover:text-white transition-colors text-sm font-semibold"
              >
                Log In
              </Link>
              <Link
                to="/signup"
                className="bg-[#FF7F50] hover:bg-opacity-90 text-white px-6 py-2.5 rounded-full text-sm font-semibold transition-all shadow-lg hover:scale-105"
              >
                Get Started
              </Link>
            </>
          )}
        </div>

        {/* Mobile controls */}
        <div className="lg:hidden flex items-center gap-2">
          <button
            onClick={toggleTheme}
            aria-label="Toggle dark mode"
            className="w-9 h-9 rounded-full flex items-center justify-center bg-[#C1D5C0]/30 dark:bg-white/10 text-base"
          >
            {theme === "dark" ? "☀️" : "🌙"}
          </button>
          <button
            className="w-10 h-10 flex flex-col items-center justify-center gap-1.5"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            <span className={`block w-6 h-0.5 bg-[#1b1c1a] dark:bg-white transition-transform ${open ? "rotate-45 translate-y-2" : ""}`} />
            <span className={`block w-6 h-0.5 bg-[#1b1c1a] dark:bg-white transition-opacity ${open ? "opacity-0" : ""}`} />
            <span className={`block w-6 h-0.5 bg-[#1b1c1a] dark:bg-white transition-transform ${open ? "-rotate-45 -translate-y-2" : ""}`} />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ${
          open ? "max-h-[640px] border-t border-[#C1D5C0]/40 dark:border-white/10" : "max-h-0"
        } bg-white dark:bg-[#15170f]`}
      >
        <div className="flex flex-col px-6 py-4 gap-4">
          {[...NAV_LINKS, ...MORE_LINKS].map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `text-base font-semibold ${isActive ? "text-[#43643d] dark:text-[#8fc78a]" : "text-[#434840] dark:text-white/70"}`
              }
            >
              {link.label}
            </NavLink>
          ))}
          {user && (
            <NavLink
              to="/dashboard"
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `text-base font-semibold ${isActive ? "text-[#43643d] dark:text-[#8fc78a]" : "text-[#434840] dark:text-white/70"}`
              }
            >
              📊 Dashboard
            </NavLink>
          )}
          <hr className="border-[#C1D5C0]/40 dark:border-white/10" />
          {user ? (
            <button
              onClick={() => {
                handleLogout();
                setOpen(false);
              }}
              className="text-left border-2 border-[#43643d] dark:border-[#8fc78a] text-[#43643d] dark:text-[#8fc78a] px-5 py-2.5 rounded-full text-sm font-semibold"
            >
              Logout
            </button>
          ) : (
            <>
              <Link to="/login" onClick={() => setOpen(false)} className="text-[#434840] dark:text-white/70 font-semibold text-sm">
                Log In
              </Link>
              <Link
                to="/signup"
                onClick={() => setOpen(false)}
                className="bg-[#FF7F50] text-white px-6 py-2.5 rounded-full text-sm font-semibold text-center shadow-lg"
              >
                Get Started
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
