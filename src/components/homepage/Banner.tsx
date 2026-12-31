
import React from 'react';
import bannerPic from '@/assets/bazar-hero.png';
import Image from 'next/image';
import Link from 'next/link';

const Banner = () => {
    const date = new Date().toLocaleString('en-US', {
        dateStyle: 'full',
    });

    return (
        <div className="w-full">
            <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6 sm:mt-8 lg:mt-10 mb-6 sm:mb-8 lg:mb-10">
                <div className="hero bg-white rounded-xl sm:rounded-2xl dark:bg-dark-surface dark:ring-1 dark:ring-dark-border">
                    <div className="hero-content w-full flex-col lg:flex-row-reverse justify-between gap-6 lg:gap-10 p-5 sm:p-8 lg:p-10">

                        {/* Image */}
                        <div className="w-full lg:w-auto flex justify-center shrink-0">
                           <Image
    src={bannerPic}
    alt="Bazar market price banner"
    width={315}
    height={263}
    loading="eager"
    className="w-52 sm:w-64 lg:w-78.75 h-auto"
/>
                        </div>

                        {/* Content */}
                        <div className="w-full text-center lg:text-left">
                            <button className="px-3 py-2 text-xs sm:text-sm lg:text-base bg-green-200 text-[#05893E] font-semibold rounded-xl sm:rounded-2xl dark:bg-[#16A34A]/15 dark:text-dark-green-light">
                                {date}
                            </button>

                            <h1 className="mt-4 text-2xl sm:text-3xl lg:text-[2.4rem] leading-tight font-bold dark:text-dark-text">
                                Today&apos;s Market Prices at a Glance
                            </h1>

                            <p className="py-4 sm:py-5 lg:py-6 text-sm sm:text-base text-gray-600 dark:text-dark-muted font-medium leading-7">
                                Prices of rice, pulses, oil, vegetables, fish, meat, eggs, and spices —
                                market-wise details, averages, lows and highs, and
                                price changes all in one place.
                            </p>

                            <a href="#all-products"> <button className="btn bg-[#05893E] text-white border-none hover:bg-[#047a36]">
                                View All Products
                            </button>
                            </a>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
};

export default Banner;

