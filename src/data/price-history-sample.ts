// Realistic SAMPLE historical price data for the frontend-only Price History page.
//
// - Organized by product ID (the numeric/string `id` returned by /products).
// - Each product ID has its own deterministic profile (seed, volatility, trend,
//   seasonality, and number of days), so no two products share the same history.
// - Each series is anchored to the product's live current price (`product.today`)
//   so the latest point matches today's listed market price.
// - Product IDs intentionally omitted below (14, 18, 28, 33) have NO entry and
//   return an empty array so the UI renders a real empty state — never fake data.

import type { PriceHistoryPoint } from '@/lib/price-history';

interface SampleHistoryProfile {
    /** Seed for the deterministic PRNG */
    seed: number;
    /** Daily volatility factor (0.02 = ~2% daily fluctuation) */
    volatility: number;
    /** Approximate total drift over the generated window (e.g. 0.08 = +8%) */
    drift: number;
    /** Seasonal wave amplitude relative to price */
    seasonalAmplitude: number;
    /** Seasonal wave period in days */
    seasonalPeriodDays: number;
    /** Number of daily observations (most recent = current price) */
    days: number;
}

const SAMPLE_PROFILES_BY_PRODUCT_ID: Record<string, SampleHistoryProfile> = {
    // Rice (chal) — relatively stable, gentle long-term upward drift
    '1': { seed: 104729, volatility: 0.012, drift: 0.08, seasonalAmplitude: 0.03, seasonalPeriodDays: 210, days: 415 },
    '2': { seed: 224737, volatility: 0.01, drift: 0.05, seasonalAmplitude: 0.025, seasonalPeriodDays: 180, days: 410 },
    '3': { seed: 350377, volatility: 0.009, drift: 0.04, seasonalAmplitude: 0.02, seasonalPeriodDays: 200, days: 395 },
    '4': { seed: 471887, volatility: 0.014, drift: 0.06, seasonalAmplitude: 0.03, seasonalPeriodDays: 240, days: 405 },

    // Pulses (dal)
    '5': { seed: 590011, volatility: 0.022, drift: 0.09, seasonalAmplitude: 0.05, seasonalPeriodDays: 260, days: 420 },
    '6': { seed: 612419, volatility: 0.024, drift: -0.03, seasonalAmplitude: 0.06, seasonalPeriodDays: 190, days: 400 },
    '7': { seed: 738299, volatility: 0.019, drift: 0.04, seasonalAmplitude: 0.04, seasonalPeriodDays: 220, days: 390 },

    // Oil (tel) — includes a shorter tracked history on product 11
    '9': { seed: 862321, volatility: 0.013, drift: 0.03, seasonalAmplitude: 0.025, seasonalPeriodDays: 230, days: 405 },
    '10': { seed: 986879, volatility: 0.016, drift: -0.04, seasonalAmplitude: 0.03, seasonalPeriodDays: 175, days: 415 },
    '11': { seed: 1127299, volatility: 0.015, drift: 0.02, seasonalAmplitude: 0.02, seasonalPeriodDays: 120, days: 45 },

    // Vegetables (sobji) — volatile & strongly seasonal (onion/potato swings)
    '12': { seed: 1266781, volatility: 0.065, drift: 0.1, seasonalAmplitude: 0.24, seasonalPeriodDays: 165, days: 415 },
    '13': { seed: 1383121, volatility: 0.085, drift: 0.06, seasonalAmplitude: 0.3, seasonalPeriodDays: 210, days: 410 },
    '15': { seed: 1534507, volatility: 0.075, drift: -0.04, seasonalAmplitude: 0.22, seasonalPeriodDays: 150, days: 400 },
    '16': { seed: 1694321, volatility: 0.08, drift: 0.02, seasonalAmplitude: 0.2, seasonalPeriodDays: 180, days: 405 },

    // Fish (mach)
    '17': { seed: 1837127, volatility: 0.04, drift: 0.06, seasonalAmplitude: 0.12, seasonalPeriodDays: 240, days: 400 },
    '19': { seed: 1998599, volatility: 0.07, drift: 0.1, seasonalAmplitude: 0.26, seasonalPeriodDays: 365, days: 420 },
    '20': { seed: 2146907, volatility: 0.038, drift: 0.05, seasonalAmplitude: 0.1, seasonalPeriodDays: 230, days: 395 },
    '21': { seed: 2298277, volatility: 0.035, drift: 0.07, seasonalAmplitude: 0.09, seasonalPeriodDays: 210, days: 410 },

    // Meat (mangsho) — steady with small gradual increases (25 has short history)
    '22': { seed: 2446577, volatility: 0.014, drift: 0.06, seasonalAmplitude: 0.03, seasonalPeriodDays: 250, days: 415 },
    '23': { seed: 2596529, volatility: 0.016, drift: 0.09, seasonalAmplitude: 0.04, seasonalPeriodDays: 280, days: 405 },
    '24': { seed: 2747543, volatility: 0.018, drift: 0.07, seasonalAmplitude: 0.04, seasonalPeriodDays: 260, days: 400 },
    '25': { seed: 2900233, volatility: 0.02, drift: 0.03, seasonalAmplitude: 0.03, seasonalPeriodDays: 90, days: 14 },

    // Eggs & Dairy (dim-dui)
    '26': { seed: 3047453, volatility: 0.035, drift: 0.05, seasonalAmplitude: 0.11, seasonalPeriodDays: 200, days: 410 },
    '27': { seed: 3198101, volatility: 0.012, drift: 0.04, seasonalAmplitude: 0.03, seasonalPeriodDays: 260, days: 400 },
    '29': { seed: 3349267, volatility: 0.02, drift: 0.06, seasonalAmplitude: 0.04, seasonalPeriodDays: 220, days: 390 },

    // Spices (mosla) — ginger & garlic show strong spikes and corrections
    '30': { seed: 3501049, volatility: 0.085, drift: -0.12, seasonalAmplitude: 0.28, seasonalPeriodDays: 170, days: 415 },
    '31': { seed: 3651697, volatility: 0.1, drift: -0.08, seasonalAmplitude: 0.32, seasonalPeriodDays: 195, days: 410 },
    '32': { seed: 3803311, volatility: 0.03, drift: 0.04, seasonalAmplitude: 0.07, seasonalPeriodDays: 230, days: 395 },

    // Intentionally NOT included: 14 (Green Chili), 18 (Tilapia),
    // 28 (Yogurt), 33 (Coriander Powder) -> UI shows proper empty state.
};

/** Deterministic string -> 32-bit seed hash */
const hashSeed = (value: string): number => {
    let h = 2166136261;
    for (let i = 0; i < value.length; i++) {
        h ^= value.charCodeAt(i);
        h = Math.imul(h, 16777619);
    }
    return h >>> 0;
};

/** Fast deterministic PRNG (Mulberry32) */
const mulberry32 = (seed: number): (() => number) => {
    let a = seed >>> 0;
    return () => {
        a = (a + 0x6d2b79f5) >>> 0;
        let t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
};

const cache = new Map<string, PriceHistoryPoint[]>();

/**
 * Returns the sample historical series for a specific product ID.
 * Returns [] when this product has no sample history (never fabricates a fallback).
 */
export const getSamplePriceHistory = (
    productId: string | number,
    currentPrice: number
): PriceHistoryPoint[] => {
    const key = String(productId);
    const profile = SAMPLE_PROFILES_BY_PRODUCT_ID[key];
    if (!profile || !Number.isFinite(currentPrice) || currentPrice <= 0) {
        return [];
    }

    const cacheKey = `${key}:${currentPrice}`;
    const cached = cache.get(cacheKey);
    if (cached) return cached;

    const rng = mulberry32(profile.seed ^ hashSeed(key));
    const days = profile.days;

    // Simulate an index starting at 100, then scale so the last point equals currentPrice.
    const indexSeries: number[] = [100];
    let value = 100;
    for (let i = 1; i < days; i++) {
        const prevWave =
            Math.sin(((i - 1) / profile.seasonalPeriodDays) * Math.PI * 2) *
            profile.seasonalAmplitude;
        const wave =
            Math.sin((i / profile.seasonalPeriodDays) * Math.PI * 2) *
            profile.seasonalAmplitude;
        const seasonalStep = wave - prevWave;

        // Triangular noise (sum of two uniforms) resembles market micro-movements
        const noise = (rng() + rng() - 1) * profile.volatility;
        // Occasional supply/shock jump (roughly once every 3–4 weeks)
        const jump =
            rng() < 0.032 ? (rng() - 0.5) * profile.volatility * 4 : 0;
        const dailyDrift = profile.drift / days;

        value = Math.max(20, value * (1 + dailyDrift + seasonalStep * 0.55 + noise + jump));
        indexSeries.push(value);
    }

    const scale = currentPrice / indexSeries[indexSeries.length - 1];

    // Anchor timestamps to local noon of each calendar day (last point = now, never future)
    const now = new Date();
    const lastTime = new Date(now.getTime());
    lastTime.setHours(12, 0, 0, 0);
    const endMs = Math.min(now.getTime(), lastTime.getTime());

    const points: PriceHistoryPoint[] = indexSeries.map((idx, i) => {
        const daysAgo = days - 1 - i;
        const dayDate = new Date(endMs);
        dayDate.setHours(12, 0, 0, 0);
        dayDate.setDate(dayDate.getDate() - daysAgo);
        const timestamp = i === days - 1 ? endMs : dayDate.getTime();
        return {
            timestamp,
            price: Math.max(1, Math.round(idx * scale)),
        };
    });

    // Ensure the final point is the exact current price from the live API
    points[points.length - 1] = {
        timestamp: endMs,
        price: Math.round(currentPrice * 100) / 100,
    };

    cache.set(cacheKey, points);
    return points;
};
