'use client';

import { useState, useEffect, useMemo } from 'react';
import { getAllRecipes } from '@/api/recipeApi';
import Link from 'next/link';

const mealTypes = ['All', 'Breakfast', 'Lunch', 'Dinner', 'Desserts', 'Drinks', 'Snack', 'Teatime'];
const tagList = ['All', 'Popular', 'Spicy', 'Vegetarian', 'Seafood', "Chef's Special"];

export default function MenuPage() {
    const [dishes, setDishes] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    const [selectedMeal, setSelectedMeal] = useState('All');
    const [selectedTag, setSelectedTag] = useState('All');
    const [searchQuery, setSearchQuery] = useState('');
    const [addedItems, setAddedItems] = useState({});

    // Fetch menu items from API
    useEffect(() => {
        const fetchMenuItems = async () => {
            try {
                setIsLoading(true);
                // Call API directly without reference to undefined response
                const data = await getAllRecipes();
                setDishes(Array.isArray(data) ? data : data?.recipes || []);
            } catch (err) {
                setError(err.message || 'Failed to fetch recipes');
            } finally {
                setIsLoading(false);
            }
        };

        fetchMenuItems();
    }, []);

    // Filter Logic handling both string and array API properties
    const filteredDishes = useMemo(() => {
        return dishes.filter((item) => {
            // Check mealType (handles single string or array from API)
            const matchesMeal =
                selectedMeal === 'All' ||
                (Array.isArray(item.mealType)
                    ? item.mealType.some((m) => m.toLowerCase() === selectedMeal.toLowerCase())
                    : (item.mealType || item.category || '').toLowerCase() === selectedMeal.toLowerCase());

            // Check tags (handles single string or array from API)
            const matchesTag =
                selectedTag === 'All' ||
                (Array.isArray(item.tags)
                    ? item.tags.some((t) => t.toLowerCase() === selectedTag.toLowerCase())
                    : (item.tag || '').toLowerCase() === selectedTag.toLowerCase());

            // Check Search Query against name/title and cuisine/description
            const title = item.name || item.title || '';
            const description = item.cuisine || item.description || '';
            const matchesSearch =
                title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                description.toLowerCase().includes(searchQuery.toLowerCase());

            return matchesMeal && matchesTag && matchesSearch;
        });
    }, [dishes, selectedMeal, selectedTag, searchQuery]);

    const handleAddToCart = (id) => {
        setAddedItems((prev) => ({ ...prev, [id]: true }));
        setTimeout(() => {
            setAddedItems((prev) => ({ ...prev, [id]: false }));
        }, 1500);
    };

    return (
        <div className="bg-stone-950 min-h-screen text-stone-100 py-10 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto space-y-8">

                {/* Header Section */}
                <div className="text-center space-y-3">
                    <h1 className="text-4xl sm:text-5xl font-serif font-bold text-amber-500">
                        Our Culinary Menu
                    </h1>
                    <p className="text-stone-400 text-sm sm:text-base max-w-xl mx-auto">
                        Discover exquisite dishes prepared fresh by our expert chefs.
                    </p>
                </div>

                {/* Top Meal Type Tabs */}
                <div className="flex items-center justify-start md:justify-center gap-2 overflow-x-auto pb-4 pt-2 border-b border-stone-800">
                    {mealTypes.map((type) => (
                        <button
                            key={type}
                            onClick={() => setSelectedMeal(type)}
                            className={`px-5 py-2.5 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-300 ${
                                selectedMeal === type
                                    ? 'bg-amber-500 text-stone-950 font-semibold shadow-lg shadow-amber-500/20'
                                    : 'bg-stone-900 text-stone-300 hover:bg-stone-800 hover:text-amber-400 border border-stone-800'
                            }`}
                        >
                            {type}
                        </button>
                    ))}
                </div>

                {/* Search Bar */}
                <div className="max-w-md mx-auto">
                    <input
                        type="text"
                        placeholder="Search for a dish or cuisine..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl bg-stone-900 border border-stone-800 text-stone-100 placeholder-stone-500 focus:outline-none focus:border-amber-500 text-sm"
                    />
                </div>

                {/* Main Content */}
                <div className="pt-4">

                    
                    {/* Dishes Cards Grid / Status Handling */}
                    <main className="lg:col-span-3">
                        {isLoading ? (
                            <div className="text-center py-16 bg-stone-900/40 rounded-2xl border border-stone-800 space-y-3">
                                <span className="text-4xl animate-spin inline-block">⏳</span>
                                <h3 className="text-xl font-serif text-stone-300">Loading menu...</h3>
                            </div>
                        ) : error ? (
                            <div className="text-center py-16 bg-red-950/20 rounded-2xl border border-red-800/50 space-y-3">
                                <span className="text-4xl">⚠️</span>
                                <h3 className="text-xl font-serif text-red-400">Error loading menu</h3>
                                <p className="text-stone-400 text-sm">{error}</p>
                            </div>
                        ) : filteredDishes.length > 0 ? (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                                {filteredDishes.map((dish) => {
                                    // Fallback mapping for dynamic API values
                                    const title = dish.name || dish.title;
                                    const category = Array.isArray(dish.mealType) ? dish.mealType[0] : (dish.mealType || dish.category || 'General');
                                    const tag = Array.isArray(dish.tags) ? dish.tags[0] : (dish.tag || 'Popular');
                                    const rating = dish.rating ? `⭐ ${dish.rating}` : '⭐ 4.5';
                                    const reviews = dish.reviewCount ? `(${dish.reviewCount})` : '';

                                    return (
                                        
                                        <div
                                            key={dish.id}
                                            className="bg-stone-900 rounded-xl overflow-hidden border border-stone-800 hover:border-amber-500/50 transition duration-300 flex flex-col justify-between group shadow-lg"
                                        >
                                            <div>
                                                <Link href={`/menu/${dish.id}`}>

                                                <div className="relative h-48 w-full overflow-hidden">
                                                    <img
                                                        src={dish.image}
                                                        alt={title}
                                                        className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                                                    />
                                                    <div className="absolute top-3 left-3 flex gap-2">
                                                        <span className="bg-stone-950/80 backdrop-blur-md text-amber-400 text-xs px-2.5 py-1 rounded-full border border-stone-700">
                                                            {category}
                                                        </span>
                                                        <span className="bg-amber-500/90 text-stone-950 font-semibold text-xs px-2.5 py-1 rounded-full">
                                                            {tag}
                                                        </span>
                                                    </div>
                                                </div>

                                                <div className="p-5 space-y-3">
                                                    <div className="flex items-center gap-2 text-xs text-stone-400">
                                                        <span>{rating} {reviews}</span>
                                                        <span>•</span>
                                                        <span className="capitalize">{dish.cuisine || 'Chef Special'}</span>
                                                    </div>

                                                    <h3 className="text-lg font-serif font-bold text-stone-100 group-hover:text-amber-400 transition">
                                                        {title}
                                                    </h3>

                                                    <p className="text-stone-400 text-xs line-clamp-2 leading-relaxed">
                                                        {dish.instructions 
                                                            ? (Array.isArray(dish.instructions) ? dish.instructions.join(' ') : dish.instructions)
                                                            : dish.description || `A delicious ${dish.cuisine || ''} style preparation.`}
                                                    </p>
                                                    </div>
                                                    </Link>
                                            </div>

                                            <div className="p-5 pt-0 flex items-center justify-between gap-3">
                                                <span className="text-amber-500 font-bold text-lg">
                                                    {dish.price || '$14.99'}
                                                </span>

                                                <button
                                                    onClick={() => handleAddToCart(dish.id)}
                                                    disabled={addedItems[dish.id]}
                                                    className={`text-xs font-semibold px-4 py-2.5 rounded-lg transition-all duration-300 flex items-center gap-1.5 ${
                                                        addedItems[dish.id]
                                                            ? 'bg-emerald-600 text-white'
                                                            : 'bg-amber-600 hover:bg-amber-500 text-stone-950 shadow-md shadow-amber-600/20'
                                                    }`}
                                                >
                                                    {addedItems[dish.id] ? (
                                                        <><span>✓</span> Added</>
                                                    ) : (
                                                        <><span>🛒</span> Add to Cart</>
                                                    )}
                                                </button>
                                            </div>
                                            </div>
                                            
                                    );
                                })}
                            </div>
                            
                        ) : (
                            <div className="text-center py-16 bg-stone-900/40 rounded-2xl border border-stone-800 space-y-3">
                                <span className="text-4xl">🍽️</span>
                                <h3 className="text-xl font-serif text-stone-300">No dishes found</h3>
                                <p className="text-stone-500 text-sm">
                                    Try clearing your tag or meal category filter.
                                </p>
                            </div>
                        )}
                    </main>

                </div>
            </div>
        </div>
    );
}