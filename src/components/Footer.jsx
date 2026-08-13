'use client';

import Link from 'next/link';

export default function Footer() {
    return (
        <footer className="bg-stone-950 text-stone-300 pt-16 pb-8 border-t border-stone-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

                {/* Brand & About */}
                <div className="space-y-4">
                    <Link href="/" className="flex items-center gap-2 text-2xl font-serif font-bold tracking-wider text-amber-500">
                        <span className="text-3xl">🍷</span> Savor & Vine
                    </Link>
                    <p className="text-stone-400 text-sm leading-relaxed">
                        Crafting memorable culinary experiences with locally sourced ingredients and exceptional pairings since 2018.
                    </p>
                    {/* Social Links */}
                    <div className="flex space-x-4 pt-2 text-stone-400">
                        <a href="#" className="hover:text-amber-400 transition" aria-label="Instagram">Instagram</a>
                        <a href="#" className="hover:text-amber-400 transition" aria-label="Facebook">Facebook</a>
                        <a href="#" className="hover:text-amber-400 transition" aria-label="TripAdvisor">TripAdvisor</a>
                    </div>
                </div>

                {/* Quick Links */}
                <div>
                    <h3 className="text-stone-100 font-serif text-lg font-semibold mb-4 border-b border-amber-600/30 pb-2 inline-block">
                        Explore
                    </h3>
                    <ul className="space-y-2 text-sm">
                        <li><Link href="#menu" className="hover:text-amber-400 transition">Our Menu</Link></li>
                        <li><Link href="#chef" className="hover:text-amber-400 transition"> Chefs Specials</Link></li>
                        <li><Link href="#events" className="hover:text-amber-400 transition">Private Dining & Events</Link></li>
                        <li><Link href="#gift-cards" className="hover:text-amber-400 transition">Gift Cards</Link></li>
                        <li><Link href="#careers" className="hover:text-amber-400 transition">Careers</Link></li>
                    </ul>
                </div>

                {/* Hours & Contact */}
                <div>
                    <h3 className="text-stone-100 font-serif text-lg font-semibold mb-4 border-b border-amber-600/30 pb-2 inline-block">
                        Hours & Location
                    </h3>
                    <div className="space-y-2 text-sm text-stone-400">
                        <p className="font-medium text-stone-200">123 Culinary Boulevard, Suite 10</p>
                        <p>New York, NY 10001</p>
                        <p className="pt-2"><strong className="text-stone-200">Tue – Thu:</strong> 5:00 PM – 10:00 PM</p>
                        <p><strong className="text-stone-200">Fri – Sun:</strong> 4:30 PM – 11:00 PM</p>
                        <p><strong className="text-stone-200">Mon:</strong> Closed</p>
                    </div>
                </div>

                {/* Newsletter Signup */}
                <div>
                    <h3 className="text-stone-100 font-serif text-lg font-semibold mb-4 border-b border-amber-600/30 pb-2 inline-block">
                        Stay Connected
                    </h3>
                    <p className="text-sm text-stone-400 mb-4">
                        Subscribe for seasonal menu updates and special event invitations.
                    </p>
                    <form onSubmit={(e) => e.preventDefault()} className="space-y-2">
                        <input
                            type="email"
                            placeholder="Enter your email"
                            className="w-full px-4 py-2.5 rounded-md bg-stone-900 border border-stone-800 text-stone-100 placeholder-stone-500 focus:outline-none focus:border-amber-500 text-sm"
                            required
                        />
                        <button
                            type="submit"
                            className="w-full bg-amber-600 hover:bg-amber-500 text-stone-950 font-medium py-2.5 rounded-md transition text-sm"
                        >
                            Join the Table
                        </button>
                    </form>
                </div>

            </div>

            {/* Copyright Bar */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-6 border-t border-stone-900 text-center text-xs text-stone-500 flex flex-col sm:flex-row justify-between items-center gap-4">
                <p>&copy; {new Date().getFullYear()} Savor & Vine Restaurant Group. All rights reserved.</p>
                <div className="flex gap-4">
                    <Link href="/privacy" className="hover:text-stone-400 transition">Privacy Policy</Link>
                    <Link href="/terms" className="hover:text-stone-400 transition">Terms of Service</Link>
                </div>
            </div>
        </footer>
    );
}