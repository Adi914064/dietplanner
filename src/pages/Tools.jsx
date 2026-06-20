import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Groq from "groq-sdk";
import { useAuth } from "../context/AuthContext.jsx";

const groq = new Groq({
  apiKey: import.meta.env.VITE_GROQ_API_KEY,
  dangerouslyAllowBrowser: true,
});

const NONVEG_DAYS = ["Tuesday", "Thursday", "Saturday"];

function getTodayName() {
  const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  return days[new Date().getDay()];
}

function calculateBMI(height, weight) {
  if (height && weight) {
    const heightInMeters = height / 100;
    const bmi = (weight / (heightInMeters * heightInMeters)).toFixed(1);
    let category;
    if (bmi < 18.5) category = "Underweight";
    else if (bmi < 25) category = "Normal weight";
    else if (bmi < 30) category = "Overweight";
    else category = "Obese";
    return { bmi, category };
  }
  return null;
}

export default function Tools() {
  const { user } = useAuth();
  const [age, setAge] = useState("");
  const [weight, setWeight] = useState("");
  const [goal, setGoal] = useState("weight loss");
  const [preference, setPreference] = useState("veg");
  const [diet, setDiet] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);

  const [bmiHeight, setBmiHeight] = useState("");
  const [bmiWeight, setBmiWeight] = useState("");
  const [bmiResult, setBmiResult] = useState(null);

  const today = getTodayName();
  const isNonVegDay = NONVEG_DAYS.includes(today);

  useEffect(() => {
    if (!isNonVegDay) setPreference("veg");
  }, [isNonVegDay]);

  async function generatePlan(e) {
    e.preventDefault();
    setLoading(true);
    setError("");
    setDiet("");
    setSaved(false);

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

  function handleBMICalculate() {
    const result = calculateBMI(bmiHeight, bmiWeight);
    if (result) setBmiResult(result);
    else alert("Please enter both height and weight");
  }

  function savePlan() {
    if (!user) return;
    const key = `np_plans_${user.email}`;
    const existing = JSON.parse(localStorage.getItem(key) || "[]");
    const newPlan = { id: Date.now(), goal, preference, content: diet };
    localStorage.setItem(key, JSON.stringify([newPlan, ...existing]));
    setSaved(true);
  }

  return (
    <div className="px-4 md:px-10 max-w-[1280px] mx-auto py-16">
      <div className="text-center mb-16">
        <span className="inline-block bg-[#C1D5C0]/30 dark:bg-white/10 text-[#43643d] dark:text-[#8fc78a] px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
          🛠️ Free Health Tools
        </span>
        <h1 className="text-4xl md:text-5xl font-bold text-[#1b1c1a] dark:text-white mb-4" style={{ fontFamily: "'Quicksand', sans-serif" }}>
          Tools That Work For You
        </h1>
        <p className="text-lg text-[#434840] dark:text-white/70 max-w-2xl mx-auto">
          Calculate your BMI and get an AI-generated diet plan tailored to your body and goals — all in one place.
        </p>
      </div>

      {/* Tracker promo */}
      <div className="bg-white dark:bg-[#1f2118] rounded-2xl p-6 md:p-8 shadow-lg border border-[#C1D5C0]/30 dark:border-white/10 mb-10 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <span className="text-4xl">🔥</span>
          <div>
            <p className="font-bold text-[#1b1c1a] dark:text-white">Want to log what you eat today?</p>
            <p className="text-sm text-[#434840] dark:text-white/60">Use our free Calorie Tracker alongside these tools.</p>
          </div>
        </div>
        <Link
          to="/tracker"
          className="bg-[#43643d] dark:bg-[#8fc78a] text-white dark:text-[#15170f] px-6 py-3 rounded-full font-semibold shadow-lg hover:scale-105 transition-transform whitespace-nowrap"
        >
          Open Tracker →
        </Link>
      </div>

      {/* BMI Calculator */}
      <section className="py-10">
        <div className="bg-gradient-to-br from-[#43643d] to-[#5a7f53] rounded-3xl p-8 md:p-16 shadow-2xl">
          <div className="max-w-2xl mx-auto text-center text-white mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ fontFamily: "'Quicksand', sans-serif" }}>
              BMI Calculator
            </h2>
            <p className="text-lg opacity-90">
              Quickly calculate your Body Mass Index to understand where you stand and get personalized recommendations.
            </p>
          </div>
          <div className="bg-white dark:bg-[#1f2118] rounded-2xl p-8 md:p-12 max-w-xl mx-auto shadow-xl">
            <div className="space-y-6">
              <div>
                <label className="block text-[#1b1c1a] dark:text-white font-semibold mb-2">Height (cm)</label>
                <input
                  type="number"
                  value={bmiHeight}
                  onChange={(e) => setBmiHeight(e.target.value)}
                  placeholder="e.g., 170"
                  className="w-full px-4 py-3 border-2 border-[#C1D5C0] rounded-xl focus:border-[#43643d] focus:outline-none transition-colors bg-white dark:bg-[#1f2118] dark:text-white"
                />
              </div>
              <div>
                <label className="block text-[#1b1c1a] dark:text-white font-semibold mb-2">Weight (kg)</label>
                <input
                  type="number"
                  value={bmiWeight}
                  onChange={(e) => setBmiWeight(e.target.value)}
                  placeholder="e.g., 65"
                  className="w-full px-4 py-3 border-2 border-[#C1D5C0] rounded-xl focus:border-[#43643d] focus:outline-none transition-colors bg-white dark:bg-[#1f2118] dark:text-white"
                />
              </div>
              <button
                onClick={handleBMICalculate}
                className="w-full bg-[#FF7F50] hover:bg-opacity-90 text-white py-4 rounded-xl font-semibold text-lg shadow-lg transition-all hover:scale-[1.02]"
              >
                Calculate BMI
              </button>
              {bmiResult && (
                <div className="mt-6 p-6 bg-[#C1D5C0]/20 dark:bg-white/5 rounded-xl border-2 border-[#C1D5C0] animate-fade-in">
                  <p className="text-center text-2xl font-bold text-[#1b1c1a] dark:text-white mb-2">
                    Your BMI: {bmiResult.bmi}
                  </p>
                  <p className="text-center text-lg text-[#434840] dark:text-white/70 font-semibold">
                    Category: {bmiResult.category}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* AI Diet Generator */}
      <section id="diet-generator" className="py-10">
        <div className="bg-gradient-to-br from-[#FF7F50] to-[#ff9a7a] rounded-3xl p-8 md:p-16 shadow-2xl">
          <div className="max-w-2xl mx-auto text-center text-white mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ fontFamily: "'Quicksand', sans-serif" }}>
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
          <div className="bg-white dark:bg-[#1f2118] rounded-2xl p-8 md:p-12 max-w-2xl mx-auto shadow-xl">
            <form onSubmit={generatePlan} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-[#1b1c1a] dark:text-white font-semibold mb-2">Age (years)</label>
                  <input
                    type="number"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    placeholder="e.g., 25"
                    required
                    className="w-full px-4 py-3 border-2 border-[#C1D5C0] rounded-xl focus:border-[#FF7F50] focus:outline-none transition-colors bg-white dark:bg-[#1f2118] dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-[#1b1c1a] dark:text-white font-semibold mb-2">Weight (kg)</label>
                  <input
                    type="number"
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                    placeholder="e.g., 65"
                    required
                    className="w-full px-4 py-3 border-2 border-[#C1D5C0] rounded-xl focus:border-[#FF7F50] focus:outline-none transition-colors bg-white dark:bg-[#1f2118] dark:text-white"
                  />
                </div>
              </div>
              <div>
                <label className="block text-[#1b1c1a] dark:text-white font-semibold mb-2">Fitness Goal</label>
                <select
                  value={goal}
                  onChange={(e) => setGoal(e.target.value)}
                  className="w-full px-4 py-3 border-2 border-[#C1D5C0] rounded-xl focus:border-[#FF7F50] focus:outline-none transition-colors bg-white dark:bg-[#1f2118] dark:text-white bg-white"
                >
                  <option value="weight loss">Weight Loss</option>
                  <option value="weight gain">Weight Gain</option>
                  <option value="muscle gain">Muscle Gain</option>
                  <option value="maintenance">Maintenance</option>
                </select>
              </div>
              <div>
                <label className="block text-[#1b1c1a] dark:text-white font-semibold mb-2">Dietary Preference</label>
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
                    <span className="text-[#1b1c1a] dark:text-white font-medium">Vegetarian</span>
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
                    <span className={`font-medium ${!isNonVegDay ? "text-gray-400" : "text-[#1b1c1a] dark:text-white"}`}>
                      Non-Vegetarian {!isNonVegDay && "(Not available today)"}
                    </span>
                  </label>
                </div>
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#FF7F50] hover:bg-opacity-90 disabled:bg-gray-400 text-white py-4 rounded-xl font-semibold text-lg shadow-lg transition-all hover:scale-[1.02]"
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
              <div className="mt-8 p-6 bg-[#C1D5C0]/20 dark:bg-white/5 rounded-xl border-2 border-[#C1D5C0] animate-fade-in">
                <h3 className="text-xl font-bold text-[#1b1c1a] dark:text-white mb-4" style={{ fontFamily: "'Quicksand', sans-serif" }}>
                  Your Personalized Diet Plan
                </h3>
                <div className="prose prose-sm max-w-none text-[#434840] dark:text-white/70 mb-5">
                  <pre className="whitespace-pre-wrap font-sans leading-relaxed">{diet}</pre>
                </div>
                {user ? (
                  <button
                    onClick={savePlan}
                    disabled={saved}
                    className="bg-[#43643d] dark:bg-[#8fc78a] disabled:bg-gray-400 text-white dark:text-[#15170f] px-6 py-3 rounded-xl font-semibold shadow-lg transition-all hover:scale-[1.02] disabled:scale-100"
                  >
                    {saved ? "✓ Saved to Dashboard" : "💾 Save This Plan"}
                  </button>
                ) : (
                  <p className="text-sm text-[#434840] dark:text-white/60">
                    <Link to="/login" className="text-[#43643d] dark:text-[#8fc78a] font-semibold hover:underline">
                      Log in
                    </Link>{" "}
                    to save this plan to your Dashboard.
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
