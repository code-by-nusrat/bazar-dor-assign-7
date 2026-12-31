import { TrendingUp } from 'lucide-react';
import { getApi } from '@/lib/api';
import type { Category, Product } from '@/lib/price-history';
import PriceHistoryExplorer from '@/components/price-history/PriceHistoryExplorer';

export const metadata = {
    title: 'Price History | BazarDor',
    description:
        'Explore historical price trends of rice, pulses, oil, vegetables, fish, meat, eggs, and spices in BDT.',
};

const PriceHistoryPage = async () => {
    const [categories, products] = await Promise.all([
        getApi<Category[]>('/categories', []),
        getApi<Product[]>('/products', []),
    ]);

    return (
        <main className="min-h-screen bg-base-200 dark:bg-dark-bg dark:text-dark-text">
            <div className="mx-auto w-full max-w-7xl px-3 py-5 sm:px-5 sm:py-6 lg:px-8">
                <section className="mb-5 rounded-2xl border border-gray-200 bg-white p-4 sm:mb-6 sm:p-6 dark:border-dark-border dark:bg-dark-surface">
                    <div className="flex items-center gap-3 sm:gap-4">
                        <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-green-50 text-[#05893E] sm:size-12 dark:bg-dark-green/15 dark:text-dark-green-light">
                            <TrendingUp className="size-6" />
                        </div>
                        <div>
                            <h1 className="text-xl font-bold sm:text-2xl">
                                Price History
                            </h1>
                            <p className="mt-0.5 text-xs text-gray-600 dark:text-dark-muted sm:text-sm">
                                Compare historical market price trends in BDT
                                (৳) across categories and products.
                            </p>
                        </div>
                    </div>
                </section>

                <PriceHistoryExplorer
                    categories={Array.isArray(categories) ? categories : []}
                    products={Array.isArray(products) ? products : []}
                />
            </div>
        </main>
    );
};

export default PriceHistoryPage;
