import { Link } from "react-router-dom";
import { ARTICLES } from "../data/blog.js";

export default function Blog() {
  return (
    <div className="px-4 md:px-10 max-w-[1280px] mx-auto py-16">
      <div className="text-center mb-16">
        <span className="inline-block bg-[#C1D5C0]/30 dark:bg-white/10 text-[#43643d] dark:text-[#8fc78a] px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
          📰 From the Blog
        </span>
        <h1 className="text-4xl md:text-5xl font-bold text-[#1b1c1a] dark:text-white mb-4" style={{ fontFamily: "'Quicksand', sans-serif" }}>
          Nutrition Insights & Tips
        </h1>
        <p className="text-lg text-[#434840] dark:text-white/70 max-w-2xl mx-auto">
          Science-backed articles, practical guides, and bite-sized tips to help you eat smarter.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {ARTICLES.map((article) => (
          <Link
            key={article.slug}
            to={`/blog/${article.slug}`}
            className="group bg-white dark:bg-[#1f2118] rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 border border-[#C1D5C0]/30 dark:border-white/10"
          >
            <div className="relative h-48 overflow-hidden">
              <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" src={article.img} alt={article.title} />
            </div>
            <div className="p-6">
              <p className="text-sm text-[#43643d] dark:text-[#8fc78a] font-semibold mb-2">{article.date}</p>
              <h3 className="text-xl font-bold text-[#1b1c1a] dark:text-white mb-3" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                {article.title}
              </h3>
              <p className="text-[#434840] dark:text-white/70 leading-relaxed mb-4">{article.excerpt}</p>
              <span className="text-[#43643d] dark:text-[#8fc78a] font-semibold group-hover:underline">Read More →</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
