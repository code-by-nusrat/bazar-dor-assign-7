'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface NavLinkProps {
    slug: string;
    icon: string;
    name: string;
}

const NavLink = ({ slug, icon, name }: NavLinkProps) => {
    const pathname = usePathname();
    const active = pathname === `/category/${slug}`;

    return (
        <Link
            href={`/category/${slug}`}
            aria-current={active ? 'page' : undefined}
            className={`flex items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-1.5 text-sm transition-colors sm:text-base ${
                active
                    ? 'bg-green-700 font-medium text-white shadow-sm'
                    : 'text-gray-700 hover:bg-gray-100 dark:text-dark-muted dark:hover:bg-dark-surface-2 dark:hover:text-dark-text'
            }`}
        >
            <span>{icon}</span>
            <span>{name}</span>
        </Link>
    );
};

export default NavLink;