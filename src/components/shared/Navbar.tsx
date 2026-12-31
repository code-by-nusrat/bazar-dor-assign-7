
"use client";

import Image from "next/image";
import Link from "next/link";
import { useTheme } from "next-themes";
import { Moon, Sun, Home, LayoutGrid, TrendingUp } from "lucide-react";
import logo from "@/assets/logo-icon.png";
import UserInfoPage from "../userInfo/page";

const Navbar = () => {
  const { theme, setTheme } = useTheme();

  const navLinks = [
    { name: "Home", href: "/", icon: Home },
    { name: "About Us", href: "/about", icon: LayoutGrid },
    { name: "Price History", href: "/price-history", icon: TrendingUp },
  ];

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-4 sm:mt-5">
      <div className="flex items-center justify-between gap-4">

        <Link href="/" className="flex items-center gap-2 shrink-0">
          <Image
            className="bg-[#05893E] p-2 rounded-xl"
            src={logo}
            width={40}
            height={40}
            alt="logo"
          />

          <div className="hidden lg:block">
            <h2 className="font-bold text-lg dark:text-dark-text">
              BazarDor
            </h2>
          </div>
        </Link>

        <nav className="flex items-center gap-1 sm:gap-3">
          {navLinks.map(({ name, href, icon: Icon }) => (
            <Link
              key={name}
              href={href}
              className="flex items-center gap-1 sm:gap-2 px-2 sm:px-3 py-2 rounded-lg text-xs sm:text-sm font-medium text-gray-600 dark:text-dark-muted hover:text-[#05893E] hover:bg-green-50 dark:hover:bg-dark-surface-2 transition-all whitespace-nowrap"
            >
              <Icon size={17} />
              {name}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() =>
              setTheme(theme === "dark" ? "light" : "dark")
            }
            aria-label="Toggle dark mode"
            className="p-2 rounded-full border border-gray-300 dark:border-dark-border dark:text-dark-text hover:bg-gray-100 dark:hover:bg-dark-surface-2 transition-colors"
          >
            {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          <UserInfoPage />
        </div>
      </div>
    </div>
  );
};

export default Navbar;
