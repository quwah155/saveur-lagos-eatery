import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

export default function TestimonialCard({ testimonial, index = 0 }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="bg-brand-brown/60 border border-brand-gold/10 rounded-2xl p-6 hover:border-brand-gold/30 transition-colors duration-300 flex flex-col"
        >
            {/* Stars */}
            <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-brand-gold text-brand-gold" />
                ))}
            </div>

            {/* Quote */}
            <blockquote className="text-brand-cream/75 text-sm leading-relaxed mb-5 flex-1 italic">
                "{testimonial.quote}"
            </blockquote>

            {/* Author */}
            <div className="flex items-center gap-3 pt-4 border-t border-brand-gold/10">
                <div className="w-10 h-10 rounded-full bg-brand-red flex items-center justify-center text-brand-cream font-bold text-sm shrink-0">
                    {testimonial.name.charAt(0)}
                </div>
                <div>
                    <p className="text-brand-cream font-semibold text-sm">{testimonial.name}</p>
                    <p className="text-brand-cream/40 text-xs">{testimonial.location}</p>
                </div>
            </div>
        </motion.div>
    );
}
