import { motion } from 'framer-motion';

const categories = ['All', 'Starters', 'Main Dishes', 'Drinks', 'Desserts'];

export default function CategoryFilter({ active, onSelect }) {
    return (
        <div className="flex flex-wrap justify-center gap-3 mb-10">
            {categories.map((cat) => (
                <motion.button
                    key={cat}
                    onClick={() => onSelect(cat)}
                    whileTap={{ scale: 0.95 }}
                    className={`relative px-6 py-2.5 rounded-full text-sm font-semibold tracking-wide transition-all duration-300 ${active === cat
                            ? 'text-brand-cream'
                            : 'text-brand-cream/60 hover:text-brand-cream bg-white/5 hover:bg-white/10 border border-white/10'
                        }`}
                >
                    {active === cat && (
                        <motion.span
                            layoutId="pill"
                            className="absolute inset-0 bg-brand-red rounded-full -z-10"
                            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                        />
                    )}
                    {cat}
                </motion.button>
            ))}
        </div>
    );
}
