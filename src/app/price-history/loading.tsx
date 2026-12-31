const PriceHistoryLoading = () => {
    return (
        <main className="min-h-screen bg-base-200 dark:bg-dark-bg dark:text-dark-text">
            <div className="mx-auto w-full max-w-7xl animate-pulse px-3 py-5 sm:px-5 sm:py-6 lg:px-8">
                <div className="mb-6 h-20 rounded-2xl bg-gray-200 dark:bg-dark-surface" />
                <div className="space-y-6">
                    <div className="h-48 rounded-2xl bg-gray-200 dark:bg-dark-surface" />
                    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                        {Array.from({ length: 4 }).map((_, i) => (
                            <div
                                key={i}
                                className="h-24 rounded-2xl bg-gray-200 dark:bg-dark-surface"
                            />
                        ))}
                    </div>
                    <div className="h-96 rounded-2xl bg-gray-200 dark:bg-dark-surface" />
                </div>
            </div>
        </main>
    );
};

export default PriceHistoryLoading;
