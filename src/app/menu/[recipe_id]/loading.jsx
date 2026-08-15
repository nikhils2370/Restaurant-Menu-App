export default function Loading() {
    return (
        <div className="min-h-screen bg-stone-950 text-stone-100 py-10 px-4 sm:px-6 lg:px-8 animate-pulse">
            <div className="max-w-5xl mx-auto space-y-10">

                {/* Back Button Skeleton */}
                <div className="h-4 w-28 bg-stone-800 rounded-md" />

                {/* Main Hero Header Skeleton */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">

                    {/* Image Placeholder */}
                    <div className="relative aspect-video lg:aspect-square w-full rounded-3xl bg-stone-900 border border-stone-800" />

                    {/* Details Column Placeholder */}
                    <div className="space-y-6">
                        <div className="space-y-3">
                            {/* Cuisine & Rating Subtitle */}
                            <div className="flex items-center gap-3">
                                <div className="h-4 w-24 bg-stone-800 rounded-md" />
                                <div className="h-4 w-32 bg-stone-800 rounded-md" />
                            </div>

                            {/* Title Skeleton */}
                            <div className="h-10 w-3/4 bg-stone-800 rounded-xl" />
                        </div>

                        {/* Quick Stats Grid Skeleton */}
                        <div className="grid grid-cols-3 gap-4 border-y border-stone-800 py-4">
                            {[...Array(6)].map((_, i) => (
                                <div key={i} className="space-y-2">
                                    <div className="h-3 w-16 bg-stone-800/60 rounded-md" />
                                    <div className="h-6 w-20 bg-stone-800 rounded-md" />
                                </div>
                            ))}
                        </div>

                        {/* Tag Chips Skeleton */}
                        <div className="flex flex-wrap gap-2 pt-2">
                            {[...Array(3)].map((_, i) => (
                                <div key={i} className="h-7 w-20 bg-stone-900 border border-stone-800 rounded-xl" />
                            ))}
                        </div>
                    </div>
                </div>

                {/* Ingredients & Instructions Section Skeleton */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-6 border-t border-stone-800">

                    {/* Ingredients Column */}
                    <div className="md:col-span-1 bg-stone-900/60 p-6 rounded-2xl border border-stone-800 space-y-4 h-fit">
                        <div className="h-6 w-32 bg-stone-800 rounded-md border-b border-stone-800 pb-3" />
                        <div className="space-y-3">
                            {[...Array(6)].map((_, i) => (
                                <div key={i} className="flex items-center gap-3">
                                    <div className="h-3 w-3 bg-amber-500/40 rounded-full" />
                                    <div className="h-4 w-full bg-stone-800/80 rounded-md" />
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Instructions Column */}
                    <div className="md:col-span-2 space-y-6">
                        <div className="h-7 w-48 bg-stone-800 rounded-md border-b border-stone-800 pb-3" />
                        <div className="space-y-6">
                            {[...Array(4)].map((_, i) => (
                                <div key={i} className="flex gap-4">
                                    <div className="w-8 h-8 rounded-full bg-stone-800 flex-shrink-0" />
                                    <div className="space-y-2 w-full pt-1">
                                        <div className="h-4 w-full bg-stone-800/90 rounded-md" />
                                        <div className="h-4 w-4/5 bg-stone-800/60 rounded-md" />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}