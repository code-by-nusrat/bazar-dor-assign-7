// Pure frontend types & helpers for Price History (no backend or DB dependencies).

export interface Category {
    id: string | number;
    slug?: string;
    nameBn?: string;
    icon?: string;
}

export interface Product {
    id: number | string;
    slug: string;
    nameBn: string;
    nameEn?: string;
    category: string;
    categoryNameBn?: string;
    categoryIcon?: string;
    unit: string;
    image: string;
    today: number;
    change?: {
        dir: 'up' | 'down' | 'flat' | 'same';
        pct: number | string;
    };
}

export type PriceRangeKey = '7d' | '30d' | '3m' | '6m' | '1y' | 'all';

export interface PriceRangeOption {
    key: PriceRangeKey;
    label: string;
}

export const DEFAULT_PRICE_RANGE: PriceRangeKey = '30d';

export const PRICE_RANGES: readonly PriceRangeOption[] = [
    { key: '7d', label: '7 Days' },
    { key: '30d', label: '30 Days' },
    { key: '3m', label: '3 Months' },
    { key: '6m', label: '6 Months' },
    { key: '1y', label: '1 Year' },
    { key: 'all', label: 'All Time' },
] as const;

export const getPriceRangeLabel = (range: PriceRangeKey): string =>
    PRICE_RANGES.find((r) => r.key === range)?.label ?? range;

export interface PriceHistoryPoint {
    /** Epoch milliseconds (local noon for clean calendar dates) */
    timestamp: number;
    /** Price in BDT (৳) */
    price: number;
}

export interface PriceStats {
    current: number | null;
    highest: number | null;
    lowest: number | null;
    average: number | null;
}

/** Inclusive lower bound timestamp for a range (null = All Time). */
export const getRangeStartTime = (
    range: PriceRangeKey,
    now: Date = new Date()
): number | null => {
    const start = new Date(now.getTime());
    switch (range) {
        case '7d':
            start.setDate(start.getDate() - 7);
            return start.getTime();
        case '30d':
            start.setDate(start.getDate() - 30);
            return start.getTime();
        case '3m':
            start.setMonth(start.getMonth() - 3);
            return start.getTime();
        case '6m':
            start.setMonth(start.getMonth() - 6);
            return start.getTime();
        case '1y':
            start.setFullYear(start.getFullYear() - 1);
            return start.getTime();
        case 'all':
        default:
            return null;
    }
};

export const filterPointsByRange = (
    points: PriceHistoryPoint[],
    range: PriceRangeKey,
    now: Date = new Date()
): PriceHistoryPoint[] => {
    const start = getRangeStartTime(range, now);
    if (start === null) return points;
    return points.filter((p) => p.timestamp >= start);
};

export const computePriceStats = (points: PriceHistoryPoint[]): PriceStats => {
    if (points.length === 0) {
        return { current: null, highest: null, lowest: null, average: null };
    }
    const prices = points.map((p) => p.price);
    const sum = prices.reduce((acc, n) => acc + n, 0);
    return {
        current: prices[prices.length - 1],
        highest: Math.max(...prices),
        lowest: Math.min(...prices),
        average: Math.round((sum / prices.length) * 100) / 100,
    };
};

export const formatTaka = (value: number | null | undefined): string => {
    if (value === null || value === undefined || !Number.isFinite(value)) {
        return '—';
    }
    return `৳${value.toLocaleString('en-US', {
        minimumFractionDigits: 0,
        maximumFractionDigits: 2,
    })}`;
};
