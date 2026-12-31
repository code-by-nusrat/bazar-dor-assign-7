import Link from "next/link";

const categories = [
  { name: "Rice", emoji: "🍚", slug: "chal", desc: "Miniket, Sonamachi and more" },
  { name: "Pulses", emoji: "🫘", slug: "dal", desc: "Lentils, chickpeas and beans" },
  { name: "Oil", emoji: "🛢️", slug: "tel", desc: "Cooking oils for daily use" },
  { name: "Vegetables", emoji: "🥬", slug: "sobji", desc: "Fresh seasonal produce" },
  { name: "Fish", emoji: "🐟", slug: "mach", desc: "River and sea fish" },
  { name: "Meat", emoji: "🍗", slug: "mangsho", desc: "Chicken, beef and mutton" },
  { name: "Eggs & Dairy", emoji: "🥛", slug: "dim-dui", desc: "Eggs, milk and yogurt" },
  { name: "Spices", emoji: "🌶️", slug: "mosla", desc: "Ginger, garlic, chili and more" },
];

export default function CategoryPage() {
  return (
    <section className="mx-auto w-full max-w-[1370px] px-4 py-12 sm:px-6 lg:py-16">
      <div className="mb-8 text-center">
        <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
          Shop by Category
        </h1>
        <p className="mt-2 text-gray-500 dark:text-gray-400">
          Pick a category to check today&apos;s prices
        </p>
      </div>

      <ul className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
        {categories.map((category) => (
          <li key={category.slug}>
            <Link
              href={`/category/${category.slug}`}
              className="group flex h-full flex-col items-center rounded-2xl border border-gray-200 bg-white p-6 text-center shadow-sm transition hover:-translate-y-1 hover:border-green-600 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-700 dark:border-gray-700 dark:bg-gray-900"
            >
              <span
                aria-hidden="true"
                className="flex h-20 w-20 items-center justify-center rounded-2xl bg-green-50 text-4xl transition group-hover:scale-110 dark:bg-green-950"
              >
                {category.emoji}
              </span>
              <h2 className="mt-4 text-lg font-bold text-slate-900 dark:text-white">
                {category.name}
              </h2>
              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                {category.desc}
              </p>
              <span className="mt-auto pt-4 text-sm font-semibold text-green-700 dark:text-green-400">
                View prices <span aria-hidden="true">→</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}