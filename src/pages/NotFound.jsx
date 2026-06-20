import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="px-4 md:px-10 max-w-[1280px] mx-auto py-32 text-center">
      <p className="text-7xl mb-6">🥗</p>
      <h1 className="text-4xl md:text-5xl font-bold text-[#1b1c1a] dark:text-white mb-4" style={{ fontFamily: "'Quicksand', sans-serif" }}>
        Page Not Found
      </h1>
      <p className="text-lg text-[#434840] dark:text-white/70 max-w-md mx-auto mb-10">
        Looks like this page got eaten. Let's get you back to something delicious.
      </p>
      <Link
        to="/"
        className="inline-block bg-[#FF7F50] text-white px-8 py-4 rounded-full text-lg font-semibold shadow-lg hover:scale-105 transition-transform"
      >
        Back to Home
      </Link>
    </div>
  );
}
