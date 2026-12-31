import Link from "next/link";
import { ArrowRight, History, LayoutGrid, TrendingUp } from "lucide-react";

const features = [
  {
    title: "Today's Prices",
    description: "See what everyday essentials cost, in BDT, with whether each price has gone up or down.",
    icon: TrendingUp,
    color: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300",
  },
  {
    title: "Browse by Category",
    description: "Find what you need quickly, from rice and pulses to fish, meat and spices.",
    icon: LayoutGrid,
    color: "bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300",
  },
  {
    title: "Price History",
    description: "Look back at how prices have moved before you decide when and what to buy.",
    icon: History,
    color: "bg-sky-100 text-sky-700 dark:bg-sky-900/40 dark:text-sky-300",
  },
];

const steps = [
  { title: "Pick a category", description: "Start with the kind of item you are shopping for." },
  { title: "Check the price", description: "See the latest listed price and how it has changed." },
  { title: "Shop with a plan", description: "Set your budget before you head to the market." },
];

export default function AboutPage() {
  return (
    <div className="mx-auto w-full max-w-[1294px] space-y-16 px-4 py-12 sm:px-6 xl:px-0">
      <section className="rounded-3xl bg-gradient-to-br from-emerald-700 to-teal-900 px-6 py-16 text-center text-white">
        <p className="text-sm font-semibold text-amber-300">ABOUT BAZARDOR</p>
        <h1 className="mt-3 text-3xl font-extrabold sm:text-5xl">
          Essential prices at a glance
        </h1>
        <p className="mx-auto mt-4 max-w-2xl leading-7 text-emerald-50">
          BazarDor helps you check the prices of daily essentials before you go
          shopping, so you can plan your budget and buy with confidence.
        </p>
      </section>

      <section className="mx-auto max-w-3xl text-center">
        <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl dark:text-white">
          Why we built it
        </h2>
        <p className="mt-4 leading-7 text-gray-600 dark:text-gray-400">
          Market prices change often, and it is hard to know what is fair before
          you reach the shop. BazarDor brings those prices together in one simple
          place that anyone can read.
        </p>
      </section>

      <section>
        <h2 className="mb-8 text-center text-2xl font-bold text-gray-900 sm:text-3xl dark:text-white">
          What you can do
        </h2>
        <div className="grid gap-5 md:grid-cols-3">
          {features.map(({ title, description, icon: Icon, color }) => (
            <div
              key={title}
              className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg dark:border-gray-800 dark:bg-gray-900"
            >
              <div className={`inline-flex rounded-2xl p-3 ${color}`}>
                <Icon size={26} />
              </div>
              <h3 className="mt-4 text-lg font-bold text-gray-900 dark:text-white">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-gray-500 dark:text-gray-400">{description}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-8 text-center text-2xl font-bold text-gray-900 sm:text-3xl dark:text-white">
          How it works
        </h2>
        <ol className="grid gap-5 md:grid-cols-3">
          {steps.map((step, index) => (
            <li
              key={step.title}
              className="rounded-2xl bg-emerald-50 p-6 text-center dark:bg-emerald-950/40"
            >
              <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-emerald-600 font-bold text-white">
                {index + 1}
              </span>
              <h3 className="mt-4 font-bold text-gray-900 dark:text-white">{step.title}</h3>
              <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">{step.description}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="rounded-3xl border border-amber-200 bg-amber-50 px-6 py-10 text-center dark:border-amber-900 dark:bg-amber-950/30">
        <p className="text-gray-700 dark:text-gray-300">
          All prices are approximate and subject to market conditions.
        </p>
        <Link
          href="/"
          className="mt-5 inline-flex items-center gap-2 rounded-full bg-emerald-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700"
        >
          See today&apos;s prices <ArrowRight size={16} />
        </Link>
      </section>
    </div>
  );
}