'use client';

import { useEffect, useMemo, useRef, useState, useTransition } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
    AlertCircle,
    ArrowRight,
    Inbox,
    Loader2,
    RefreshCw,
} from 'lucide-react';
import PriceHistoryChart from './PriceHistoryChart';
import { categoryEn, productNameEn, unitEn } from '@/lib/format';
import {
    computePriceStats,
    DEFAULT_PRICE_RANGE,
    filterPointsByRange,
    formatTaka,
    getPriceRangeLabel,
    PRICE_RANGES,
    type Category,
    type PriceRangeKey,
    type Product,
} from '@/lib/price-history';
import { getSamplePriceHistory } from '@/data/price-history-sample';

interface PriceHistoryExplorerProps {
    categories: Category[];
    products: Product[];
}

interface NormalizedProduct {
    raw: Product;
    id: string;
    name: string;
    unit: string;
    categoryKey: string;
    currentPrice: number;
}

interface NormalizedCategory {
    id: string;
    name: string;
    icon: string;
}

const formatShortDate = (timestamp: number): string =>
    new Intl.DateTimeFormat('en-GB', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
    }).format(new Date(timestamp));

const PriceHistoryExplorer = ({
    categories,
    products,
}: PriceHistoryExplorerProps) => {
    const router = useRouter();
    const [isRefreshing, startRefreshTransition] = useTransition();

    // Map category id & slug aliases to one canonical category key
    const { normalizedCategories, normalizedProducts } = useMemo(() => {
        const keyByAlias = new Map<string, string>();
        const cats: NormalizedCategory[] = categories.map((c, idx) => {
            const key = String(c.slug || c.id || `cat-${idx}`);
            keyByAlias.set(key, key);
            if (c.id !== undefined && c.id !== null) {
                keyByAlias.set(String(c.id), key);
            }
            if (c.slug) keyByAlias.set(c.slug, key);
            return {
                id: key,
                name: categoryEn(c.slug || String(c.id) || c.nameBn || key),
                icon: c.icon || '🛒',
            };
        });

        const prods: NormalizedProduct[] = products
            .filter((p) => p && p.id !== undefined && p.id !== null)
            .map((p) => ({
                raw: p,
                id: String(p.id),
                name: productNameEn(p),
                unit: unitEn(p.unit || 'kg'),
                categoryKey:
                    keyByAlias.get(String(p.category)) ?? String(p.category),
                currentPrice: typeof p.today === 'number' ? p.today : 0,
            }));

        const knownIds = new Set(cats.map((c) => c.id));
        for (const p of prods) {
            if (!knownIds.has(p.categoryKey)) {
                knownIds.add(p.categoryKey);
                cats.push({
                    id: p.categoryKey,
                    name: categoryEn(p.categoryKey),
                    icon: '🛒',
                });
            }
        }

        prods.sort(
            (a, b) =>
                a.categoryKey.localeCompare(b.categoryKey) ||
                a.name.localeCompare(b.name, 'en')
        );

        return {
            normalizedCategories: cats,
            normalizedProducts: prods,
        };
    }, [categories, products]);

    const initialCategoryId = useMemo(() => {
        for (const cat of normalizedCategories) {
            if (
                normalizedProducts.some((p) => p.categoryKey === cat.id)
            ) {
                return cat.id;
            }
        }
        return normalizedCategories[0]?.id ?? '';
    }, [normalizedCategories, normalizedProducts]);

    const [categoryId, setCategoryId] = useState<string>(initialCategoryId);
    const [productId, setProductId] = useState<string>(() => {
        const first = normalizedProducts.find(
            (p) => p.categoryKey === initialCategoryId
        );
        return first?.id ?? '';
    });
    const [range, setRange] = useState<PriceRangeKey>(DEFAULT_PRICE_RANGE);

    // Brief visual loading state while updating chart for a new selection/range
    const [isUpdating, setIsUpdating] = useState<boolean>(false);
    const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    useEffect(() => {
        return () => {
            if (timerRef.current) clearTimeout(timerRef.current);
        };
    }, []);

    const triggerChartUpdate = () => {
        if (timerRef.current) clearTimeout(timerRef.current);
        setIsUpdating(true);
        timerRef.current = setTimeout(() => {
            setIsUpdating(false);
            timerRef.current = null;
        }, 220);
    };

    const productsInCategory = useMemo(
        () =>
            normalizedProducts
                .filter((p) => p.categoryKey === categoryId)
                .sort((a, b) => a.name.localeCompare(b.name, 'en')),
        [normalizedProducts, categoryId]
    );

    const selectedProduct = useMemo(
        () =>
            normalizedProducts.find((p) => p.id === productId) ??
            productsInCategory[0] ??
            null,
        [normalizedProducts, productId, productsInCategory]
    );

    const selectedCategory = useMemo(
        () => normalizedCategories.find((c) => c.id === categoryId) ?? null,
        [normalizedCategories, categoryId]
    );

    const fullHistory = useMemo(() => {
        if (!selectedProduct) return [];
        return getSamplePriceHistory(
            selectedProduct.id,
            selectedProduct.currentPrice
        );
    }, [selectedProduct]);

    const points = useMemo(
        () => filterPointsByRange(fullHistory, range),
        [fullHistory, range]
    );

    const stats = useMemo(() => computePriceStats(points), [points]);

    const handleCategoryChange = (nextCategoryId: string) => {
        setCategoryId(nextCategoryId);
        const nextProducts = normalizedProducts
            .filter((p) => p.categoryKey === nextCategoryId)
            .sort((a, b) => a.name.localeCompare(b.name, 'en'));
        setProductId(nextProducts[0]?.id ?? '');
        triggerChartUpdate();
    };

    const handleProductChange = (nextProductId: string) => {
        setProductId(nextProductId);
        triggerChartUpdate();
    };

    const handleRangeChange = (nextRange: PriceRangeKey) => {
        setRange(nextRange);
        triggerChartUpdate();
    };

    // Catalog unavailable (external API failed) -> error state with retry
    if (normalizedProducts.length === 0) {
        return (
            <section className="rounded-2xl border border-gray-200 bg-white p-6 text-center sm:p-10 dark:border-dark-border dark:bg-dark-surface">
                <AlertCircle className="mx-auto size-10 text-amber-500" />
                <h2 className="mt-3 text-lg font-bold sm:text-xl">
                    Unable to load products right now
                </h2>
                <p className="mx-auto mt-2 max-w-md text-sm text-gray-600 dark:text-dark-muted">
                    We couldn&apos;t fetch categories and products from the market
                    price service. Please check your connection and try again.
                </p>
                <button
                    type="button"
                    disabled={isRefreshing}
                    onClick={() =>
                        startRefreshTransition(() => router.refresh())
                    }
                    className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#05893E] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#047535] disabled:opacity-60"
                >
                    {isRefreshing ? (
                        <Loader2 className="size-4 animate-spin" />
                    ) : (
                        <RefreshCw className="size-4" />
                    )}
                    {isRefreshing ? 'Retrying…' : 'Try again'}
                </button>
            </section>
        );
    }

    const rangeLabel = getPriceRangeLabel(range);
    const unit = selectedProduct?.unit ?? 'kg';
    const hasProductHistory = fullHistory.length > 0;
    const hasRangePoints = points.length > 0;

    // Suggest a product that actually has sample history when current one is empty
    const fallbackWithHistory =
        normalizedProducts.find(
            (p) =>
                p.id !== selectedProduct?.id &&
                getSamplePriceHistory(p.id, p.currentPrice).length > 0
        ) ?? null;

    const rangeHintPhrase: Record<PriceRangeKey, string> = {
        '7d': 'the last 7 days',
        '30d': 'the last 30 days',
        '3m': 'the last 3 months',
        '6m': 'the last 6 months',
        '1y': 'the last year',
        all: 'all time',
    };
    const phrase = rangeHintPhrase[range];
    const lastPointDate = hasRangePoints
        ? formatShortDate(points[points.length - 1].timestamp)
        : null;

    const statCards = [
        {
            label: 'Current Price',
            value: hasRangePoints
                ? formatTaka(stats.current)
                : !hasProductHistory && selectedProduct
                  ? formatTaka(selectedProduct.currentPrice)
                  : '—',
            hint: hasRangePoints
                ? `Latest price (${lastPointDate})`
                : !hasProductHistory
                  ? "Today's listed market price"
                  : `No records for ${phrase}`,
            valueClass: 'text-[#05893E] dark:text-dark-green-light',
        },
        {
            label: 'Highest Price',
            value: formatTaka(stats.highest),
            hint: hasRangePoints
                ? `Highest in ${phrase}`
                : `No records for ${phrase}`,
            valueClass: 'text-red-600 dark:text-red-400',
        },
        {
            label: 'Lowest Price',
            value: formatTaka(stats.lowest),
            hint: hasRangePoints
                ? `Lowest in ${phrase}`
                : `No records for ${phrase}`,
            valueClass: 'text-green-600 dark:text-dark-green-light',
        },
        {
            label: 'Average Price',
            value: formatTaka(stats.average),
            hint: hasRangePoints
                ? `Mean of ${points.length} daily records`
                : `No records for ${phrase}`,
            valueClass: 'text-gray-900 dark:text-dark-text',
        },
    ];

    const selectClass =
        'select select-bordered w-full max-w-full dark:bg-dark-surface-2 dark:text-dark-text dark:border-dark-border focus:outline-none focus:border-[#16A34A]';

    return (
        <div className="space-y-5 sm:space-y-6">
            {/* Category, Product & Date Filters */}
            <section className="rounded-2xl border border-gray-200 bg-white p-4 sm:p-6 dark:border-dark-border dark:bg-dark-surface">
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                        <h2 className="text-base font-bold sm:text-lg">
                            Select category &amp; product
                        </h2>
                        <p className="mt-0.5 text-xs text-gray-500 dark:text-dark-muted sm:text-sm">
                            Live categories and products from Bazar Dor, with
                            sample historical price trends per product.
                        </p>
                    </div>
                    <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-600 dark:bg-dark-surface-2 dark:text-dark-muted">
                        {normalizedProducts.length} products in{' '}
                        {normalizedCategories.length} categories
                    </span>
                </div>

                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                        <label
                            htmlFor="price-history-category"
                            className="mb-1.5 block text-xs font-medium text-gray-600 dark:text-dark-muted sm:text-sm"
                        >
                            Category
                        </label>
                        <select
                            id="price-history-category"
                            value={categoryId}
                            onChange={(e) =>
                                handleCategoryChange(e.target.value)
                            }
                            className={selectClass}
                        >
                            {normalizedCategories.map((cat) => {
                                const count = normalizedProducts.filter(
                                    (p) => p.categoryKey === cat.id
                                ).length;
                                return (
                                    <option
                                        key={cat.id}
                                        value={cat.id}
                                        className="dark:bg-dark-surface dark:text-dark-text"
                                    >
                                        {cat.icon ? `${cat.icon} ` : ''}
                                        {cat.name} ({count})
                                    </option>
                                );
                            })}
                        </select>
                    </div>

                    <div>
                        <label
                            htmlFor="price-history-product"
                            className="mb-1.5 block text-xs font-medium text-gray-600 dark:text-dark-muted sm:text-sm"
                        >
                            Product
                        </label>
                        <select
                            id="price-history-product"
                            value={selectedProduct?.id ?? ''}
                            onChange={(e) =>
                                handleProductChange(e.target.value)
                            }
                            disabled={productsInCategory.length === 0}
                            className={selectClass}
                        >
                            {productsInCategory.length === 0 ? (
                                <option value="">No products in category</option>
                            ) : (
                                productsInCategory.map((p) => (
                                    <option
                                        key={p.id}
                                        value={p.id}
                                        className="dark:bg-dark-surface dark:text-dark-text"
                                    >
                                        {p.name} —{' '}
                                        {formatTaka(p.currentPrice)}/{p.unit}
                                    </option>
                                ))
                            )}
                        </select>
                    </div>
                </div>

                <div className="mt-5">
                    <p className="mb-2 text-xs font-medium text-gray-600 dark:text-dark-muted sm:text-sm">
                        Date range
                    </p>
                    <div
                        className="flex flex-wrap gap-2"
                        role="group"
                        aria-label="Date range filter"
                    >
                        {PRICE_RANGES.map((r) => {
                            const active = range === r.key;
                            return (
                                <button
                                    key={r.key}
                                    type="button"
                                    aria-pressed={active}
                                    onClick={() => handleRangeChange(r.key)}
                                    className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition sm:px-4 sm:text-sm ${
                                        active
                                            ? 'bg-[#05893E] text-white shadow-sm'
                                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-dark-surface-2 dark:text-dark-muted dark:hover:text-dark-text'
                                    }`}
                                >
                                    {r.label}
                                </button>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Stat cards */}
            <section
                aria-label="Price statistics"
                className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4"
            >
                {statCards.map((card) => (
                    <div
                        key={card.label}
                        className="rounded-2xl border border-gray-200 bg-white p-4 sm:p-5 dark:border-dark-border dark:bg-dark-surface"
                    >
                        <p className="text-xs font-medium text-gray-500 dark:text-dark-muted sm:text-sm">
                            {card.label}
                        </p>
                        <p
                            className={`mt-2 text-xl font-bold sm:text-2xl md:text-3xl ${card.valueClass}`}
                        >
                            {card.value}
                        </p>
                        <p className="mt-1.5 text-[11px] leading-snug text-gray-500 dark:text-dark-muted sm:text-xs">
                            {card.hint}
                        </p>
                    </div>
                ))}
            </section>

            {/* Chart card */}
            <section className="rounded-2xl border border-gray-200 bg-white p-4 sm:p-6 dark:border-dark-border dark:bg-dark-surface">
                <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="flex min-w-0 items-center gap-3">
                        <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-gray-100 text-2xl dark:bg-dark-surface-2">
                            {selectedProduct?.raw.image ||
                                selectedCategory?.icon ||
                                '🛒'}
                        </div>
                        <div className="min-w-0">
                            <h2 className="truncate text-base font-bold sm:text-xl">
                                {selectedProduct?.name ?? 'Selected product'} —
                                Price History
                            </h2>
                            <p className="mt-0.5 text-xs text-gray-500 dark:text-dark-muted sm:text-sm">
                                {selectedCategory?.name} · Price in BDT (৳) per{' '}
                                {unit}
                            </p>
                        </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 text-xs text-gray-600 dark:text-dark-muted">
                        <span className="inline-flex items-center gap-1.5">
                            <span className="h-0.5 w-4 rounded bg-[#05893E] dark:bg-dark-green-light" />
                            Price (৳)
                        </span>
                        {stats.average !== null && hasRangePoints && (
                            <span className="inline-flex items-center gap-1.5">
                                <span className="h-0 w-4 border-t-2 border-dashed border-amber-600 dark:border-amber-400" />
                                Average
                            </span>
                        )}
                        {selectedProduct && (
                            <Link
                                href={`/${selectedProduct.raw.slug}`}
                                className="inline-flex items-center gap-1 font-medium text-[#05893E] hover:underline dark:text-dark-green-light"
                            >
                                Market comparison
                                <ArrowRight className="size-3.5" />
                            </Link>
                        )}
                    </div>
                </div>

                <div className="mt-5">
                    {isUpdating ? (
                        <div
                            className="animate-pulse"
                            aria-busy="true"
                            aria-label="Updating chart"
                        >
                            <div className="mb-3 flex items-center gap-2 text-xs text-gray-500 dark:text-dark-muted">
                                <Loader2 className="size-3.5 animate-spin" />
                                Updating chart…
                            </div>
                            <div className="h-72 w-full rounded-xl bg-gray-100 sm:h-80 lg:h-96 dark:bg-dark-surface-2" />
                        </div>
                    ) : !selectedProduct || !hasProductHistory ? (
                        <div className="rounded-xl border border-dashed border-gray-300 bg-gray-50 p-6 text-center sm:p-10 dark:border-dark-border dark:bg-dark-surface-2">
                            <Inbox className="mx-auto size-10 text-gray-400 dark:text-dark-muted" />
                            <h3 className="mt-3 text-base font-bold sm:text-lg">
                                No price history available for{' '}
                                {selectedProduct?.name ?? 'this product'}
                            </h3>
                            <p className="mx-auto mt-2 max-w-lg text-xs text-gray-600 dark:text-dark-muted sm:text-sm">
                                We don&apos;t have historical price records for
                                this item yet. Try selecting another product to
                                explore its price trend.
                                {selectedProduct
                                    ? ` Today's listed price is ${formatTaka(selectedProduct.currentPrice)} per ${unit}.`
                                    : ''}
                            </p>
                            {fallbackWithHistory && (
                                <button
                                    type="button"
                                    onClick={() => {
                                        setCategoryId(
                                            fallbackWithHistory.categoryKey
                                        );
                                        setProductId(fallbackWithHistory.id);
                                        triggerChartUpdate();
                                    }}
                                    className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#05893E] px-4 py-2 text-xs font-medium text-white transition hover:bg-[#047535] sm:text-sm"
                                >
                                    View {fallbackWithHistory.name} history
                                    <ArrowRight className="size-4" />
                                </button>
                            )}
                        </div>
                    ) : !hasRangePoints ? (
                        <div className="rounded-xl border border-dashed border-gray-300 bg-gray-50 p-6 text-center sm:p-10 dark:border-dark-border dark:bg-dark-surface-2">
                            <Inbox className="mx-auto size-10 text-gray-400 dark:text-dark-muted" />
                            <h3 className="mt-3 text-base font-bold sm:text-lg">
                                No data for {rangeLabel}
                            </h3>
                            <p className="mx-auto mt-2 max-w-md text-xs text-gray-600 dark:text-dark-muted sm:text-sm">
                                There are no recorded prices in this date range
                                for {selectedProduct.name}. Try a wider date
                                range.
                            </p>
                            <button
                                type="button"
                                onClick={() => handleRangeChange('all')}
                                className="mt-5 rounded-lg bg-[#05893E] px-4 py-2 text-xs font-medium text-white transition hover:bg-[#047535] sm:text-sm"
                            >
                                Show All Time
                            </button>
                        </div>
                    ) : (
                        <>
                            <PriceHistoryChart
                                points={points}
                                average={stats.average}
                                productName={selectedProduct.name}
                                unit={unit}
                                range={range}
                            />
                            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-gray-500 dark:text-dark-muted">
                                <span>
                                    {points.length} price point
                                    {points.length === 1 ? '' : 's'} ·{' '}
                                    {formatShortDate(points[0].timestamp)} –{' '}
                                    {formatShortDate(
                                        points[points.length - 1].timestamp
                                    )}
                                </span>
                                <span>
                                    Range ({rangeLabel}):{' '}
                                    {formatTaka(stats.lowest)} –{' '}
                                    {formatTaka(stats.highest)}
                                </span>
                            </div>
                        </>
                    )}
                </div>

                <div className="mt-5 rounded-xl bg-gray-50 px-3.5 py-2.5 text-xs leading-relaxed text-gray-600 dark:bg-dark-surface-2 dark:text-dark-muted">
                    Showing realistic sample historical prices because live
                    backend price tracking is not available yet. Each product has
                    its own distinct price series, and the latest point matches
                    today&apos;s listed market price.
                </div>
            </section>
        </div>
    );
};

export default PriceHistoryExplorer;
