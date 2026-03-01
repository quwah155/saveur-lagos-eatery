import { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, UtensilsCrossed } from 'lucide-react';
import restaurant from '../data/restaurant.json';

const navLinks = [
    { label: 'Home', to: '/' },
    { label: 'Menu', to: '/menu' },
    { label: 'Gallery', to: '/gallery' },
    { label: 'Reservation', to: '/reservation' },
    { label: 'Contact', to: '/contact' },
];

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Prevent background scroll when mobile menu is open
    useEffect(() => {
        document.body.style.overflow = menuOpen ? 'hidden' : '';
        return () => { document.body.style.overflow = ''; };
    }, [menuOpen]);

    return (
        <>
            <header
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled
                        ? 'bg-brand-black/95 backdrop-blur-md shadow-lg shadow-black/30 py-3'
                        : 'bg-transparent py-5'
                    }`}
            >
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
                    {/* Logo */}
                    <Link
                        to="/"
                        className="flex items-center gap-2 group"
                        onClick={() => setMenuOpen(false)}
                    >
                        <div className="w-9 h-9 bg-brand-red rounded-full flex items-center justify-center group-hover:bg-brand-red-light transition-colors">
                            <UtensilsCrossed className="w-5 h-5 text-brand-cream" />
                        </div>
                        <span className="font-heading text-xl font-bold text-brand-cream tracking-wide">
                            {restaurant.name}
                        </span>
                    </Link>

                    {/* Desktop Nav */}
                    <nav className="hidden md:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <NavLink
                                key={link.to}
                                to={link.to}
                                end={link.to === '/'}
                                className={({ isActive }) =>
                                    `text-sm font-medium tracking-wider uppercase transition-colors duration-200 relative group ${isActive
                                        ? 'text-brand-gold'
                                        : 'text-brand-cream/80 hover:text-brand-cream'
                                    }`
                                }
                            >
                                {({ isActive }) => (
                                    <>
                                        {link.label}
                                        <span
                                            className={`absolute -bottom-1 left-0 h-px bg-brand-gold transition-all duration-300 ${isActive ? 'w-full' : 'w-0 group-hover:w-full'
                                                }`}
                                        />
                                    </>
                                )}
                            </NavLink>
                        ))}
                        <Link
                            to="/reservation"
                            className="ml-4 px-5 py-2 bg-brand-red text-brand-cream text-sm font-semibold rounded-full border border-brand-red hover:bg-brand-red-light transition-all duration-300 hover:shadow-lg hover:shadow-brand-red/30 tracking-wide"
                        >
                            Reserve a Table
                        </Link>
                    </nav>

                    {/* Mobile Hamburger */}
                    <button
                        onClick={() => setMenuOpen((o) => !o)}
                        className="md:hidden text-brand-cream p-2 rounded-lg hover:bg-white/10 transition-colors"
                        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                    >
                        {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>
            </header>

            {/* Mobile Drawer */}
            <AnimatePresence>
                {menuOpen && (
                    <>
                        <motion.div
                            key="backdrop"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden"
                            onClick={() => setMenuOpen(false)}
                        />
                        <motion.div
                            key="drawer"
                            initial={{ x: '100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '100%' }}
                            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
                            className="fixed top-0 right-0 h-full w-72 bg-brand-brown z-50 flex flex-col pt-20 pb-8 px-6 md:hidden"
                        >
                            <button
                                onClick={() => setMenuOpen(false)}
                                className="absolute top-5 right-5 text-brand-cream hover:text-brand-gold transition-colors"
                                aria-label="Close menu"
                            >
                                <X className="w-7 h-7" />
                            </button>

                            <div className="flex flex-col gap-1">
                                {navLinks.map((link, i) => (
                                    <motion.div
                                        key={link.to}
                                        initial={{ opacity: 0, x: 30 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: i * 0.07 }}
                                    >
                                        <NavLink
                                            to={link.to}
                                            end={link.to === '/'}
                                            onClick={() => setMenuOpen(false)}
                                            className={({ isActive }) =>
                                                `block py-3 px-4 rounded-xl text-base font-medium transition-colors ${isActive
                                                    ? 'bg-brand-red text-brand-cream'
                                                    : 'text-brand-cream/80 hover:text-brand-cream hover:bg-white/10'
                                                }`
                                            }
                                        >
                                            {link.label}
                                        </NavLink>
                                    </motion.div>
                                ))}
                            </div>

                            <div className="mt-auto">
                                <Link
                                    to="/reservation"
                                    onClick={() => setMenuOpen(false)}
                                    className="block text-center py-3 px-6 bg-brand-red text-brand-cream font-semibold rounded-full hover:bg-brand-red-light transition-colors"
                                >
                                    Reserve a Table
                                </Link>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    );
}
