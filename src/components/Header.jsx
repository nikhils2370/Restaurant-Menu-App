'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Header() {
    const pathname = usePathname();
    const [isOpen, setIsOpen] = useState(false);

    const navLinks = [
        { name: 'Home', href: '/' },
        { name: 'Menu', href: '/menu' },
        { name: 'About Us', href: '/about' },
        { name: 'Specialties', href: '/specialties' },
        { name: 'Contact', href: '/contact' },
    ];

    return (
        <header className="sticky top-0 z-50 bg-stone-900/95 backdrop-blur-md border-b border-amber-900/20 text-stone-100 shadow-md">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">

                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2 text-2xl font-serif font-bold tracking-wider text-amber-500">
                        <span className="text-3xl">🍷</span> Savor & Vine
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
                        {navLinks.map((link) => {
                            const isActive = pathname === link.href;
                            return (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    className={`transition-all duration-200 px-3 py-2 rounded-xl font-medium ${isActive
                                            ? 'bg-amber-500 text-stone-950 font-semibold shadow-md shadow-amber-500/20'
                                            : 'text-stone-300 hover:text-amber-400 hover:bg-stone-800/50'
                                        }`}
                                >
                                    {link.name}
                                </Link>
                            );
                        })}
                    </nav>

                    {/* Desktop CTA Button */}
                    <div className="hidden md:flex items-center">
                        <Link
                            href="/cart"
                            className="bg-amber-600 hover:bg-amber-500 text-stone-950 font-semibold px-5 py-2.5 rounded-full transition duration-300 shadow-lg shadow-amber-600/20 flex items-center gap-2"
                        >
                            🛒 Cart
                        </Link>
                    </div>

                    {/* Mobile Menu Toggle Button */}
                    <div className="md:hidden flex items-center">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            type="button"
                            className="p-2 rounded-md text-stone-300 hover:text-amber-400 focus:outline-none"
                            aria-label="Toggle menu"
                        >
                            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                {isOpen ? (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                ) : (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                                )}
                            </svg>
                        </button>
                    </div>

                </div>
            </div>

            {/* Mobile Menu Dropdown */}
            {isOpen && (
                <div className="md:hidden bg-stone-900 border-b border-stone-800 px-4 pt-2 pb-6 space-y-2">
                    {navLinks.map((link) => {
                        const isActive = pathname === link.href;
                        return (
                            <Link
                                key={link.name}
                                href={link.href}
                                onClick={() => setIsOpen(false)}
                                className={`block px-3 py-2.5 rounded-md text-base font-medium transition-colors ${isActive
                                        ? 'bg-amber-500 text-stone-950 font-semibold'
                                        : 'text-stone-300 hover:text-amber-400 hover:bg-stone-800/50'
                                    }`}
                            >
                                {link.name}
                            </Link>
                        );
                    })}
                    <div className="pt-3 border-t border-stone-800">
                        <Link
                            href="/cart"
                            onClick={() => setIsOpen(false)}
                            className="block w-full text-center bg-amber-600 hover:bg-amber-500 text-stone-950 font-semibold py-3 rounded-md transition shadow-md"
                        >
                            🛒 View Cart
                        </Link>
                    </div>
                </div>
            )}
        </header>
    );
}