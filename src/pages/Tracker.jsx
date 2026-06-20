import { useState, useEffect } from "react";

function todayKey() {
  const d = new Date();
  return `np_tracker_${d.toISOString().slice(0, 10)}`;
}

export default function Tracker() {
  const [key] = useState(todayKey());
  const [items, setItems] = useState([]);
  const [name, setName] = useState("");
  const [calories, setCalories] = useState("");
  const [goal, setGoal] = useState(() => Number(localStorage.getItem("np_tracker_goal")) || 2000);

  useEffect(() => {
    const stored = localStorage.getItem(key);
    setItems(stored ? JSON.parse(stored) : []);
  }, [key]);

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(items));
  }, [key, items]);

  useEffect(() => {
    localStorage.setItem("np_tracker_goal", String(goal));
  }, [goal]);

  function addItem(e) {
    e.preventDefault();
    if (!name.trim() || !calories || Number(calories) <= 0) return;
    setItems([...items, { id: Date.now(), name: name.trim(), calories: Number(calories) }]);
    setName("");
    setCalories("");
  }

  function removeItem(id) {
    setItems(items.filter((i) => i.id !== id));
  }

  function clearAll() {
    if (confirm("Clear today's log?")) setItems([]);
  }

  const total = items.reduce((sum, i) => sum + i.calories, 0);
  const pct = Math.min(100, Math.round((total / goal) * 100));
  const today = new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" });

  return (
    <div className="px-4 md:px-10 max-w-[900px] mx-auto py-16">
      <div className="text-center mb-12">
        <span className="inline-block bg-[#C1D5C0]/30 dark:bg-white/10 text-[#43643d] dark:text-[#8fc78a] px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
          🔥 Daily Calorie Tracker
        </span>
        <h1 className="text-4xl md:text-5xl font-bold text-[#1b1c1a] dark:text-white mb-4" style={{ fontFamily: "'Quicksand', sans-serif" }}>
          Log What You Eat
        </h1>
        <p className="text-lg text-[#434840] dark:text-white/70">{today}</p>
      </div>

      {/* Progress */}
      <div className="bg-gradient-to-br from-[#43643d] to-[#5a7f53] rounded-3xl p-8 md:p-10 shadow-2xl text-white mb-8">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-6">
          <div>
            <p className="text-sm opacity-80">Today's intake</p>
            <p className="text-4xl font-bold" style={{ fontFamily: "'Quicksand', sans-serif" }}>{total} kcal</p>
          </div>
          <div className="flex items-center gap-2">
            <label className="text-sm opacity-80">Daily goal:</label>
            <input
              type="number"
              value={goal}
              onChange={(e) => setGoal(Number(e.target.value) || 0)}
              className="w-24 px-3 py-2 rounded-lg text-[#1b1c1a] font-semibold text-center focus:outline-none"
            />
            <span className="text-sm opacity-80">kcal</span>
          </div>
        </div>
        <div className="w-full h-4 bg-white/20 rounded-full overflow-hidden">
          <div
            className="h-full bg-[#FF7F50] rounded-full transition-all duration-500"
            style={{ width: `${pct}%` }}
          />
        </div>
        <p className="text-sm mt-2 opacity-90">{pct}% of your daily goal</p>
      </div>

      {/* Add food form */}
      <form onSubmit={addItem} className="bg-white dark:bg-[#1f2118] rounded-2xl p-6 md:p-8 shadow-lg border border-[#C1D5C0]/30 dark:border-white/10 mb-8">
        <div className="flex flex-col sm:flex-row gap-4">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Food item (e.g., 2 boiled eggs)"
            className="flex-1 px-4 py-3 border-2 border-[#C1D5C0] dark:border-white/15 dark:bg-[#15170f] dark:text-white rounded-xl focus:border-[#43643d] focus:outline-none transition-colors"
          />
          <input
            type="number"
            value={calories}
            onChange={(e) => setCalories(e.target.value)}
            placeholder="Calories"
            className="sm:w-40 px-4 py-3 border-2 border-[#C1D5C0] dark:border-white/15 dark:bg-[#15170f] dark:text-white rounded-xl focus:border-[#43643d] focus:outline-none transition-colors"
          />
          <button
            type="submit"
            className="bg-[#FF7F50] hover:bg-opacity-90 text-white px-8 py-3 rounded-xl font-semibold shadow-lg transition-all hover:scale-[1.02] whitespace-nowrap"
          >
            + Add
          </button>
        </div>
      </form>

      {/* Log list */}
      <div className="bg-white dark:bg-[#1f2118] rounded-2xl shadow-lg border border-[#C1D5C0]/30 dark:border-white/10 overflow-hidden">
        <div className="flex justify-between items-center px-6 py-4 border-b border-[#C1D5C0]/30 dark:border-white/10">
          <h3 className="font-bold text-[#1b1c1a] dark:text-white" style={{ fontFamily: "'Quicksand', sans-serif" }}>
            Today's Log ({items.length})
          </h3>
          {items.length > 0 && (
            <button onClick={clearAll} className="text-sm text-red-500 hover:underline font-semibold">
              Clear All
            </button>
          )}
        </div>
        {items.length === 0 ? (
          <p className="text-center text-[#434840] dark:text-white/50 py-12">No items logged yet today. Add your first meal above!</p>
        ) : (
          <ul className="divide-y divide-[#C1D5C0]/20 dark:divide-white/10">
            {items.map((item) => (
              <li key={item.id} className="flex justify-between items-center px-6 py-4">
                <span className="text-[#1b1c1a] dark:text-white font-medium">{item.name}</span>
                <div className="flex items-center gap-4">
                  <span className="text-[#43643d] dark:text-[#8fc78a] font-bold">{item.calories} kcal</span>
                  <button
                    onClick={() => removeItem(item.id)}
                    className="text-red-400 hover:text-red-600 transition-colors text-xl leading-none"
                    aria-label="Remove item"
                  >
                    ×
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      <p className="text-center text-sm text-[#434840] dark:text-white/50 mt-8">
        Your log is saved on this device and resets each new day.
      </p>
    </div>
  );
}
