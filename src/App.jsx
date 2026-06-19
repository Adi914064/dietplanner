
import { useState, useEffect } from "react";
import Groq from "groq-sdk";

// Initialize Groq AI client
const groq = new Groq({
  apiKey: import.meta.env.VITE_GROQ_API_KEY,
  dangerouslyAllowBrowser: true,
});

// Non-veg allowed days
const NONVEG_DAYS = ["Tuesday", "Thursday", "Saturday"];

function getTodayName() {
  const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  return days[new Date().getDay()];
}

// BMI Calculator Function
function calculateBMI(height, weight) {
  if (height && weight) {
    const heightInMeters = height / 100;
    const bmi = (weight / (heightInMeters * heightInMeters)).toFixed(1);
    let category = "";
    if (bmi < 18.5) category = "Underweight";
    else if (bmi < 25) category = "Normal weight";
    else if (bmi < 30) category = "Overweight";
    else category = "Obese";
    return { bmi, category };
  }
  return null;
}

export default function NutriPlan() {
  // Diet Generator State
  const [age, setAge] = useState("");
  const [weight, setWeight] = useState("");
  const [goal, setGoal] = useState("weight loss");
  const [preference, setPreference] = useState("veg");
  const [diet, setDiet] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // BMI Calculator State
  const [bmiHeight, setBmiHeight] = useState("");
  const [bmiWeight, setBmiWeight] = useState("");
  const [bmiResult, setBmiResult] = useState(null);

  const today = getTodayName();
  const isNonVegDay = NONVEG_DAYS.includes(today);

  // Force veg preference on restricted days
  useEffect(() => {
    if (!isNonVegDay) {
      setPreference("veg");
    }
  }, [isNonVegDay]);

  // Diet Plan Generation
  async function generatePlan(e) {
    e.preventDefault();
    setLoading(true);
    setError("");
    setDiet("");

    try {
      const dietType = preference === "veg" ? "vegetarian" : "non-vegetarian";
      const chatCompletion = await groq.chat.completions.create({
        messages: [
          {
            role: "user",
            content: `Create a healthy 1-day ${dietType} diet plan for a person.
            Age: ${age}, Weight: ${weight} kg, Goal: ${goal}.
            Strictly use only ${dietType} food items.
            Give breakfast, lunch, dinner, and 2 snacks with approximate calories.
            Keep it concise and use bullet points.`,
          },
        ],
        model: "llama-3.3-70b-versatile",
      });

      setDiet(chatCompletion.choices[0]?.message?.content || "No response generated.");
    } catch (err) {
      console.error(err);
      setError("Something went wrong. Check your API key or network.");
    } finally {
      setLoading(false);
    }
  }

  // BMI Calculation
  function handleBMICalculate() {
    const result = calculateBMI(bmiHeight, bmiWeight);
    if (result) {
      setBmiResult(result);
    } else {
      alert("Please enter both height and weight");
    }
  }

  return (
    <div className="min-h-screen bg-[#fbf9f5]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
      {/* Navigation Bar */}
      <nav className="fixed top-0 w-full z-50 bg-white/90 backdrop-blur-md shadow-sm">
        <div className="flex justify-between items-center px-4 md:px-10 py-4 max-w-[1280px] mx-auto">
          <a href="#" className="text-2xl font-bold text-[#43643d]" style={{ fontFamily: "'Quicksand', sans-serif" }}>
            NutriPlan
          </a>
          <div className="hidden md:flex items-center gap-8">
            <a href="#tips" className="text-[#434840] hover:text-[#43643d] transition-colors text-sm font-semibold">Tips</a>
            <a href="#plans" className="text-[#434840] hover:text-[#43643d] transition-colors text-sm font-semibold">Meal Plans</a>
            <a href="#tools" className="text-[#434840] hover:text-[#43643d] transition-colors text-sm font-semibold">Tools</a>
            <a href="#articles" className="text-[#434840] hover:text-[#43643d] transition-colors text-sm font-semibold">Articles</a>
          </div>
          <button className="bg-[#FF7F50] hover:bg-opacity-90 text-white px-6 py-2.5 rounded-full text-sm font-semibold transition-all shadow-lg">
            Get Started
          </button>
        </div>
      </nav>

      <main className="pt-20">
        {/* Hero Section */}
        <section className="px-4 md:px-10 max-w-[1280px] mx-auto py-16 md:py-32 flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 text-center md:text-left">
            <span className="inline-block bg-[#C1D5C0]/20 text-[#43643d] px-4 py-1.5 rounded-full text-sm font-semibold mb-6">
              Simplifying Nutrition for You
            </span>
            <h1 className="text-5xl font-bold text-[#1b1c1a] leading-tight mb-6" style={{ fontFamily: "'Quicksand', sans-serif" }}>
              Eat Smart, <br /><span className="text-[#43643d]">Live Better</span>
            </h1>
            <p className="text-lg text-[#434840] max-w-xl mb-10">
              Discover personalized meal plans, expert nutrition advice, and intuitive tools designed to help you reach your health goals without the stress of clinical diets.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <button 
                onClick={() => document.getElementById('diet-generator')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-[#FF7F50] text-white px-8 py-4 rounded-full text-lg font-semibold shadow-lg hover:scale-105 transition-transform"
              >
                Get My Free Diet Plan
              </button>
              <button 
                onClick={() => document.getElementById('plans')?.scrollIntoView({ behavior: 'smooth' })}
                className="border-2 border-[#43643d] text-[#43643d] px-8 py-4 rounded-full text-lg font-semibold hover:bg-[#43643d]/5 transition-colors"
              >
                Explore Plans
              </button>
            </div>
          </div>
          <div className="flex-1 relative w-full h-[400px] md:h-[500px]">
            <div className="absolute inset-0 bg-[#C1D5C0] rounded-3xl overflow-hidden shadow-xl">
              <img 
                className="w-full h-full object-cover" 
                src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&q=80" 
                alt="Healthy Mediterranean bowl"
              />
            </div>
          </div>
        </section>

        {/* Diet Tips Grid Section */}
        <section id="tips" className="px-4 md:px-10 max-w-[1280px] mx-auto py-20">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#1b1c1a] mb-4" style={{ fontFamily: "'Quicksand', sans-serif" }}>
              Diet Tips You Can Trust
            </h2>
            <p className="text-lg text-[#434840] max-w-2xl mx-auto">
              Evidence-based advice to help you build sustainable habits—not crash diets or passing trends.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: "🥗",
                title: "Balance Your Plate",
                desc: "Fill half with colorful veggies, a quarter with lean protein, and the rest with whole grains to optimize nutrition."
              },
              {
                icon: "💧",
                title: "Hydrate Regularly",
                desc: "Aim for 8-10 glasses of water daily; proper hydration boosts metabolism and keeps your skin glowing."
              },
              {
                icon: "🚶",
                title: "Move After Meals",
                desc: "A short 10-minute walk after eating can aid digestion and stabilize blood sugar levels effectively."
              },
              {
                icon: "🍳",
                title: "Prep in Batches",
                desc: "Spend a couple of hours on weekends prepping meals—saves time and helps you stay on track all week."
              },
              {
                icon: "😴",
                title: "Prioritize Sleep",
                desc: "Quality sleep (7-9 hours) helps regulate hunger hormones and reduces cravings for junk food."
              },
              {
                icon: "🥜",
                title: "Snack Smarter",
                desc: "Choose nuts, fruits, or yogurt over chips and cookies to keep energy levels steady throughout the day."
              }
            ].map((tip, idx) => (
              <div key={idx} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow border border-[#C1D5C0]/30">
                <div className="text-5xl mb-4">{tip.icon}</div>
                <h3 className="text-xl font-bold text-[#1b1c1a] mb-3" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                  {tip.title}
                </h3>
                <p className="text-[#434840] leading-relaxed">{tip.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Featured Meal Plans Section */}
        <section id="plans" className="px-4 md:px-10 max-w-[1280px] mx-auto py-20">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#1b1c1a] mb-4" style={{ fontFamily: "'Quicksand', sans-serif" }}>
              Featured Meal Plans
            </h2>
            <p className="text-lg text-[#434840] max-w-2xl mx-auto">
              Explore curated meal plans tailored to different dietary preferences and health goals.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&q=80",
                tag: "Weight Loss",
                tagColor: "bg-[#FF7F50]",
                title: "Mediterranean Delight",
                desc: "Rich in healthy fats, lean proteins, and antioxidants. Perfect for heart health and sustainable weight management."
              },
              {
                img: "https://images.unsplash.com/photo-1511690743698-d9d85f2fbf38?w=600&q=80",
                tag: "Muscle Gain",
                tagColor: "bg-[#E1AD01]",
                title: "High-Protein Power",
                desc: "Loaded with chicken, eggs, and legumes to fuel muscle growth and recovery after intense workouts."
              },
              {
                img: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=600&q=80",
                tag: "Balanced",
                tagColor: "bg-[#43643d]",
                title: "Wholesome Vegan",
                desc: "Plant-based nutrition at its finest—full of fiber, vitamins, and minerals for all-day energy and wellness."
              }
            ].map((plan, idx) => (
              <div key={idx} className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
                <div className="relative h-48 overflow-hidden">
                  <img className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" src={plan.img} alt={plan.title} />
                  <span className={`absolute top-4 left-4 ${plan.tagColor} text-white px-4 py-1.5 rounded-full text-xs font-semibold`}>
                    {plan.tag}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-[#1b1c1a] mb-3" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                    {plan.title}
                  </h3>
                  <p className="text-[#434840] leading-relaxed mb-4">{plan.desc}</p>
                  <button className="text-[#43643d] font-semibold hover:underline">View Plan →</button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* BMI Calculator Section */}
        <section id="tools" className="px-4 md:px-10 max-w-[1280px] mx-auto py-20">
          <div className="bg-gradient-to-br from-[#43643d] to-[#5a7f53] rounded-3xl p-8 md:p-16 shadow-2xl">
            <div className="max-w-2xl mx-auto text-center text-white mb-12">
              <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                BMI Calculator
              </h2>
              <p className="text-lg opacity-90">
                Quickly calculate your Body Mass Index to understand where you stand and get personalized recommendations.
              </p>
            </div>
            <div className="bg-white rounded-2xl p-8 md:p-12 max-w-xl mx-auto shadow-xl">
              <div className="space-y-6">
                <div>
                  <label className="block text-[#1b1c1a] font-semibold mb-2">Height (cm)</label>
                  <input
                    type="number"
                    value={bmiHeight}
                    onChange={(e) => setBmiHeight(e.target.value)}
                    placeholder="e.g., 170"
                    className="w-full px-4 py-3 border-2 border-[#C1D5C0] rounded-xl focus:border-[#43643d] focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-[#1b1c1a] font-semibold mb-2">Weight (kg)</label>
                  <input
                    type="number"
                    value={bmiWeight}
                    onChange={(e) => setBmiWeight(e.target.value)}
                    placeholder="e.g., 65"
                    className="w-full px-4 py-3 border-2 border-[#C1D5C0] rounded-xl focus:border-[#43643d] focus:outline-none transition-colors"
                  />
                </div>
                <button
                  onClick={handleBMICalculate}
                  className="w-full bg-[#FF7F50] hover:bg-opacity-90 text-white py-4 rounded-xl font-semibold text-lg shadow-lg transition-all"
                >
                  Calculate BMI
                </button>
                {bmiResult && (
                  <div className="mt-6 p-6 bg-[#C1D5C0]/20 rounded-xl border-2 border-[#C1D5C0]">
                    <p className="text-center text-2xl font-bold text-[#1b1c1a] mb-2">
                      Your BMI: {bmiResult.bmi}
                    </p>
                    <p className="text-center text-lg text-[#434840] font-semibold">
                      Category: {bmiResult.category}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Diet Generator Section - PRESERVED FUNCTIONALITY */}
        <section id="diet-generator" className="px-4 md:px-10 max-w-[1280px] mx-auto py-20">
          <div className="bg-gradient-to-br from-[#FF7F50] to-[#ff9a7a] rounded-3xl p-8 md:p-16 shadow-2xl">
            <div className="max-w-2xl mx-auto text-center text-white mb-12">
              <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                AI-Powered Diet Generator
              </h2>
              <p className="text-lg opacity-90">
                Get a personalized 1-day meal plan tailored to your age, weight, and fitness goals—powered by advanced AI.
              </p>
              {!isNonVegDay && (
                <p className="mt-4 bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-full inline-block text-sm font-semibold">
                  ℹ️ Today is {today} — Only vegetarian options available
                </p>
              )}
            </div>
            <div className="bg-white rounded-2xl p-8 md:p-12 max-w-2xl mx-auto shadow-xl">
              <form onSubmit={generatePlan} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[#1b1c1a] font-semibold mb-2">Age (years)</label>
                    <input
                      type="number"
                      value={age}
                      onChange={(e) => setAge(e.target.value)}
                      placeholder="e.g., 25"
                      required
                      className="w-full px-4 py-3 border-2 border-[#C1D5C0] rounded-xl focus:border-[#FF7F50] focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-[#1b1c1a] font-semibold mb-2">Weight (kg)</label>
                    <input
                      type="number"
                      value={weight}
                      onChange={(e) => setWeight(e.target.value)}
                      placeholder="e.g., 65"
                      required
                      className="w-full px-4 py-3 border-2 border-[#C1D5C0] rounded-xl focus:border-[#FF7F50] focus:outline-none transition-colors"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-[#1b1c1a] font-semibold mb-2">Fitness Goal</label>
                  <select
                    value={goal}
                    onChange={(e) => setGoal(e.target.value)}
                    className="w-full px-4 py-3 border-2 border-[#C1D5C0] rounded-xl focus:border-[#FF7F50] focus:outline-none transition-colors bg-white"
                  >
                    <option value="weight loss">Weight Loss</option>
                    <option value="weight gain">Weight Gain</option>
                    <option value="muscle gain">Muscle Gain</option>
                    <option value="maintenance">Maintenance</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[#1b1c1a] font-semibold mb-2">Dietary Preference</label>
                  <div className="flex gap-4">
                    <label className="flex-1">
                      <input
                        type="radio"
                        name="preference"
                        value="veg"
                        checked={preference === "veg"}
                        onChange={(e) => setPreference(e.target.value)}
                        className="mr-2"
                      />
                      <span className="text-[#1b1c1a] font-medium">Vegetarian</span>
                    </label>
                    <label className="flex-1">
                      <input
                        type="radio"
                        name="preference"
                        value="nonveg"
                        checked={preference === "nonveg"}
                        onChange={(e) => setPreference(e.target.value)}
                        disabled={!isNonVegDay}
                        className="mr-2"
                      />
                      <span className={`font-medium ${!isNonVegDay ? "text-gray-400" : "text-[#1b1c1a]"}`}>
                        Non-Vegetarian {!isNonVegDay && "(Not available today)"}
                      </span>
                    </label>
                  </div>
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#FF7F50] hover:bg-opacity-90 disabled:bg-gray-400 text-white py-4 rounded-xl font-semibold text-lg shadow-lg transition-all"
                >
                  {loading ? "Generating Your Plan..." : "Generate My Diet Plan"}
                </button>
              </form>

              {error && (
                <div className="mt-6 p-4 bg-red-50 border-2 border-red-200 rounded-xl">
                  <p className="text-red-600 font-semibold">⚠️ {error}</p>
                </div>
              )}

              {diet && (
                <div className="mt-8 p-6 bg-[#C1D5C0]/20 rounded-xl border-2 border-[#C1D5C0]">
                  <h3 className="text-xl font-bold text-[#1b1c1a] mb-4" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                    Your Personalized Diet Plan
                  </h3>
                  <div className="prose prose-sm max-w-none text-[#434840]">
                    <pre className="whitespace-pre-wrap font-sans leading-relaxed">{diet}</pre>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Blog Section */}
        <section id="articles" className="px-4 md:px-10 max-w-[1280px] mx-auto py-20">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#1b1c1a] mb-4" style={{ fontFamily: "'Quicksand', sans-serif" }}>
              Latest from Our Blog
            </h2>
            <p className="text-lg text-[#434840] max-w-2xl mx-auto">
              Stay informed with science-backed articles, tasty recipes, and wellness tips from our nutrition experts.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                img: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=600&q=80",
                date: "Jan 15, 2025",
                title: "10 Superfoods to Boost Your Immunity",
                excerpt: "Discover nutrient-dense ingredients that strengthen your body's natural defenses all year round."
              },
              {
                img: "https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=600&q=80",
                date: "Jan 10, 2025",
                title: "How to Meal Prep Like a Pro",
                excerpt: "Learn time-saving strategies to prepare healthy meals in advance without sacrificing flavor or quality."
              },
              {
                img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=80",
                date: "Jan 5, 2025",
                title: "Understanding Macros: A Beginner's Guide",
                excerpt: "Break down carbs, proteins, and fats—and find out how to balance them for your specific goals."
              }
            ].map((article, idx) => (
              <div key={idx} className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
                <div className="relative h-48 overflow-hidden">
                  <img className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" src={article.img} alt={article.title} />
                </div>
                <div className="p-6">
                  <p className="text-sm text-[#43643d] font-semibold mb-2">{article.date}</p>
                  <h3 className="text-xl font-bold text-[#1b1c1a] mb-3" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                    {article.title}
                  </h3>
                  <p className="text-[#434840] leading-relaxed mb-4">{article.excerpt}</p>
                  <button className="text-[#43643d] font-semibold hover:underline">Read More →</button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="px-4 md:px-10 max-w-[1280px] mx-auto py-20">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#1b1c1a] mb-4" style={{ fontFamily: "'Quicksand', sans-serif" }}>
              What Our Users Say
            </h2>
            <p className="text-lg text-[#434840] max-w-2xl mx-auto">
              Real people, real results. See how NutriPlan has transformed lives and eating habits.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Sarah L.",
                role: "Fitness Enthusiast",
                text: "NutriPlan made it so easy to stick to my weight-loss goals. The meal plans are delicious and the BMI calculator keeps me on track!",
                rating: 5
              },
              {
                name: "Raj K.",
                role: "Busy Professional",
                text: "I love how I can get a personalized diet plan in seconds. No more guessing what to eat—NutriPlan does the thinking for me.",
                rating: 5
              },
              {
                name: "Emily T.",
                role: "New Mom",
                text: "The vegan options are fantastic! I never realized eating healthy could be this tasty and straightforward. Highly recommend!",
                rating: 5
              }
            ].map((testimonial, idx) => (
              <div key={idx} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow border border-[#C1D5C0]/30">
                <div className="flex gap-1 mb-4">
                  {Array(testimonial.rating).fill(0).map((_, i) => (
                    <span key={i} className="text-[#E1AD01] text-xl">★</span>
                  ))}
                </div>
                <p className="text-[#434840] leading-relaxed mb-6 italic">"{testimonial.text}"</p>
                <div>
                  <p className="font-bold text-[#1b1c1a]">{testimonial.name}</p>
                  <p className="text-sm text-[#43643d]">{testimonial.role}</p>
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
                className="flex-1 px-6 py-4 rounded-full focus:outline-none focus:ring-4 focus:ring-white/50 transition-all"
              />
              <button
                type="submit"
                className="bg-[#FF7F50] hover:bg-opacity-90 text-white px-8 py-4 rounded-full font-semibold shadow-lg transition-all"
              >
                Subscribe
              </button>
            </form>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#1b1c1a] text-white py-12">
        <div className="px-4 md:px-10 max-w-[1280px] mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-2xl font-bold mb-4" style={{ fontFamily: "'Quicksand', sans-serif" }}>NutriPlan</h3>
              <p className="text-white/70 leading-relaxed">
                Your trusted partner in personalized nutrition and healthy living.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2">
                <li><a href="#tips" className="text-white/70 hover:text-white transition-colors">Diet Tips</a></li>
                <li><a href="#plans" className="text-white/70 hover:text-white transition-colors">Meal Plans</a></li>
                <li><a href="#tools" className="text-white/70 hover:text-white transition-colors">Tools</a></li>
                <li><a href="#articles" className="text-white/70 hover:text-white transition-colors">Blog</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Resources</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-white/70 hover:text-white transition-colors">About Us</a></li>
                <li><a href="#" className="text-white/70 hover:text-white transition-colors">Contact</a></li>
                <li><a href="#" className="text-white/70 hover:text-white transition-colors">FAQ</a></li>
                <li><a href="#" className="text-white/70 hover:text-white transition-colors">Privacy Policy</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Connect With Us</h4>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors">
                  <span className="text-xl">📘</span>
                </a>
                <a href="#" className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors">
                  <span className="text-xl">📸</span>
                </a>
                <a href="#" className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors">
                  <span className="text-xl">🐦</span>
                </a>
              </div>
            </div>
          </div>
          <div className="border-t border-white/10 pt-8 text-center text-white/70">
            <p>&copy; 2025 NutriPlan. All rights reserved. Built with ❤️ for healthier living.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
