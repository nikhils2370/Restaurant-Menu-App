import Link from 'next/link';

export default function Hero() {
    return (
        <section className="bg-stone-900 text-stone-100 py-16 md:py-24 border-b border-stone-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

                {/* Left Side: Text & Actions */}
                <div className="space-y-6 text-center md:text-left">
                    <span className="text-amber-500 font-semibold tracking-widest text-sm uppercase">
                        Welcome to Savor & Vine
                    </span>
                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold leading-tight">
                        Taste the Passion in Every Dish
                    </h1>
                    <p className="text-stone-400 text-base sm:text-lg max-w-lg mx-auto md:mx-0">
                        Experience world-class culinary art crafted with fresh organic ingredients, traditional recipes, and modern flair.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start pt-2">
                        <Link
                            href="#menu"
                            className="bg-amber-600 hover:bg-amber-500 text-stone-950 font-semibold px-8 py-3.5 rounded-full text-center transition shadow-lg shadow-amber-600/20"
                        >
                            Explore Menu
                        </Link>
                        <Link
                            href="/top-recipes"
                            className="border border-stone-700 hover:border-amber-500 text-stone-300 hover:text-amber-400 font-medium px-8 py-3.5 rounded-full text-center transition"
                        >
                            Chefs Recipes
                        </Link>
                    </div>
                </div>

                {/* Right Side: Image */}
                <div className="relative h-80 sm:h-96 md:h-[450px] w-full rounded-2xl overflow-hidden shadow-2xl border border-stone-800">
                    <img
                        src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=1000"
                        alt="Restaurant Dish"
                        fill
                        priority
                        className="object-cover hover:scale-105 transition duration-500"
                    />
                </div>

            </div>
        </section>
    );
}