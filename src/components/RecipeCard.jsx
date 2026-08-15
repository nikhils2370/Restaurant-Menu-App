'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function RecipeCard({ recipe, onAddToCart }) {
    const [isAdded, setIsAdded] = useState(false);

    const handleAddToCart = () => {
        setIsAdded(true);

        // Call external cart handler if provided
        if (onAddToCart) {
            onAddToCart(recipe);
        }

        // Reset button feedback after 1.5 seconds
        setTimeout(() => {
            setIsAdded(false);
        }, 1500);
    };

    return (
        <Link href={`/menu/${recipe.id}`}>
            <div className="bg-stone-900 rounded-xl overflow-hidden border border-stone-800 hover:border-amber-500/50 transition duration-300 flex flex-col justify-between group shadow-lg">
                <div>
                    {/* Recipe Image */}
                    <div className="relative h-48 w-full overflow-hidden">
                        {/* Using Next.js Image component for optimization */}
                        <img
                            src={recipe.image}
                            alt={recipe.title}
                            fill
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                            className="object-cover group-hover:scale-105 transition duration-500"
                        />
                        <span className="absolute top-3 left-3 bg-stone-950/80 backdrop-blur-md text-amber-400 text-xs px-3 py-1 rounded-full border border-stone-700">
                            {recipe.mealType}
                        </span>
                    </div>

                    {/* Recipe Info */}
                    <div className="p-5 space-y-3">
                        <div className="flex items-center gap-2 text-xs text-stone-400">
                            <span>⏱️ {recipe.prepTimeMinutes}</span>
                            <span>•</span>
                            <span>🔥 {recipe.mealType}</span>
                        </div>

                        <h3 className="text-xl font-serif font-bold text-stone-100 group-hover:text-amber-400 transition">
                            {recipe.name}
                        </h3>
                    </div>
                </div>

                {/* Action Footer */}
                <div className="p-5 pt-0 flex items-center justify-between gap-3">
                    <span className="text-amber-500 font-bold text-lg">$999</span>

                    {/* Add to Cart Button */}
                    <button
                        onClick={handleAddToCart}
                        disabled={isAdded}
                        className={`flex items-center gap-2 text-sm font-semibold px-4 py-2.5 rounded-lg transition-all duration-300 active:scale-95 ${isAdded
                            ? 'bg-emerald-600 text-white'
                            : 'bg-amber-600 hover:bg-amber-500 text-stone-950 shadow-md shadow-amber-600/20'
                            }`}
                    >
                        {isAdded ? (
                            <>
                                <span>✓</span> Added!
                            </>
                        ) : (
                            <>
                                Cart
                            </>
                        )}
                    </button>
                </div>
            </div>
        </Link>

    );
}