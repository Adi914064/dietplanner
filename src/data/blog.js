export const ARTICLES = [
  {
    slug: "10-superfoods-immunity",
    img: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=900&q=80",
    date: "Jan 15, 2026",
    title: "10 Superfoods to Boost Your Immunity",
    excerpt: "Discover nutrient-dense ingredients that strengthen your body's natural defenses all year round.",
    content: `Your immune system relies on a steady supply of vitamins, minerals, and antioxidants to function well. Rather than chasing trendy supplements, the most reliable way to support it is through whole foods you can find in any local market.

Citrus fruits like oranges and lemons are rich in vitamin C, which helps your body produce more white blood cells. Leafy greens such as spinach are packed with vitamin C, antioxidants, and beta carotene, all of which contribute to a stronger defense system.

Garlic has been used for centuries for its immune-boosting properties, largely thanks to a sulfur compound called allicin. Ginger and turmeric both carry anti-inflammatory effects, which can help reduce inflammation that may otherwise weaken your body's response to illness.

Yogurt with live cultures supports gut health, and since a large portion of your immune system lives in your gut, this connection matters more than most people realize. Almonds are loaded with vitamin E, a powerful antioxidant.

Sunflower seeds offer vitamin E, phosphorus, magnesium, and B-vitamins. Green tea contains flavonoids and EGCG, both linked to enhanced immune function. Papaya is another vitamin C powerhouse, along with the digestive enzyme papain, which has anti-inflammatory effects.

Finally, kiwi fruit is dense in folate, potassium, vitamin K, and vitamin C, making it one of the most nutrient-complete fruits you can add to a weekly grocery list. None of these foods are a magic cure, but consistently including them in your diet builds a stronger baseline for your body to fight off illness.`,
  },
  {
    slug: "meal-prep-like-a-pro",
    img: "https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=900&q=80",
    date: "Jan 10, 2026",
    title: "How to Meal Prep Like a Pro",
    excerpt: "Learn time-saving strategies to prepare healthy meals in advance without sacrificing flavor or quality.",
    content: `Meal prepping is one of the simplest ways to stay consistent with healthy eating, especially on busy weekdays. The key isn't doing more work — it's doing the right work once, ahead of time.

Start by picking one day a week, often a Sunday, to plan and prep. Choose 2-3 base proteins (chicken, tofu, lentils), 2-3 carbohydrate sources (rice, quinoa, sweet potato), and a mix of vegetables that roast or steam well in batches.

Cook proteins and carbs separately so you can mix and match throughout the week instead of eating the exact same meal every day. Roasting vegetables on a single sheet pan at high heat saves time and cleanup compared to cooking each one separately.

Invest in a set of clear, stackable containers — being able to see what's inside at a glance makes it far more likely you'll actually eat what you prepped instead of ordering food out of convenience.

Season components simply during prep (salt, pepper, olive oil) and save bold sauces or spice blends for when you assemble each meal — this keeps flavors fresh and prevents your food from tasting repetitive by day four.

Finally, don't over-prep. Two to three days of food per session is often more realistic than a full week, since freshness and motivation both tend to drop off after that point. Treat meal prep as a flexible system, not a rigid rulebook.`,
  },
  {
    slug: "understanding-macros-beginners-guide",
    img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=900&q=80",
    date: "Jan 5, 2026",
    title: "Understanding Macros: A Beginner's Guide",
    excerpt: "Break down carbs, proteins, and fats—and find out how to balance them for your specific goals.",
    content: `"Macros" is short for macronutrients — the three main categories of nutrients your body needs in large amounts: carbohydrates, protein, and fat. Understanding how they work makes it much easier to set realistic, sustainable nutrition goals.

Carbohydrates are your body's primary energy source, especially for the brain and during exercise. Whole-food carb sources like oats, rice, fruit, and vegetables also bring fiber, which supports digestion and helps you feel full longer.

Protein is essential for building and repairing muscle, producing enzymes and hormones, and keeping you satisfied between meals. Sources include chicken, fish, eggs, dairy, legumes, and tofu. Most active adults benefit from spreading protein intake across meals rather than eating it all at once.

Fat often gets an undeserved bad reputation, but it's necessary for hormone production, nutrient absorption, and long-term energy. Healthy sources include olive oil, nuts, seeds, and fatty fish like salmon.

There's no single "perfect" macro ratio for everyone — it depends on your goals. Someone focused on muscle gain may prioritize higher protein, while someone focused on endurance training might lean more on carbohydrates. A reasonable starting point for general health is roughly 40% carbs, 30% protein, and 30% fat, adjusted based on how your body responds.

Rather than obsessing over exact numbers, beginners are usually better served by focusing on whole foods, consistent protein intake, and listening to hunger and energy levels — the more precise macro tracking can come later if your goals call for it.`,
  },
];

export function getArticleBySlug(slug) {
  return ARTICLES.find((a) => a.slug === slug);
}
