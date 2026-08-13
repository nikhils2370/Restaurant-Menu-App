import Link from 'next/link';

export default function NotFound() {
    return (
        <div className="bg-stone-950 text-stone-100 min-h-[80vh] flex items-center justify-center px-4 py-12">
            <div className="max-w-lg w-full text-center space-y-6 bg-stone-900 border border-stone-800 p-8 sm:p-10 rounded-3xl shadow-2xl">
                <span className="text-6xl sm:text-7xl">🍷</span>

                <div className="space-y-3">
                    <span className="text-amber-500 font-semibold text-sm tracking-widest uppercase font-mono">
                        Error 404
                    </span>
                    <h1 className="text-3xl sm:text-4xl font-serif font-bold text-stone-100">
                        Page Off The Menu
                    </h1>
                    <p className="text-stone-400 text-sm sm:text-base leading-relaxed">
                        The page you are looking for doesnt exist or has been moved to a new table.
                    </p>
                </div>

                <div className="pt-4 flex flex-col sm:flex-row gap-3 justify-center">
                    <Link
                        href="/"
                        className="bg-amber-600 hover:bg-amber-500 text-stone-950 font-semibold py-3 px-6 rounded-xl transition text-sm shadow-lg shadow-amber-600/20"
                    >
                        Back to Homepage
                    </Link>

                    <Link
                        href="/contact"
                        className="bg-stone-800 hover:bg-stone-700 text-stone-200 font-semibold py-3 px-6 rounded-xl transition text-sm"
                    >
                        Contact Support
                    </Link>
                </div>
            </div>
        </div>
    );
}