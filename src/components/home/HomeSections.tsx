import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ShoppingBasket,
  Lightbulb,
  TrendingUp,
  Leaf,
  Wallet,
  ShieldCheck,
  Recycle,
  Newspaper,
  Info,
} from "lucide-react";

interface PopularProduct {
  id: string;
  name: string;
  price: number;
  unit: string;
  image?: string;
  category?: string;
  slug?: string;
}

interface HomeSectionsProps {
  products: PopularProduct[];
}

const shoppingTips = [
  {
    title: "Compare Before You Buy",
    description: "Compare product prices before shopping to find better value and save money.",
    icon: ShoppingBasket,
    color: "from-emerald-600 to-teal-800",
  },
  {
    title: "Buy Seasonal Products",
    description: "Choose seasonal fruits and vegetables for freshness and better prices.",
    icon: Leaf,
    color: "from-lime-700 to-green-800",
  },
  {
    title: "Plan Your Budget",
    description: "Prepare a shopping list and set a budget before visiting the market.",
    icon: Wallet,
    color: "from-orange-600 to-red-700",
  },
  {
    title: "Check Product Quality",
    description: "Always check freshness, quality and expiry dates before purchasing.",
    icon: ShieldCheck,
    color: "from-sky-600 to-blue-800",
  },
  {
    title: "Monitor Market Prices",
    description: "Keep track of daily commodity prices to make informed decisions.",
    icon: TrendingUp,
    color: "from-violet-600 to-purple-800",
  },
  {
    title: "Avoid Food Waste",
    description: "Buy only what you need and store groceries properly to reduce waste.",
    icon: Recycle,
    color: "from-rose-600 to-pink-800",
  },
];

const marketUpdates = [
  {
    category: "Shopping Guide",
    title: "How to make your grocery budget go further",
    description: "Plan your purchases, compare prices and prioritize essential household items.",
    icon: Wallet,
    color: "from-amber-400 via-orange-500 to-rose-500",
  },
  {
    category: "Seasonal Tips",
    title: "Why seasonal vegetables are a smart choice",
    description: "Learn how choosing seasonal produce can help with freshness and grocery spending.",
    icon: Leaf,
    color: "from-lime-400 via-emerald-500 to-teal-600",
  },
  {
    category: "Market Insights",
    title: "Why checking daily market prices matters",
    description: "Understanding price differences helps you make more informed shopping decisions.",
    icon: TrendingUp,
    color: "from-sky-400 via-indigo-500 to-violet-600",
  },
];

const floatingFoods = ["🥕", "🍅", "🥬", "🌶️", "🧄", "🐟"];

// Change this one value to make all three sections wider or narrower.
const container = "mx-auto w-full max-w-[1294px] px-4 sm:px-6 xl:px-0";

const animations = `
  @keyframes hs-rise { from { opacity: 0; transform: translateY(32px) scale(.96); } to { opacity: 1; transform: none; } }
  @keyframes hs-float { 0%, 100% { transform: translateY(0) rotate(-6deg); } 50% { transform: translateY(-14px) rotate(8deg); } }
  @keyframes hs-flow { to { background-position: 200% center; } }
  @keyframes hs-drift { 0%, 100% { transform: translate(0, 0); } 50% { transform: translate(40px, -30px); } }
  .hs-rise { animation: hs-rise .7s ease-out both; }
  .hs-float { display: inline-block; animation: hs-float 4s ease-in-out infinite; }
  .hs-flow { background-size: 200% auto; animation: hs-flow 5s linear infinite; }
  .hs-drift { animation: hs-drift 12s ease-in-out infinite; }
  .hs-awning {
    background: repeating-linear-gradient(90deg, currentColor 0 24px, #fff 24px 48px);
    -webkit-mask: radial-gradient(12px at 50% calc(100% - 12px), #000 98%, transparent) 0 0 / 24px 100%, linear-gradient(#000 0 0) top / 100% calc(100% - 12px) no-repeat;
    mask: radial-gradient(12px at 50% calc(100% - 12px), #000 98%, transparent) 0 0 / 24px 100%, linear-gradient(#000 0 0) top / 100% calc(100% - 12px) no-repeat;
  }
  @supports (animation-timeline: view()) {
    .hs-rise { animation-timeline: view(); animation-range: entry 0% entry 60%; }
  }
  @media (prefers-reduced-motion: reduce) {
    .hs-rise, .hs-float, .hs-flow, .hs-drift { animation: none; }
  }
`;

const gradientText = "hs-flow bg-clip-text text-transparent bg-gradient-to-r";

export default function HomeSections({
  products,
}: HomeSectionsProps) {
  const popularProducts = products.slice(0, 8);

  return (
    <div className="space-y-20 overflow-x-clip py-12">
      <style>{animations}</style>

      {/* POPULAR PRODUCTS */}
      <section className={container}>
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-emerald-600">
              <ShoppingBasket size={18} />
              CUSTOMER FAVORITES
            </div>

            <h2 className={`${gradientText} from-emerald-600 via-amber-500 to-emerald-600 text-3xl font-extrabold sm:text-4xl`}>
              Popular Products
            </h2>

            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
              Explore everyday essentials and their latest listed prices.
            </p>
          </div>

          <Link
            href="/products"
            className="hs-flow group flex items-center gap-2 rounded-full bg-gradient-to-r from-emerald-600 via-teal-500 to-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-500/30 transition hover:scale-105"
          >
            View All <ArrowRight size={16} className="transition group-hover:translate-x-1" />
          </Link>
        </div>

        {popularProducts.length > 0 ? (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {popularProducts.map((product) => (
              <Link
                key={product.id}
                href={`/products/${product.slug || product.id}`}
                className="group overflow-hidden rounded-3xl border-2 border-transparent bg-white shadow-md transition duration-300 hover:-translate-y-2 hover:rotate-1 hover:border-amber-400 hover:shadow-2xl hover:shadow-emerald-500/20 dark:border-gray-800 dark:bg-gray-900"
              >
                <div className="relative flex h-36 items-center justify-center overflow-hidden bg-gradient-to-br from-emerald-100 via-lime-100 to-amber-100 sm:h-48 dark:from-emerald-950 dark:via-gray-800 dark:to-amber-950">
                  {product.image ? (
                    <Image
                      src={product.image}
                      alt={product.name}
                      width={220}
                      height={180}
                      unoptimized
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                    />
                  ) : (
                    <ShoppingBasket
                      size={45}
                      className="text-emerald-500"
                    />
                  )}

                  <span className="absolute left-3 top-3 rounded-full bg-white px-3 py-1 text-xs font-semibold text-emerald-700 shadow-sm dark:bg-gray-900 dark:text-emerald-400">
                    {product.category || "Grocery"}
                  </span>
                </div>

                <div className="p-3 sm:p-4">
                  <h3 className="truncate font-semibold text-gray-800 dark:text-white">
                    {product.name}
                  </h3>

                  <div className="mt-3 flex items-center justify-between gap-2">
                    <div>
                      <p className="text-lg font-bold text-emerald-600">
                        ৳{product.price.toLocaleString("en-BD")}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        Per {product.unit}
                      </p>
                    </div>

                    <span className="rounded-full bg-emerald-50 p-2 text-emerald-600 transition group-hover:bg-emerald-600 group-hover:text-white dark:bg-emerald-900/30">
                      <ArrowRight size={16} />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-100 via-lime-50 to-amber-100 px-6 pb-12 pt-16 text-center shadow-md dark:from-emerald-950 dark:via-gray-900 dark:to-amber-950">
            <div aria-hidden="true" className="hs-awning absolute inset-x-0 top-0 h-9 text-emerald-600" />
            <div aria-hidden="true" className="mb-5 flex justify-center gap-3 text-3xl sm:gap-6 sm:text-5xl">
              {floatingFoods.map((food, index) => (
                <span key={food} className="hs-float" style={{ animationDelay: `${index * 0.3}s` }}>
                  {food}
                </span>
              ))}
            </div>
            <p className="text-lg font-bold text-gray-800 dark:text-white">
              No products available yet
            </p>
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
              Products will appear here when available.
            </p>
          </div>
        )}
      </section>

      {/* SMART SHOPPING TIPS */}
      <section className={container}>
        <div className="relative isolate overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-emerald-900 via-teal-900 to-indigo-950 px-5 py-14 sm:px-10">
          <div aria-hidden="true" className="hs-drift absolute -left-20 -top-20 -z-10 h-72 w-72 rounded-full bg-lime-400/30 blur-3xl" />
          <div aria-hidden="true" className="hs-drift absolute -bottom-24 -right-16 -z-10 h-80 w-80 rounded-full bg-fuchsia-500/30 blur-3xl" style={{ animationDelay: "-6s" }} />

          <div className="mb-10 text-center">
            <span className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-amber-300 ring-1 ring-white/20">
              <Lightbulb size={17} className="hs-float" />
              SHOP SMARTER
            </span>

            <h2 className={`${gradientText} from-amber-300 via-lime-300 to-amber-300 text-3xl font-extrabold sm:text-4xl`}>
              Smart Shopping Tips
            </h2>

            <p className="mx-auto mt-3 max-w-xl text-sm text-emerald-100">
              Simple everyday habits to help you save money and shop wisely.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {shoppingTips.map((tip, index) => {
              const Icon = tip.icon;

              return (
                <div key={tip.title} className="hs-rise" style={{ animationDelay: `${index * 0.1}s` }}>
                  <div className={`group relative h-full overflow-hidden rounded-3xl bg-gradient-to-br p-6 text-white shadow-lg transition duration-300 hover:-translate-y-2 hover:shadow-2xl ${tip.color}`}>
                    <span aria-hidden="true" className="absolute -bottom-6 -right-2 text-8xl font-black text-white/20 transition duration-500 group-hover:scale-125">
                      {index + 1}
                    </span>

                    <div className="mb-5 inline-flex rounded-2xl bg-white p-3 text-gray-800 shadow-md transition duration-500 group-hover:rotate-[360deg]">
                      <Icon size={25} />
                    </div>

                    <h3 className="relative mb-2 text-lg font-bold drop-shadow-sm">
                      {tip.title}
                    </h3>

                    <p className="relative text-sm font-medium leading-6 text-white drop-shadow-sm">
                      {tip.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* MARKET NEWS & UPDATES */}
      <section className={container}>
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-orange-600">
              <Newspaper size={18} />
              KNOW YOUR MARKET
            </div>

            <h2 className={`${gradientText} from-orange-600 via-rose-500 to-orange-600 text-3xl font-extrabold sm:text-4xl`}>
              Market News & Updates
            </h2>

            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
              Helpful market insights and everyday shopping information.
            </p>
          </div>

          <span className="rounded-full bg-orange-50 px-4 py-2 text-xs font-semibold text-orange-700 dark:bg-orange-900/30 dark:text-orange-300">
            Shopping Insights
          </span>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {marketUpdates.map((item, index) => {
            const Icon = item.icon;

            return (
              <div key={item.title} className="hs-rise" style={{ animationDelay: `${index * 0.15}s` }}>
                <article className="group h-full overflow-hidden rounded-3xl bg-white shadow-md transition duration-300 hover:-translate-y-2 hover:shadow-2xl dark:bg-gray-900">
                  <div className={`hs-flow relative flex h-44 items-center justify-center bg-gradient-to-r ${item.color}`}>
                    <div aria-hidden="true" className="hs-awning absolute inset-x-0 top-0 h-9 text-black/20" />
                    <div className="hs-float mt-4">
                      <div className="rounded-full bg-white p-6 text-gray-800 shadow-xl transition duration-300 group-hover:scale-110">
                        <Icon size={42} />
                      </div>
                    </div>
                  </div>

                  <div className="p-5">
                    <span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-semibold text-orange-800 dark:bg-orange-900/40 dark:text-orange-300">
                      {item.category}
                    </span>

                    <h3 className="mt-4 text-lg font-bold leading-7 text-gray-800 transition group-hover:text-emerald-600 dark:text-white">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-gray-500 dark:text-gray-400">
                      {item.description}
                    </p>

                    <div className="mt-5 flex items-center gap-2 text-xs text-gray-400">
                      <Info size={14} />
                      General shopping information
                    </div>
                  </div>
                </article>
              </div>
            );
          })}
        </div>
      </section>

    </div>
  );
}