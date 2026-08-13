'use client';

import { useEffect } from 'react';
import Link from 'next/link';

export default function Error({ error, reset }) {
    useEffect(() => {
        // Log error to an error reporting service if needed
        console.error('Application Error:', error);
    }, [error]);

    return (
        <div className="bg-stone-950 text-stone-100 min-h-[80vh] flex items-center justify-center px-4 py-12">
            <div className="max-w-md w-full text-center space-y-6 bg-stone-900 border border-stone-800 p-8 rounded-3xl shadow-2xl">
                <div className="w-16 h-16 bg-red-950/50 border border-red-800/50 text-red-400 rounded-full flex items-center justify-center mx-auto text-3xl">
                    ⚠️
                </div>

                <div className="space-y-2">
                    <h1 className="text-3xl font-serif font-bold text-amber-500">
                        Something Went Wrong
                    </h1>
                    <p className="text-stone-400 text-sm leading-relaxed">
                        We encountered an unexpected issue while preparing your page. Please try again or return to the menu.
                    </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                    <button
                        onClick={() => reset()}
                        className="flex-1 bg-amber-600 hover:bg-amber-500 text-stone-950 font-semibold py-2.5 px-4 rounded-xl transition text-sm shadow-lg shadow-amber-600/20"
                    >
                        Try Again
                    </button>

                    <Link
                        href="/"
                        className="flex-1 bg-stone-800 hover:bg-stone-700 text-stone-200 font-semibold py-2.5 px-4 rounded-xl transition text-sm text-center"
                    >
                        Go Home
                    </Link>
                </div>
            </div>
        </div>
    );
}