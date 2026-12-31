import React from 'react';
import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import { headers } from 'next/headers';
import { auth } from '@/lib/auth';
import { getApi } from '@/lib/api';
import {
    categoryEn,
    divisionEn,
    en,
    marketEn,
    productNameEn,
    unitEn,
} from '@/lib/format';

interface IMarket {
    market: string;
    division: string;
    min: number;
    max: number;
}

interface IProduct {
    slug: string;
    image: string;
    nameBn: string;
    nameEn?: string;
    category: string;
    unit: string;
    today: number;
    yesterday: number;
    change?: { dir: 'up' | 'down' | 'flat'; pct: number };
    markets?: IMarket[];
}

interface IProductDetailsPage {
    params: Promise<{
        slug: string;
    }>;
}

const formatNumber = (n: number) =>
    Number.isInteger(n)
        ? n.toLocaleString('en-US')
        : n.toLocaleString('en-US', {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
          });

const ProductImage = ({ src, alt }: { src: string; alt: string }) => {
    const isUrl = /^(https?:)?\//.test(src);
    return (
        <div className="flex size-16 shrink-0 items-center justify-center rounded-xl bg-gray-100 dark:bg-dark-surface-2 text-3xl sm:size-20">
            {isUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                    src={src}
                    alt={alt}
                    className="size-full rounded-xl object-cover"
                />
            ) : (
                <span aria-hidden>{src}</span>
            )}
        </div>
    );
};

const ProductDetailsPage = async ({ params }: IProductDetailsPage) => {
    const { slug } = await params;

    // Sign in check (redirect to sign-in page if logged out)
    let session = null;
    try {
        session = await auth.api.getSession({ headers: await headers() });
    } catch (error) {
        console.error('Session error:', error);
    }

    if (!session) {
        redirect(`/sign-in?callbackUrl=${encodeURIComponent(`/${slug}`)}`);
    }

    // Safe API call: returns [] if the API fails, never crashes
    const productData = await getApi<IProduct[]>('/products', []);
    const product = productData.find((pro) => pro.slug === slug);

    if (!product) {
        notFound();
    }

    const name = productNameEn(product);
    const unit = unitEn(product.unit);
    const categoryName = categoryEn(product.category);

    const diff = Math.abs(product.today - product.yesterday);
    const { dir, pct } = product.change ?? { dir: 'flat' as const, pct: 0 };

    const trend =
        dir === 'up'
            ? { word: 'rising', color: 'text-red-600 dark:text-red-400', arrow: '▲' }
            : dir === 'down'
              ? { word: 'falling', color: 'text-green-600 dark:text-dark-green-light', arrow: '▼' }
              : { word: 'unchanged', color: 'text-gray-500 dark:text-dark-muted dark:text-dark-muted', arrow: '–' };

    const markets = product.markets ?? [];

    const rows = markets
        .map((m) => ({ ...m, avg: (m.min + m.max) / 2 }))
        .sort((a, b) => a.avg - b.avg);

    const lowest = markets.length
        ? Math.min(...markets.map((m) => m.min))
        : product.today;
    const highest = markets.length
        ? Math.max(...markets.map((m) => m.max))
        : product.today;

    return (
        <div className="mx-auto w-full max-w-7xl px-3 py-5 sm:px-5 sm:py-6 lg:px-8 dark:text-dark-text">
            {/* breadcrumb */}
            <nav className="mb-5 flex flex-wrap items-center gap-2 text-xs text-gray-600 dark:text-dark-muted">
                <Link href="/" className="hover:underline">
                    Home
                </Link>
                <span>&gt;</span>
                <Link
                    href={`/category/${product.category}`}
                    className="hover:underline"
                >
                    {categoryName}
                </Link>
                <span>&gt;</span>
                <span className="font-medium text-gray-900 dark:text-dark-text">
                    {name}
                </span>
            </nav>

            {/* header card */}
            <section className="flex flex-col gap-4 rounded-2xl border border-gray-200 bg-white dark:border-dark-border dark:bg-dark-surface p-4 sm:flex-row sm:items-center sm:justify-between sm:p-6">
                <div className="flex items-center gap-4">
                    <ProductImage src={product.image} alt={name} />
                    <div>
                        <h1 className="text-2xl font-bold sm:text-3xl">
                            {name}
                        </h1>
                        <p className="text-xs text-gray-500 dark:text-dark-muted">
                            Per {unit} · {categoryName}
                        </p>
                        <p className="mt-1 text-xs text-gray-700 dark:text-dark-muted">
                            Price is{' '}
                            <b className={trend.color}>{trend.word}</b>{' '}
                            compared to yesterday
                            {dir !== 'flat' && <> · {en(diff)} BDT</>}
                        </p>
                    </div>
                </div>

                <div className="rounded-2xl bg-gray-100 dark:bg-dark-surface-2 px-6 py-3 text-center sm:min-w-40">
                    <p className="text-xs text-gray-500 dark:text-dark-muted">Today&apos;s Price</p>
                    <p className="text-4xl font-bold">{formatNumber(product.today)}</p>
                    <p className="text-xs text-gray-500 dark:text-dark-muted">BDT / {unit}</p>
                    <p className={`mt-1 text-xs font-semibold ${trend.color}`}>
                        {trend.arrow} {Math.abs(pct).toLocaleString('en-US')}%
                    </p>
                </div>
            </section>

            {/* summary + table card */}
            <section className="mt-5 rounded-2xl border border-gray-200 bg-white dark:border-dark-border dark:bg-dark-surface p-4 sm:p-6">
                <h2 className="mb-4 text-lg font-bold">Price Summary</h2>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    <div className="rounded-xl border border-gray-200 p-4 dark:border-dark-border dark:bg-dark-surface-2">
                        <p className="text-xs text-gray-500 dark:text-dark-muted">Lowest Price</p>
                        <p className="mt-1 text-green-600 dark:text-dark-green-light">
                            <span className="text-2xl font-bold">
                                {formatNumber(lowest)}
                            </span>{' '}
                            <span className="text-sm">BDT</span>
                        </p>
                        <p className="mt-1 text-xs text-gray-500 dark:text-dark-muted">
                            Lowest-priced market
                        </p>
                    </div>

                    <div className="rounded-xl border border-gray-200 p-4 dark:border-dark-border dark:bg-dark-surface-2">
                        <p className="text-xs text-gray-500 dark:text-dark-muted">Highest Price</p>
                        <p className="mt-1 text-red-600 dark:text-red-400">
                            <span className="text-2xl font-bold">
                                {formatNumber(highest)}
                            </span>{' '}
                            <span className="text-sm">BDT</span>
                        </p>
                        <p className="mt-1 text-xs text-gray-500 dark:text-dark-muted">
                            Highest-priced market
                        </p>
                    </div>

                    <div className="rounded-xl border border-gray-200 p-4 dark:border-dark-border dark:bg-dark-surface-2">
                        <p className="text-xs text-gray-500 dark:text-dark-muted">Average Price</p>
                        <p className="mt-1 text-green-600 dark:text-dark-green-light">
                            <span className="text-2xl font-bold">
                                {formatNumber(product.today)}
                            </span>{' '}
                            <span className="text-sm">BDT</span>
                        </p>
                        <p className="mt-1 text-xs text-gray-500 dark:text-dark-muted">
                            Per {unit}
                        </p>
                    </div>
                </div>

                <h2 className="mb-3 mt-8 text-lg font-bold">
                    Today&apos;s Market-wise Prices
                </h2>

                {rows.length > 0 ? (
                    <div className="overflow-x-auto rounded-xl border border-gray-200 dark:border-dark-border">
                        <table className="w-full min-w-160 text-sm">
                            <thead>
                                <tr className="text-xs text-gray-500 dark:text-dark-muted">
                                    <th className="px-4 py-3 text-left font-normal">
                                        Market
                                    </th>
                                    <th className="px-4 py-3 text-left font-normal">
                                        Division
                                    </th>
                                    <th className="px-4 py-3 text-right font-normal">
                                        Min
                                    </th>
                                    <th className="px-4 py-3 text-right font-normal">
                                        Max
                                    </th>
                                    <th className="px-4 py-3 text-right font-normal">
                                        Average
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {rows.map((row) => (
                                    <tr
                                        key={`${row.market}-${row.division}`}
                                        className="border-t border-gray-200 odd:bg-gray-50 dark:border-dark-border dark:odd:bg-dark-surface-2 dark:hover:bg-dark-surface-2"
                                    >
                                        <td className="px-4 py-3 font-semibold">
                                            {marketEn(row.market)}
                                        </td>
                                        <td className="px-4 py-3 text-gray-700 dark:text-dark-muted">
                                            {divisionEn(row.division)}
                                        </td>
                                        <td className="px-4 py-3 text-right text-gray-600 dark:text-dark-muted">
                                            {formatNumber(row.min)} BDT
                                        </td>
                                        <td className="px-4 py-3 text-right text-gray-600 dark:text-dark-muted">
                                            {formatNumber(row.max)} BDT
                                        </td>
                                        <td className="px-4 py-3 text-right font-bold">
                                            {formatNumber(row.avg)} BDT
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                ) : (
                    <p className="rounded-xl border border-gray-200 p-4 text-center text-sm text-gray-500 dark:text-dark-muted">
                        Market-wise prices are not available for this product.
                    </p>
                )}
            </section>
        </div>
    );
};

export default ProductDetailsPage;
