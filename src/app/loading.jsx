export default function Loading() {
    return (
        <div className="bg-stone-950 text-stone-100 min-h-[80vh] flex flex-col items-center justify-center px-4">
            <div className="relative flex items-center justify-center">
                {/* Animated outer ring */}
                <div className="w-16 h-16 border-4 border-stone-800 border-t-amber-500 rounded-full animate-spin"></div>

                {/* Center icon */}
                <span className="absolute text-xl">🍽️</span>
            </div>

            <p className="mt-6 text-stone-400 text-sm tracking-widest font-mono uppercase animate-pulse">
                Preparing your experience...
            </p>
        </div>
    );
}