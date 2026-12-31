'use client';

import { useMemo } from 'react';
import {
    CartesianGrid,
    Line,
    LineChart,
    ReferenceLine,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
    type TooltipContentProps,
} from 'recharts';
import { useTheme } from 'next-themes';
import {
    formatTaka,
    getPriceRangeLabel,
    type PriceHistoryPoint,
    type PriceRangeKey,
} from '@/lib/price-history';

interface PriceHistoryChartProps {
    points: PriceHistoryPoint[];
    average: number | null;
    productName: string;
    unit: string;
    range: PriceRangeKey;
}

const DAY_TICK_FORMATTER = new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'short',
});

const SHORT_MONTH_FORMATTER = new Intl.DateTimeFormat('en-GB', {
    month: 'short',
});

const TOOLTIP_DATE_FORMATTER = new Intl.DateTimeFormat('en-GB', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
});

interface ChartTooltipProps extends TooltipContentProps {
    unit: string;
    isDark: boolean;
}

const ChartTooltip = ({
    active,
    payload,
    unit,
    isDark,
}: ChartTooltipProps) => {
    if (!active || !payload || payload.length === 0) return null;

    const point = payload[0]?.payload as PriceHistoryPoint | undefined;
    if (!point || typeof point.timestamp !== 'number') return null;

    return (
        <div
            className="rounded-xl border px-3.5 py-2.5 shadow-lg"
            style={{
                backgroundColor: isDark ? '#162B40' : '#ffffff',
                borderColor: isDark ? '#263B50' : '#e5e7eb',
                color: isDark ? '#F8FAFC' : '#111827',
            }}
        >
            <p
                className="text-xs"
                style={{ color: isDark ? '#B8C7D9' : '#4b5563' }}
            >
                {TOOLTIP_DATE_FORMATTER.format(new Date(point.timestamp))}
            </p>
            <p
                className="mt-1 text-base font-bold"
                style={{ color: isDark ? '#4ADE80' : '#05893E' }}
            >
                {formatTaka(point.price)}
                <span
                    className="ml-1 text-xs font-normal"
                    style={{ color: isDark ? '#B8C7D9' : '#4b5563' }}
                >
                    / {unit}
                </span>
            </p>
        </div>
    );
};

const PriceHistoryChart = ({
    points,
    average,
    productName,
    unit,
    range,
}: PriceHistoryChartProps) => {
    const { resolvedTheme } = useTheme();
    const isDark = resolvedTheme === 'dark';

    const lineColor = isDark ? '#4ADE80' : '#05893E';
    const gridColor = isDark ? '#263B50' : '#E5E7EB';
    const tickColor = isDark ? '#B8C7D9' : '#4B5563';
    const avgColor = isDark ? '#FBBF24' : '#B45309';

    const xDomain: [number, number] = useMemo(() => {
        if (points.length === 0) return [0, 1];
        const times = points.map((p) => p.timestamp);
        const min = Math.min(...times);
        const max = Math.max(...times);
        if (min === max) {
            return [min - 3 * 60 * 60 * 1000, max + 3 * 60 * 60 * 1000];
        }
        // Small right/left margin so edge dots aren't clipped against the axis
        const pad = Math.max((max - min) * 0.015, 3600 * 1000);
        return [min - pad, max + pad];
    }, [points]);

    const yDomain: [number, number] = useMemo(() => {
        if (points.length === 0) return [0, 10];
        const values = points.map((p) => p.price);
        if (average !== null) values.push(average);
        const min = Math.min(...values);
        const max = Math.max(...values);
        const span = max - min;
        const pad = span > 0 ? span * 0.15 : Math.max(min * 0.03, 1);
        const lower = Math.max(0, Math.floor((min - pad) * 10) / 10);
        const upper = Math.ceil((max + pad) * 10) / 10;
        return [lower, upper > lower ? upper : lower + 1];
    }, [points, average]);

    const formatXTick = (timestamp: number) => {
        const date = new Date(timestamp);
        if (
            range === '3m' ||
            range === '6m' ||
            range === '1y' ||
            range === 'all'
        ) {
            return `${SHORT_MONTH_FORMATTER.format(date)} '${String(date.getFullYear()).slice(-2)}`;
        }
        return DAY_TICK_FORMATTER.format(date);
    };

    return (
        <div
            className="h-72 w-full sm:h-80 lg:h-96"
            role="img"
            aria-label={`Price history line chart for ${productName} over ${getPriceRangeLabel(range)}`}
        >
            <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                <LineChart
                    data={points}
                    margin={{ top: 14, right: 20, left: 4, bottom: 8 }}
                >
                    <CartesianGrid
                        strokeDasharray="3 3"
                        stroke={gridColor}
                        vertical={false}
                    />
                    <XAxis
                        dataKey="timestamp"
                        type="number"
                        scale="time"
                        domain={xDomain}
                        tickFormatter={formatXTick}
                        tick={{ fill: tickColor, fontSize: 12 }}
                        tickLine={false}
                        axisLine={{ stroke: gridColor }}
                        minTickGap={32}
                    />
                    <YAxis
                        type="number"
                        domain={yDomain}
                        tickFormatter={(value: number) =>
                            `৳${Number(value.toFixed(1)).toLocaleString('en-US')}`
                        }
                        tick={{ fill: tickColor, fontSize: 12 }}
                        tickLine={false}
                        axisLine={false}
                        width={68}
                        tickCount={6}
                    />
                    <Tooltip
                        isAnimationActive={false}
                        content={(props) => (
                            <ChartTooltip
                                {...props}
                                unit={unit}
                                isDark={isDark}
                            />
                        )}
                        cursor={{
                            stroke: tickColor,
                            strokeDasharray: '4 4',
                            strokeOpacity: 0.5,
                        }}
                    />
                    {average !== null && points.length > 1 && (
                        <ReferenceLine
                            y={average}
                            stroke={avgColor}
                            strokeDasharray="5 5"
                            strokeWidth={1.5}
                            label={{
                                value: `Avg ${formatTaka(average)}`,
                                position: 'insideTopRight',
                                fill: avgColor,
                                fontSize: 11,
                            }}
                        />
                    )}
                    <Line
                        type="monotone"
                        dataKey="price"
                        name="Price (৳)"
                        stroke={lineColor}
                        strokeWidth={2.5}
                        dot={{
                            r: points.length > 90 ? 0 : 3,
                            fill: lineColor,
                            strokeWidth: 0,
                        }}
                        activeDot={{
                            r: 6,
                            fill: lineColor,
                            stroke: isDark ? '#102235' : '#ffffff',
                            strokeWidth: 2,
                        }}
                        isAnimationActive={false}
                    />
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
};

export default PriceHistoryChart;
