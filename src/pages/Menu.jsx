import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionHeader from '../components/SectionHeader';
import CategoryFilter from '../components/CategoryFilter';
import DishCard from '../components/DishCard';
import PageTransition from '../components/PageTransition';
import menuData from '../data/menu.json';
import restaurant from '../data/restaurant.json';

export default function Menu() {
    const [activeCategory, setActiveCategory] = useState('All');

    const filtered =
        activeCategory === 'All'
            ? menuData
            : menuData.filter((item) => item.category === activeCategory);

    return (
        <PageTransition>
            <title>Menu — {restaurant.name}</title>

            {/* Page Header */}
            <div className="relative pt-32 pb-16 bg-brand-brown/40 border-b border-brand-gold/10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <SectionHeader
                        subtitle="Our Cuisine"
                        title="Full Menu"
                        description="Explore our carefully curated selection of Nigerian and continental favourites. Every dish is made fresh to order."
                    />
                </div>
            </div>

            {/* Menu Grid */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <CategoryFilter active={activeCategory} onSelect={setActiveCategory} />

                <AnimatePresence mode="wait">
                    <motion.div
                        key={activeCategory}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.35 }}
                        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
                    >
                        {filtered.length > 0 ? (
                            filtered.map((item, i) => (
                                <DishCard key={item.id} item={item} index={i} />
                            ))
                        ) : (
                            <div className="col-span-full text-center py-16 text-brand-cream/40">
                                <p className="font-heading text-2xl mb-2">No items found</p>
                                <p className="text-sm">Try a different category.</p>
                            </div>
                        )}
                    </motion.div>
                </AnimatePresence>
            </section>
        </PageTransition>
    );
}
