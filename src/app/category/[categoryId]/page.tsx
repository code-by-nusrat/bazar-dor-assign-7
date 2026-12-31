
import CategoryCard from '@/components/cardStyle/CategoryCard';
import Link from 'next/link';
import React from 'react';
import { getApi } from '@/lib/api';
import { categoryEn, productNameEn } from '@/lib/format';
interface Product {
    id: string;
    slug: string;
    category: string;
    image: string;
    nameBn: string;
    unit: string;
    today: number;
    change: {
        dir: 'up' | 'down' | 'flat';
        pct: number;
    };
}

interface Category {
    slug: string;
    nameBn: string;
}

type SortKey = 'default' | 'price-low' | 'price-high' | 'name';

const CategoryNews = async ({
    params,
    searchParams,
}: {
    params: Promise<{ categoryId: string }>;
    searchParams: Promise<{ sort?: string }>;
}) => {
    const { categoryId } = await params;
    const { sort } = await searchParams;

    // const [productsRes, categoriesRes] = await Promise.all([
    //     fetch(
    //         `https://openapi.programming-hero.com/api/bazardor/products?category=${categoryId}`
    //     ),
    //     fetch(`https://openapi.programming-hero.com/api/bazardor/categories`),
    // ]);
    

    // if (!productsRes.ok) {
    //     throw new Error('Failed to fetch products');
    // }

    // const data: Product[] = await productsRes.json();
    // const categories: Category[] = categoriesRes.ok
    //     ? await categoriesRes.json()
    //     : [];
// Get both lists. If the API fails, we get [] instead of a crash.
const [allProducts, categories] = await Promise.all([
    getApi<Product[]>('/products', []),
    getApi<Category[]>('/categories', []),
]);

// Keep only the products of this category (chal, dal, tel...)
const data = allProducts.filter((p) => p.category === categoryId);
    const categoryName = categoryEn(
        categories.find((c) => c.slug === categoryId)?.slug ?? categoryId
    );

    // sorting: low price / high price / by name
    const sortKey: SortKey =
        sort === 'price-low' || sort === 'price-high' || sort === 'name'
            ? sort
            : 'default';

    const products = [...data].sort((a, b) => {
        switch (sortKey) {
            case 'price-low':
                return a.today - b.today;
            case 'price-high':
                return b.today - a.today;
            case 'name':
                return productNameEn(a).localeCompare(productNameEn(b), 'en');
            default:
                return 0;
        }
    });

    const firstDataImage = data[0]?.image;
    const dataLength = data.length;
    const count = dataLength.toLocaleString('en-US');

    return (
        <main className="min-h-screen bg-base-200 dark:bg-dark-bg dark:text-dark-text">
            <div>
                <div className="mx-auto w-full max-w-7xl px-3 py-5 sm:px-5 sm:py-6 lg:px-8">
                    {/* Category header */}
                    <section className="rounded-2xl border border-gray-200 bg-white p-4 sm:p-5 md:p-6 dark:border-dark-border dark:bg-dark-surface">
                        <div className="flex min-w-0 items-center gap-3 sm:gap-4">
                            <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-gray-100 text-2xl sm:size-14 sm:text-3xl dark:bg-dark-surface-2">
                                {firstDataImage}
                            </div>

                            <div className="min-w-0">
                                <h1 className="text-lg font-bold sm:text-xl md:text-2xl">
                                    {categoryName}
                                </h1>

                                <p className="mt-1 text-xs text-gray-600 dark:text-dark-muted sm:text-sm">
                                    Today&apos;s prices and changes for {count} products
                                </p>
                            </div>
                        </div>
                    </section>

                    {/* Sorting section */}
                    <section className="mt-4 rounded-2xl border border-gray-200 bg-white p-3 sm:mt-5 sm:p-4 dark:border-dark-border dark:bg-dark-surface">
                        <form className="flex flex-wrap items-center justify-end gap-3">
                            <label
                                htmlFor="sort-products"
                                className="shrink-0 text-sm text-gray-500 dark:text-dark-muted"
                            >
                                Sort by
                            </label>

                            <select
                                id="sort-products"
                                name="sort"
                                defaultValue={sortKey}
                                className="select select-bordered w-36 max-w-full sm:select-md sm:w-44 dark:bg-dark-surface-2 dark:text-dark-text dark:border-dark-border"
                            >
                                <option value="default" className="dark:bg-dark-surface dark:text-dark-text">Default</option>
                                <option value="price-low" className="dark:bg-dark-surface dark:text-dark-text">Low Price</option>
                                <option value="price-high" className="dark:bg-dark-surface dark:text-dark-text">High Price</option>
                                <option value="name" className="dark:bg-dark-surface dark:text-dark-text">By Name</option>
                            </select>

                            <button
                                type="submit"
                                className="rounded-lg bg-[#05893E] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#047535]"
                            >
                                Apply
                            </button>
                        </form>
                    </section>

                    {/* Product count */}
                    <div className="py-4">
                        <p className="text-sm font-medium text-gray-600 dark:text-dark-muted sm:text-base">
                            Showing {count} products
                        </p>
                    </div>

                    {/* Product grid */}
                    {dataLength > 0 ? (
                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
                            {products.map((product) => (
                                <CategoryCard key={product.id} product={product} />
                            ))}
                        </div>
                    ) : (
                        <div className="rounded-xl border border-gray-200 bg-white p-8 text-center dark:border-dark-border dark:bg-dark-surface">
                            <p className="text-gray-600 dark:text-dark-muted">
                                No products found in this category.
                            </p>
                        </div>
                    )}
                </div>

                <Link href="/">
                    <h2 className="mb-0 mt-20 text-center text-gray-600 dark:text-dark-muted">
                        ← Back to Home
                    </h2>
                </Link>
            </div>
        </main>
    );
};

export default CategoryNews;