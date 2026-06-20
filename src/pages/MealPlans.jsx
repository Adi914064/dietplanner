import { Link } from "react-router-dom";

const PLANS = [
  {
    img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&q=80",
    tag: "Weight Loss",
    tagColor: "bg-[#FF7F50]",
    title: "Mediterranean Delight",
    desc: "Rich in healthy fats, lean proteins, and antioxidants. Perfect for heart health and sustainable weight management.",
  },
  {
    img: "https://images.unsplash.com/photo-1511690743698-d9d85f2fbf38?w=600&q=80",
    tag: "Muscle Gain",
    tagColor: "bg-[#E1AD01]",
    title: "High-Protein Power",
    desc: "Loaded with chicken, eggs, and legumes to fuel muscle growth and recovery after intense workouts.",
  },
  {
    img: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=600&q=80",
    tag: "Balanced",
    tagColor: "bg-[#43643d]",
    title: "Wholesome Vegan",
    desc: "Plant-based nutrition at its finest—full of fiber, vitamins, and minerals for all-day energy and wellness.",
  },
  {
    img: "https://images.unsplash.com/photo-1604908554007-1f37a8a9be3a?w=600&q=80",
    tag: "Keto",
    tagColor: "bg-[#43643d]",
    title: "Low-Carb Reset",
    desc: "High fat, moderate protein, minimal carbs — designed to shift your body into fat-burning mode.",
  },
  {
    img: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=600&q=80",
    tag: "Family",
    tagColor: "bg-[#FF7F50]",
    title: "Everyday Family Table",
    desc: "Simple, kid-friendly, nutrient-rich meals the whole family can enjoy together without extra effort.",
  },
  {
    img: "https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=600&q=80",
    tag: "Quick & Easy",
    tagColor: "bg-[#E1AD01]",
    title: "15-Minute Meals",
    desc: "For busy weekdays — minimal prep, maximum nutrition, ready faster than your coffee brews.",
  },
];

export default function MealPlans() {
  return (
    <div className="px-4 md:px-10 max-w-[1280px] mx-auto py-16">
      <div className="text-center mb-16">
        <span className="inline-block bg-[#C1D5C0]/30 dark:bg-white/10 text-[#43643d] dark:text-[#8fc78a] px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
          🍽️ Curated For You
        </span>
        <h1 className="text-4xl md:text-5xl font-bold text-[#1b1c1a] dark:text-white mb-4" style={{ fontFamily: "'Quicksand', sans-serif" }}>
          Featured Meal Plans
        </h1>
        <p className="text-lg text-[#434840] dark:text-white/70 max-w-2xl mx-auto">
          Explore curated meal plans tailored to different dietary preferences and health goals.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
        {PLANS.map((plan) => (
          <div key={plan.title} className="bg-white dark:bg-[#1f2118] rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">
            <div className="relative h-48 overflow-hidden">
              <img className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" src={plan.img} alt={plan.title} />
              <span className={`absolute top-4 left-4 ${plan.tagColor} text-white px-4 py-1.5 rounded-full text-xs font-semibold`}>
                {plan.tag}
              </span>
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-[#1b1c1a] dark:text-white mb-3" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                {plan.title}
              </h3>
              <p className="text-[#434840] dark:text-white/70 leading-relaxed mb-4">{plan.desc}</p>
              <button className="text-[#43643d] font-semibold hover:underline">View Plan →</button>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-gradient-to-br from-[#43643d] to-[#5a7f53] rounded-3xl p-10 md:p-16 text-center text-white shadow-2xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ fontFamily: "'Quicksand', sans-serif" }}>
          Want More Nutrition Reading?
        </h2>
        <p className="text-white/90 max-w-xl mx-auto mb-8">
          Visit our blog for science-backed articles, meal prep guides, and beginner-friendly nutrition breakdowns.
        </p>
        <Link
          to="/blog"
          className="inline-block bg-[#FF7F50] text-white px-8 py-4 rounded-full font-semibold shadow-lg hover:scale-105 transition-transform"
        >
          Read the Blog →
        </Link>
      </div>
    </div>
  );
}
