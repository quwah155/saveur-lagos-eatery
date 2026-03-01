import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import DishCard from '../components/DishCard';
import TestimonialCard from '../components/TestimonialCard';
import Button from '../components/Button';
import PageTransition from '../components/PageTransition';
import menuData from '../data/menu.json';
import restaurant from '../data/restaurant.json';

const testimonials = [
    {
        id: 1,
        name: 'Adaeze Okafor',
        location: 'Victoria Island, Lagos',
        rating: 5,
        quote: 'The jollof rice here is unmatched. That smoky bottom!! I\'ve been coming here every weekend since they opened. Absolutely premium dining experience.',
    },
    {
        id: 2,
        name: 'Emeka Nwosu',
        location: 'Ikeja, Lagos',
        rating: 5,
        quote: 'Best grilled fish in all of Lagos. The pepper sauce alone is worth the trip from the mainland. Staff are warm, ambience is beautiful.',
    },
    {
        id: 3,
        name: 'Funmi Adeyemi',
        location: 'Lekki, Lagos',
        rating: 5,
        quote: 'I hosted my company dinner here and it was a huge success. The egusi soup reminded me of home. Thank you Saveur Lagos for keeping our food heritage alive.',
    },
    {
        id: 4,
        name: 'Chidi Eze',
        location: 'Ajah, Lagos',
        rating: 5,
        quote: 'Ordered via WhatsApp and my food arrived hot and beautifully packaged. The puff-puff ice cream sandwich is genuinely one of the best desserts I\'ve ever had!',
    },
];

const featuredItems = menuData.filter((item) => item.featured).slice(0, 4);

export default function Home() {
    return (
        <PageTransition>
            {/* SEO */}
            <title>{restaurant.name} — {restaurant.tagline}</title>

            {/* ── Hero ── */}
            <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
                {/* Background */}
                <div
                    className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                    style={{
                        backgroundImage:
                            "url('https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1600&q=85')",
                    }}
                />
                <div className="absolute inset-0 bg-gradient-to-b from-brand-black/70 via-brand-black/50 to-brand-black" />

                {/* Content */}
                <div className="relative z-10 text-center px-4 sm:px-6 max-w-4xl mx-auto">
                    <motion.p
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="text-brand-gold text-sm font-semibold tracking-[0.25em] uppercase mb-4"
                    >
                        Lagos, Nigeria · Est. 2020
                    </motion.p>

                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.15 }}
                        className="font-heading text-5xl sm:text-6xl lg:text-7xl font-bold text-brand-cream leading-tight mb-6"
                    >
                        {restaurant.tagline}
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        className="text-brand-cream/80 text-lg sm:text-xl mb-10 max-w-2xl mx-auto leading-relaxed"
                    >
                        Authentic Nigerian flavours crafted with premium ingredients. From
                        rich egusi to smoky jollof, every plate tells a story.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.45 }}
                        className="flex flex-col sm:flex-row gap-4 justify-center"
                    >
                        <Button
                            href={`https://wa.me/${restaurant.whatsapp}?text=${encodeURIComponent(restaurant.whatsappMessage)}`}
                            size="lg"
                            className="shadow-xl shadow-brand-red/30"
                        >
                            Order Now
                        </Button>
                        <Button to="/menu" variant="outline" size="lg">
                            View Menu <ArrowRight className="w-4 h-4" />
                        </Button>
                    </motion.div>
                </div>

                {/* Scroll Indicator */}
                <motion.div
                    animate={{ y: [0, 8, 0] }}
                    transition={{ repeat: Infinity, duration: 1.8 }}
                    className="absolute bottom-8 left-1/2 -translate-x-1/2 text-brand-cream/40"
                >
                    <ChevronDown className="w-7 h-7" />
                </motion.div>
            </section>

            {/* ── Stats Bar ── */}
            <section className="bg-brand-red/10 border-y border-brand-red/20 py-8">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                        {[
                            { value: '5K+', label: 'Happy Customers' },
                            { value: '50+', label: 'Menu Items' },
                            { value: '4.9★', label: 'Average Rating' },
                            { value: '6+', label: 'Years of Excellence' },
                        ].map((stat, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                            >
                                <p className="font-heading text-3xl font-bold text-brand-gold">{stat.value}</p>
                                <p className="text-brand-cream/60 text-sm mt-1">{stat.label}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── Featured Dishes ── */}
            <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
                <SectionHeader
                    subtitle="Chef's Selections"
                    title="Featured Dishes"
                    description="Our chefs' most beloved creations — dishes that keep our guests coming back time and again."
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {featuredItems.map((item, i) => (
                        <DishCard key={item.id} item={item} index={i} />
                    ))}
                </div>
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="text-center mt-10"
                >
                    <Button to="/menu" variant="outline">
                        Explore Full Menu <ArrowRight className="w-4 h-4" />
                    </Button>
                </motion.div>
            </section>

            {/* ── About ── */}
            <section className="py-24 bg-brand-brown/30">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    {/* Image */}
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                        className="relative"
                    >
                        <div className="rounded-2xl overflow-hidden aspect-[4/3]">
                            <img
                                src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80"
                                alt="Our restaurant interior"
                                loading="lazy"
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <div className="absolute -bottom-5 -right-5 bg-brand-red rounded-2xl p-5 text-center shadow-xl hidden sm:block">
                            <p className="font-heading text-3xl font-bold text-brand-cream">6+</p>
                            <p className="text-brand-cream/80 text-xs mt-1">Years of<br />Excellence</p>
                        </div>
                    </motion.div>

                    {/* Text */}
                    <motion.div
                        initial={{ opacity: 0, x: 40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                    >
                        <SectionHeader
                            subtitle="Our Story"
                            title="From Our Kitchen to Your Table"
                            description={restaurant.description}
                            center={false}
                        />
                        <ul className="space-y-4 mb-8">
                            {[
                                'Premium locally-sourced ingredients',
                                'Recipes passed down through generations',
                                'Modern dining, rooted in tradition',
                                'Fast delivery within Lagos Island & Mainland',
                            ].map((item, i) => (
                                <li key={i} className="flex items-start gap-3 text-brand-cream/75 text-sm">
                                    <span className="w-5 h-5 rounded-full bg-brand-red flex items-center justify-center shrink-0 mt-0.5">
                                        <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                                            <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                    </span>
                                    {item}
                                </li>
                            ))}
                        </ul>
                        <Button to="/reservation" size="lg">
                            Reserve a Table <ArrowRight className="w-4 h-4" />
                        </Button>
                    </motion.div>
                </div>
            </section>

            {/* ── Testimonials ── */}
            <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
                <SectionHeader
                    subtitle="What People Say"
                    title="Loved by Lagos"
                    description="Don't just take our word for it — here's what our guests have to say."
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {testimonials.map((t, i) => (
                        <TestimonialCard key={t.id} testimonial={t} index={i} />
                    ))}
                </div>
            </section>

            {/* ── CTA Banner ── */}
            <section className="relative py-28 overflow-hidden">
                <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{
                        backgroundImage:
                            "url('https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1400&q=80')",
                    }}
                />
                <div className="absolute inset-0 bg-brand-red/70 backdrop-blur-[2px]" />
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="relative z-10 text-center px-4"
                >
                    <p className="text-brand-cream/80 text-sm font-semibold tracking-[0.2em] uppercase mb-3">
                        Book Your Spot
                    </p>
                    <h2 className="font-heading text-4xl sm:text-5xl font-bold text-brand-cream mb-5">
                        Ready for an Unforgettable<br className="hidden sm:block" /> Dining Experience?
                    </h2>
                    <p className="text-brand-cream/80 text-lg mb-8 max-w-xl mx-auto">
                        Reserve your table today and let us take care of the rest.
                    </p>
                    <Button to="/reservation" variant="gold" size="lg" className="shadow-xl">
                        Make a Reservation <ArrowRight className="w-4 h-4" />
                    </Button>
                </motion.div>
            </section>
        </PageTransition>
    );
}
