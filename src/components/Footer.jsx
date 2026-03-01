import { Link } from 'react-router-dom';
import { UtensilsCrossed, Instagram, Facebook, Twitter, Phone, MapPin, Clock } from 'lucide-react';
import restaurant from '../data/restaurant.json';

export default function Footer() {
    const year = new Date().getFullYear();

    return (
        <footer className="bg-brand-brown border-t border-brand-gold/20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
                    {/* Brand */}
                    <div>
                        <div className="flex items-center gap-2 mb-4">
                            <div className="w-9 h-9 bg-brand-red rounded-full flex items-center justify-center">
                                <UtensilsCrossed className="w-5 h-5 text-brand-cream" />
                            </div>
                            <span className="font-heading text-xl font-bold text-brand-cream">{restaurant.name}</span>
                        </div>
                        <p className="text-brand-cream/60 text-sm leading-relaxed mb-5">
                            {restaurant.description}
                        </p>
                        <div className="flex gap-3">
                            <a href={restaurant.social.instagram} target="_blank" rel="noreferrer"
                                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-red transition-colors group">
                                <Instagram className="w-4 h-4 text-brand-cream/70 group-hover:text-brand-cream" />
                            </a>
                            <a href={restaurant.social.facebook} target="_blank" rel="noreferrer"
                                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-red transition-colors group">
                                <Facebook className="w-4 h-4 text-brand-cream/70 group-hover:text-brand-cream" />
                            </a>
                            <a href={restaurant.social.twitter} target="_blank" rel="noreferrer"
                                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-red transition-colors group">
                                <Twitter className="w-4 h-4 text-brand-cream/70 group-hover:text-brand-cream" />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="font-heading text-brand-cream font-semibold text-lg mb-5">Quick Links</h3>
                        <ul className="space-y-3">
                            {[
                                { label: 'Home', to: '/' },
                                { label: 'Our Menu', to: '/menu' },
                                { label: 'Gallery', to: '/gallery' },
                                { label: 'Reserve a Table', to: '/reservation' },
                                { label: 'Contact Us', to: '/contact' },
                            ].map((link) => (
                                <li key={link.to}>
                                    <Link
                                        to={link.to}
                                        className="text-brand-cream/60 hover:text-brand-gold text-sm transition-colors flex items-center gap-2 group"
                                    >
                                        <span className="w-1 h-1 rounded-full bg-brand-red group-hover:bg-brand-gold transition-colors" />
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Opening Hours */}
                    <div>
                        <h3 className="font-heading text-brand-cream font-semibold text-lg mb-5">Opening Hours</h3>
                        <ul className="space-y-3">
                            <li className="flex items-start gap-3">
                                <Clock className="w-4 h-4 text-brand-gold mt-0.5 shrink-0" />
                                <div>
                                    <p className="text-brand-cream/80 text-sm">{restaurant.hours.weekdays}</p>
                                    <p className="text-brand-cream/80 text-sm">{restaurant.hours.weekends}</p>
                                </div>
                            </li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="font-heading text-brand-cream font-semibold text-lg mb-5">Contact</h3>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3">
                                <MapPin className="w-4 h-4 text-brand-gold mt-0.5 shrink-0" />
                                <span className="text-brand-cream/60 text-sm">{restaurant.address}</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone className="w-4 h-4 text-brand-gold shrink-0" />
                                <a href={`tel:${restaurant.phone}`} className="text-brand-cream/60 hover:text-brand-gold text-sm transition-colors">
                                    {restaurant.phone}
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            <div className="border-t border-brand-gold/10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-2">
                    <p className="text-brand-cream/40 text-xs">
                        © {year} {restaurant.name}. All rights reserved.
                    </p>
                    <p className="text-brand-cream/30 text-xs">
                        Crafted with passion in Lagos, Nigeria 🇳🇬
                    </p>
                </div>
            </div>
        </footer>
    );
}
