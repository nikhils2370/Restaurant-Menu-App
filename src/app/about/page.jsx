
import Link from 'next/link';

export default function AboutPage() {
    const values = [
        {
            icon: '🌿',
            title: 'Farm-to-Table Fresh',
            description: 'We source 100% organic, seasonal ingredients daily from local sustainable farms.'
        },
        {
            icon: '🍷',
            title: 'Artisanal Pairings',
            description: 'Curated international wine list paired meticulously with every seasonal dish.'
        },
        {
            icon: '👨‍🍳',
            title: 'Master Craftsmanship',
            description: 'Our dishes are crafted by award-winning chefs using traditional fire & stone techniques.'
        }
    ];

    return (
        <div className="bg-stone-950 text-stone-100 min-h-screen py-12 px-4 sm:px-6 lg:px-8 space-y-20">

            {/* 1. Hero Banner */}
            <section className="max-w-7xl mx-auto text-center space-y-4 pt-6">
                <span className="text-amber-500 font-semibold uppercase tracking-widest text-xs sm:text-sm">
                    Our Heritage & Passion
                </span>
                <h1 className="text-4xl sm:text-6xl font-serif font-bold text-stone-100">
                    Where Culinary Art Meets Hospitality
                </h1>
                <p className="text-stone-400 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
                    Founded in 2018, Savor & Vine was born out of a passion for authentic wood-fired cooking, handcrafted pastas, and unforgettable dining memories.
                </p>
            </section>

            {/* 2. Brand Story Section */}
            <section className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div className="relative h-80 sm:h-[450px] w-full rounded-2xl overflow-hidden border border-stone-800 shadow-2xl">
                    <img
                        src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=1000"
                        alt="Restaurant Interior"
                        fill
                        className="object-cover"
                    />
                </div>

                <div className="space-y-6">
                    <h2 className="text-3xl sm:text-4xl font-serif font-bold text-amber-500">
                        A Journey Through Flavor
                    </h2>
                    <p className="text-stone-300 leading-relaxed text-sm sm:text-base">
                        Nestled in the heart of the city, Savor & Vine offers an intimate atmosphere designed to elevate your dining experience. Every recipe is a tribute to time-honored culinary traditions combined with modern innovation.
                    </p>
                    <p className="text-stone-400 leading-relaxed text-sm sm:text-base">
                        From our hand-tossed artisanal doughs to our slow-simmered sauces, we believe that great food takes time, reverence, and the finest ingredients nature provides.
                    </p>

                    <div className="pt-2">
                        <Link
                            href="/menu"
                            className="inline-block bg-amber-600 hover:bg-amber-500 text-stone-950 font-semibold px-6 py-3 rounded-full transition shadow-lg shadow-amber-600/20 text-sm"
                        >
                            Explore Our Menu
                        </Link>
                    </div>
                </div>
            </section>

            {/* 3. Core Values Grid */}
            <section className="max-w-7xl mx-auto bg-stone-900/60 p-8 sm:p-12 rounded-3xl border border-stone-800">
                <div className="text-center mb-12 space-y-2">
                    <h2 className="text-3xl font-serif font-bold text-amber-500">What Drives Us</h2>
                    <p className="text-stone-400 text-sm">The pillars of our kitchen philosophy</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {values.map((v, i) => (
                        <div key={i} className="bg-stone-900 p-6 rounded-2xl border border-stone-800 space-y-3">
                            <span className="text-4xl">{v.icon}</span>
                            <h3 className="text-xl font-serif font-bold text-stone-100">{v.title}</h3>
                            <p className="text-stone-400 text-sm leading-relaxed">{v.description}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* 4. Chef Spotlight */}
            <section className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div className="space-y-6 order-2 lg:order-1">
                    <span className="text-amber-500 text-xs uppercase tracking-widest font-semibold">Meet the Visionary</span>
                    <h2 className="text-3xl sm:text-4xl font-serif font-bold text-stone-100">
                        Head Chef Marco Rossi
                    </h2>
                    <p className="text-stone-300 leading-relaxed text-sm sm:text-base">
                        With over 15 years of experience in Michelin-starred kitchens across Europe, Chef Marco brings an obsessive dedication to flavor harmony and seasonal gastronomy.
                    </p>
                    <blockquote className="border-l-2 border-amber-500 pl-4 italic text-stone-400 text-sm sm:text-base">
                        Cooking isnt just about feeding people; its about invoking emotions and creating moments that stay with you forever.
                    </blockquote>
                </div>

                <div className="relative h-80 sm:h-[400px] w-full rounded-2xl overflow-hidden border border-stone-800 shadow-2xl order-1 lg:order-2">
                    <img
                        src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&q=80&w=800"
                        alt="Chef Marco Rossi"
                        fill
                        className="object-cover"
                    />
                </div>
            </section>

        </div>
    );
}