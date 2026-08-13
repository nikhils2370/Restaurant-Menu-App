'use client';

import { useState, useEffect } from 'react';
import RecipeCard from '@/components/RecipeCard';
import RecipeSkeleton from '@/components/RecipeSkeleton';
import { getAllRecipes } from '@/api/recipeApi'; // Adjust path if needed

export default function RecipesPage() {
    const [recipes, setRecipes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        async function fetchTopRecipes() {
            try {
                setLoading(true);
                const data = await getAllRecipes();

                // 1. Rating >= 4.9 filter karein
                // 2. Highest rating ke according sort karein
                // 3. Top 4 items select karein
                const topRated = data.recipes
                    .filter((item) => item.rating >= 4.9)
                    .sort((a, b) => b.rating - a.rating)
                    .slice(0, 4);

                setRecipes(topRated);
            } catch (err) {
                console.error('Failed to load recipes:', err);
                setError('Failed to fetch recipes. Please try again later.');
            } finally {
                setLoading(false);
            }
        }

        fetchTopRecipes();
    }, []);

    return (
        <div className="bg-stone-950 min-h-screen text-stone-100 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto space-y-10">

                {/* Header */}
                <div className="text-center space-y-3">
                    <span className="text-amber-500 font-semibold text-xs sm:text-sm uppercase tracking-widest font-mono">
                        Top Rated Selection
                    </span>
                    <h1 className="text-3xl sm:text-5xl font-serif font-bold text-amber-500">
                        Our Highest Rated Recipes
                    </h1>
                    <p className="text-stone-400 max-w-xl mx-auto text-sm sm:text-base">
                        Discover our top 4 crowd favorites with a 4.9+ star rating, crafted to perfection.
                    </p>
                </div>

                {/* Error State */}
                {error && (
                    <div className="bg-red-950/40 border border-red-800 text-red-300 p-4 rounded-xl text-center max-w-md mx-auto text-sm">
                        {error}
                    </div>
                )}

                {/* Recipes Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {loading
                        ? Array.from({ length: 4 }).map((_, index) => (
                            <RecipeSkeleton key={index} />
                        ))
                        : recipes.map((recipe) => (
                            <RecipeCard key={recipe.id} recipe={recipe} />
                        ))}
                </div>

                {/* Empty State */}
                {!loading && !error && recipes.length === 0 && (
                    <div className="text-center text-stone-400 text-sm py-12">
                        No recipes found with 4.9+ rating at the moment.
                    </div>
                )}

            </div>
        </div>
    );
}