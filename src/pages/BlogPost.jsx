import { useParams, Link, Navigate } from "react-router-dom";
import { ARTICLES, getArticleBySlug } from "../data/blog.js";

export default function BlogPost() {
  const { slug } = useParams();
  const article = getArticleBySlug(slug);

  if (!article) return <Navigate to="/blog" replace />;

  const related = ARTICLES.filter((a) => a.slug !== slug).slice(0, 2);

  return (
    <div className="px-4 md:px-10 max-w-[820px] mx-auto py-16">
      <Link to="/blog" className="text-[#43643d] dark:text-[#8fc78a] font-semibold text-sm hover:underline mb-8 inline-block">
        ← Back to Blog
      </Link>

      <p className="text-sm text-[#43643d] dark:text-[#8fc78a] font-semibold mb-3">{article.date}</p>
      <h1 className="text-3xl md:text-5xl font-bold text-[#1b1c1a] dark:text-white mb-8 leading-tight" style={{ fontFamily: "'Quicksand', sans-serif" }}>
        {article.title}
      </h1>

      <div className="rounded-3xl overflow-hidden shadow-xl mb-10 h-[280px] md:h-[400px]">
        <img className="w-full h-full object-cover" src={article.img} alt={article.title} />
      </div>

      <div className="prose-content text-[#434840] dark:text-white/80 leading-relaxed space-y-5 text-lg">
        {article.content.split("\n\n").map((para, idx) => (
          <p key={idx}>{para}</p>
        ))}
      </div>

      <div className="mt-14 pt-10 border-t border-[#C1D5C0]/30 dark:border-white/10">
        <h2 className="text-xl font-bold text-[#1b1c1a] dark:text-white mb-6" style={{ fontFamily: "'Quicksand', sans-serif" }}>
          More from the Blog
        </h2>
        <div className="grid sm:grid-cols-2 gap-6">
          {related.map((r) => (
            <Link
              key={r.slug}
              to={`/blog/${r.slug}`}
              className="bg-white dark:bg-[#1f2118] rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow border border-[#C1D5C0]/30 dark:border-white/10"
            >
              <div className="h-32 overflow-hidden">
                <img className="w-full h-full object-cover" src={r.img} alt={r.title} />
              </div>
              <div className="p-4">
                <p className="font-semibold text-[#1b1c1a] dark:text-white text-sm">{r.title}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
