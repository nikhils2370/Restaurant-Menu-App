export default function RecipeSkeleton() {
    return (
        <div className="bg-stone-900 rounded-xl overflow-hidden border border-stone-800 animate-pulse">
            {/* Image Skeleton */}
            <div className="w-full h-48 bg-stone-800"></div>

            {/* Content Skeleton */}
            <div className="p-5 space-y-4">
                <div className="h-4 bg-stone-800 rounded w-1/3"></div>
                <div className="h-6 bg-stone-800 rounded w-3/4"></div>
                <div className="space-y-2">
                    <div className="h-3 bg-stone-800 rounded w-full"></div>
                    <div className="h-3 bg-stone-800 rounded w-5/6"></div>
                </div>
                <div className="pt-2 flex justify-between items-center">
                    <div className="h-4 bg-stone-800 rounded w-1/4"></div>
                    <div className="h-8 bg-stone-800 rounded-lg w-24"></div>
                </div>
            </div>
        </div>
    );
}