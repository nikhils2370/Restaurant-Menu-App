import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { getRecipeById } from '@/api/recipeApi';

export default async function RecipeOverviewPage({ params }) {
    const resolvedParams = await params;
    const recipeId = resolvedParams.recipe_id || resolvedParams.id;

    // Fetch dynamic recipe data or fallback to provided object structure
    let recipe;
    try {
        recipe = await getRecipeById(recipeId);
    } catch (err) {
        console.error('Error fetching recipe:', err);
    }

    // Safety fallback layout check
    if (!recipe) {
        return (
            <div className="min-h-screen bg-stone-950 text-stone-100 flex items-center justify-center">
                <p className="text-stone-400">Recipe details unavailable.</p>
            </div>
        );
    }

    const {
        name,
        ingredients = [],
        instructions = [],
        prepTimeMinutes,
        cookTimeMinutes,
        servings,
        difficulty,
        cuisine,
        caloriesPerServing,
        tags = [],
        image,
        rating,
        reviewCount,
        mealType = []
    } = recipe;

    const totalTime = (prepTimeMinutes || 0) + (cookTimeMinutes || 0);

    return (
        <div className="min-h-screen bg-stone-950 text-stone-100 py-10 px-4 sm:px-6 lg:px-8">
            <div className="max-w-5xl mx-auto space-y-10">

                {/* Navigation / Back Button */}
                <div>
                    <Link
                        href="/menu"
                        className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-500 hover:text-amber-400 transition-colors"
                    >
                        ← Back to Menu
                    </Link>
                </div>

                {/* Main Hero Header */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                    <div className="relative aspect-video lg:aspect-square w-full rounded-3xl overflow-hidden border border-stone-800 shadow-2xl">
                        <img
                            src={image}
                            alt={name}
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                            {mealType.map((type) => (
                                <span
                                    key={type}
                                    className="bg-stone-950/80 backdrop-blur-md text-amber-400 text-xs font-semibold px-3 py-1 rounded-full border border-stone-700"
                                >
                                    {type}
                                </span>
                            ))}
                        </div>
                    </div>

                    <div className="space-y-6">
                        <div className="space-y-3">
                            <div className="flex items-center gap-3 text-sm text-stone-400">
                                <span className="text-amber-500 font-semibold">{cuisine} Cuisine</span>
                                <span>•</span>
                                <span className="flex items-center gap-1 text-amber-400 font-bold">
                                    ⭐ {rating} <span className="text-stone-500 font-normal">({reviewCount} reviews)</span>
                                </span>
                            </div>

                            <h1 className="text-3xl sm:text-4xl font-serif font-bold text-stone-50 leading-tight">
                                {name}
                            </h1>
                        </div>

                        {/* Quick Stats Grid */}
                        <div className="grid grid-cols-3 gap-4 pt-2 border-y border-stone-800 py-4">
                            <div>
                                <p className="text-xs text-stone-500 uppercase tracking-wider">Prep Time</p>
                                <p className="text-lg font-semibold text-stone-200">{prepTimeMinutes} mins</p>
                            </div>
                            <div>
                                <p className="text-xs text-stone-500 uppercase tracking-wider">Cook Time</p>
                                <p className="text-lg font-semibold text-stone-200">{cookTimeMinutes} mins</p>
                            </div>
                            <div>
                                <p className="text-xs text-stone-500 uppercase tracking-wider">Total Time</p>
                                <p className="text-lg font-semibold text-amber-500">{totalTime} mins</p>
                            </div>
                            <div>
                                <p className="text-xs text-stone-500 uppercase tracking-wider">Servings</p>
                                <p className="text-lg font-semibold text-stone-200">{servings} People</p>
                            </div>
                            <div>
                                <p className="text-xs text-stone-500 uppercase tracking-wider">Difficulty</p>
                                <p className="text-lg font-semibold text-stone-200">{difficulty}</p>
                            </div>
                            <div>
                                <p className="text-xs text-stone-500 uppercase tracking-wider">Calories</p>
                                <p className="text-lg font-semibold text-stone-200">{caloriesPerServing} kcal</p>
                            </div>
                        </div>

                        {/* Tag Chips */}
                        <div className="flex flex-wrap gap-2 pt-2">
                            {tags.map((tag) => (
                                <span
                                    key={tag}
                                    className="bg-stone-900 border border-stone-800 text-stone-400 text-xs px-3 py-1.5 rounded-xl"
                                >
                                    #{tag}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Recipe Details: Ingredients & Instructions */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-6 border-t border-stone-800">

                    {/* Ingredients Column */}
                    <aside className="md:col-span-1 bg-stone-900/60 p-6 rounded-2xl border border-stone-800 h-fit space-y-4">
                        <h2 className="text-xl font-serif font-bold text-amber-500 border-b border-stone-800 pb-3">
                            Ingredients
                        </h2>
                        <ul className="space-y-3">
                            {ingredients.map((item, index) => (
                                <li key={index} className="flex items-start gap-3 text-sm text-stone-300">
                                    <span className="text-amber-500 font-bold mt-0.5">•</span>
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </aside>

                    {/* Step-by-Step Instructions Column */}
                    <main className="md:col-span-2 space-y-6">
                        <h2 className="text-2xl font-serif font-bold text-stone-50 border-b border-stone-800 pb-3">
                            Preparation Steps
                        </h2>
                        <ol className="space-y-6">
                            {instructions.map((step, index) => (
                                <li key={index} className="flex gap-4">
                                    <span className="flex-shrink-0 w-8 h-8 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 flex items-center justify-center text-sm font-bold">
                                        {index + 1}
                                    </span>
                                    <p className="text-stone-300 text-sm sm:text-base leading-relaxed pt-1">
                                        {step}
                                    </p>
                                </li>
                            ))}
                        </ol>
                    </main>

                </div>
            </div>
        </div>
    );
}