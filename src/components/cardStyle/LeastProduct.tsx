
import Link from 'next/link';
import React from 'react';
import { productNameEn, unitEn } from '@/lib/format';

interface LeastProductType {
    image: React.ReactNode;
    slug: string;
    nameBn: string;
    unit: string;
    today: string | number;
    change: {
        dir: 'down' | 'up' | 'same';
        pct: string | number;
    };
}

interface LeastProductProps {
    leastProduct: LeastProductType;
}

const LeastProduct = ({ leastProduct }: LeastProductProps) => {
    const { image, slug, unit, today, change } = leastProduct;

    const changeColor =
        change.dir === 'up'
            ? 'text-red-500 dark:text-red-400'
            : change.dir === 'down'
              ? 'text-green-600 dark:text-dark-green-light'
              : 'text-gray-500 dark:text-dark-muted';

    const changeIcon =
        change.dir === 'up'
            ? '▲'
            : change.dir === 'down'
              ? '▼'
              : '—';

    return (
        <Link
            href={`/${slug}`}
            className="block rounded-2xl border border-gray-200 bg-white p-5 transition hover:shadow-md dark:border-dark-border dark:bg-dark-surface dark:hover:bg-dark-surface-2"
        >
            {/* Product information */}
            <div className="flex items-center gap-3">
                <div className="rounded-2xl bg-gray-100 p-3 dark:bg-dark-surface-2">
                    <span>{image}</span>
                </div>

                <div>
                    <h3 className="font-semibold text-base">
                        {productNameEn(leastProduct)}
                    </h3>

                    <p className="text-sm font-medium text-gray-600 dark:text-dark-muted">
                        Per {unitEn(unit)}
                    </p>
                </div>
            </div>

            {/* Today's price */}
            <p className="mt-3 font-medium">
                Today&apos;s Price
            </p>

            <div className="flex items-center justify-between gap-2">
                <p className="text-sm">
                    <span className="mr-2 text-2xl font-bold">
                        {today}
                    </span>
                    BDT
                </p>

                {/* Price change */}
                <span
                    className={`rounded-xl bg-gray-100 px-3 py-1 text-sm font-bold dark:bg-dark-surface-2 ${changeColor}`}
                >
                    {changeIcon} {change.pct}%
                </span>
            </div>
        </Link>
    );
};

export default LeastProduct;
