

const Footer = () => {
    return (
        <footer className="w-full bg-white dark:bg-dark-bg dark:shadow-[0_-1px_0_0_#263B50]">
            <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-6 font-medium">
                <div className="flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-6 text-center sm:text-left">
                    <p className="text-sm sm:text-base text-gray-700 dark:text-dark-muted">
                        BazarDor — Essential prices at a glance.
                    </p>

                    <p className="text-xs sm:text-sm text-gray-700 dark:text-dark-muted">
                        All prices are approximate and subject to market conditions.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
