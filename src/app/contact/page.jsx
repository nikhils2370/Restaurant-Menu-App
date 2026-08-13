'use client';

import { useState } from 'react';

export default function ContactPage() {
    const [submitted, setSubmitted] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        subject: 'General Inquiry',
        message: ''
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
        setTimeout(() => {
            setSubmitted(false);
            setFormData({ name: '', email: '', phone: '', subject: 'General Inquiry', message: '' });
        }, 3000);
    };

    return (
        <div className="bg-stone-950 text-stone-100 min-h-screen py-12 px-4 sm:px-6 lg:px-8 space-y-16">

            {/* Page Header */}
            <div className="max-w-7xl mx-auto text-center space-y-3 pt-4">
                <h1 className="text-4xl sm:text-5xl font-serif font-bold text-amber-500">
                    Get in Touch
                </h1>
                <p className="text-stone-400 text-sm sm:text-base max-w-lg mx-auto">
                    Have a question, feedback, or private dining request? We’d love to hear from you.
                </p>
            </div>

            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">

                {/* Left Side: Contact Info & Opening Hours */}
                <div className="space-y-8">

                    <div className="bg-stone-900 p-6 sm:p-8 rounded-2xl border border-stone-800 space-y-6">
                        <h2 className="text-2xl font-serif font-bold text-amber-500 border-b border-stone-800 pb-3">
                            Contact Information
                        </h2>

                        <div className="space-y-4 text-sm text-stone-300">
                            <div className="flex items-start gap-4">
                                <span className="text-2xl">📍</span>
                                <div>
                                    <h4 className="font-semibold text-stone-100">Address</h4>
                                    <p className="text-stone-400">123 Culinary Boulevard, Suite 10, New York, NY 10001</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <span className="text-2xl">📞</span>
                                <div>
                                    <h4 className="font-semibold text-stone-100">Phone & Reservations</h4>
                                    <p className="text-stone-400">+1 (555) 234-5678</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <span className="text-2xl">✉️</span>
                                <div>
                                    <h4 className="font-semibold text-stone-100">Email</h4>
                                    <p className="text-stone-400">reservations@savorandvine.com</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Operating Hours */}
                    <div className="bg-stone-900 p-6 sm:p-8 rounded-2xl border border-stone-800 space-y-4">
                        <h2 className="text-2xl font-serif font-bold text-amber-500 border-b border-stone-800 pb-3">
                            Opening Hours
                        </h2>

                        <ul className="space-y-2 text-sm text-stone-300">
                            <li className="flex justify-between border-b border-stone-800/60 pb-2">
                                <span className="text-stone-400">Tuesday – Thursday</span>
                                <span className="font-medium text-stone-100">5:00 PM – 10:00 PM</span>
                            </li>
                            <li className="flex justify-between border-b border-stone-800/60 pb-2">
                                <span className="text-stone-400">Friday – Sunday</span>
                                <span className="font-medium text-stone-100">4:30 PM – 11:00 PM</span>
                            </li>
                            <li className="flex justify-between">
                                <span className="text-stone-400">Monday</span>
                                <span className="font-medium text-amber-500">Closed</span>
                            </li>
                        </ul>
                    </div>

                </div>

                {/* Right Side: Interactive Form */}
                <div className="bg-stone-900 p-6 sm:p-8 rounded-2xl border border-stone-800 h-fit space-y-6">
                    <h2 className="text-2xl font-serif font-bold text-amber-500 border-b border-stone-800 pb-3">
                        Send Us a Message
                    </h2>

                    {submitted ? (
                        <div className="bg-emerald-950/80 border border-emerald-700 text-emerald-200 p-6 rounded-xl text-center space-y-2">
                            <span className="text-3xl">🎉</span>
                            <h3 className="font-bold text-lg">Thank You!</h3>
                            <p className="text-sm text-emerald-300">Your message has been received. Our team will get back to you shortly.</p>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-4 text-sm">
                            <div>
                                <label className="block text-stone-300 mb-1 font-medium">Your Name *</label>
                                <input
                                    type="text"
                                    required
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    placeholder="John Doe"
                                    className="w-full px-4 py-2.5 rounded-xl bg-stone-950 border border-stone-800 text-stone-100 focus:outline-none focus:border-amber-500"
                                />
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-stone-300 mb-1 font-medium">Email *</label>
                                    <input
                                        type="email"
                                        required
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        placeholder="john@example.com"
                                        className="w-full px-4 py-2.5 rounded-xl bg-stone-950 border border-stone-800 text-stone-100 focus:outline-none focus:border-amber-500"
                                    />
                                </div>
                                <div>
                                    <label className="block text-stone-300 mb-1 font-medium">Phone</label>
                                    <input
                                        type="tel"
                                        value={formData.phone}
                                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                        placeholder="+1 (555) 000-0000"
                                        className="w-full px-4 py-2.5 rounded-xl bg-stone-950 border border-stone-800 text-stone-100 focus:outline-none focus:border-amber-500"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-stone-300 mb-1 font-medium">Subject</label>
                                <select
                                    value={formData.subject}
                                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                                    className="w-full px-4 py-2.5 rounded-xl bg-stone-950 border border-stone-800 text-stone-100 focus:outline-none focus:border-amber-500"
                                >
                                    <option>General Inquiry</option>
                                    <option>Table Reservation</option>
                                    <option>Private Event / Catering</option>
                                    <option>Feedback</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-stone-300 mb-1 font-medium">Message *</label>
                                <textarea
                                    rows={4}
                                    required
                                    value={formData.message}
                                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                    placeholder="How can we help you?"
                                    className="w-full px-4 py-2.5 rounded-xl bg-stone-950 border border-stone-800 text-stone-100 focus:outline-none focus:border-amber-500 resize-none"
                                />
                            </div>

                            <button
                                type="submit"
                                className="w-full bg-amber-600 hover:bg-amber-500 text-stone-950 font-semibold py-3 rounded-xl transition shadow-lg shadow-amber-600/20"
                            >
                                Send Message
                            </button>
                        </form>
                    )}
                </div>

            </div>

            {/* 3. Google Maps Integration */}
            <div className="max-w-7xl mx-auto space-y-4">
                <h2 className="text-2xl font-serif font-bold text-amber-500">Find Us on Map</h2>
                <div className="w-full h-96 rounded-2xl overflow-hidden border border-stone-800 shadow-2xl">
                    <iframe
                        title="Restaurant Location Map"
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.6175412850943!2d-73.98566442342375!3d40.74844097138836!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259a9b3117469%3A0xd134e199a405a163!2sEmpire%20State%20Building!5e0!3m2!1sen!2s!4v1710000000000!5m2!1sen!2s"
                        width="100%"
                        height="100%"
                        style={{ border: 0, filter: 'grayscale(0.8) contrast(1.2) opacity(0.9)' }}
                        allowFullScreen=""
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                    ></iframe>
                </div>
            </div>

        </div>
    );
}