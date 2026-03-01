import { motion } from 'framer-motion';

export default function SectionHeader({ subtitle, title, description, light = false, center = true }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
            className={`mb-12 ${center ? 'text-center' : 'text-left'}`}
        >
            {subtitle && (
                <p className="text-brand-gold text-sm font-semibold tracking-[0.2em] uppercase mb-3">
                    {subtitle}
                </p>
            )}
            <h2 className={`font-heading text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-4 ${light ? 'text-brand-cream' : 'text-brand-cream'}`}>
                {title}
            </h2>
            <div className={`flex ${center ? 'justify-center' : ''} mb-4`}>
                <div className="h-0.5 w-12 bg-brand-red rounded-full" />
                <div className="h-0.5 w-4 bg-brand-gold rounded-full ml-1" />
            </div>
            {description && (
                <p className={`text-base sm:text-lg max-w-2xl leading-relaxed ${center ? 'mx-auto' : ''} ${light ? 'text-brand-cream/70' : 'text-brand-cream/60'}`}>
                    {description}
                </p>
            )}
        </motion.div>
    );
}
