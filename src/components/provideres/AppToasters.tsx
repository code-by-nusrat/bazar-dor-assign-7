'use client';

import { useTheme } from 'next-themes';
import { ToastContainer } from 'react-toastify';
import { Toaster } from 'react-hot-toast';

const AppToasters = () => {
    const { resolvedTheme } = useTheme();
    const isDark = resolvedTheme === 'dark';

    return (
        <>
            <ToastContainer theme={isDark ? 'dark' : 'light'} />
            <Toaster
                position="top-center"
                toastOptions={
                    isDark
                        ? {
                              style: {
                                  background: '#102235',
                                  color: '#F8FAFC',
                                  border: '1px solid #263B50',
                              },
                          }
                        : undefined
                }
            />
        </>
    );
};

export default AppToasters;
