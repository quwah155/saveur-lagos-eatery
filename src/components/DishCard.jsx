import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import restaurant from '../data/restaurant.json';

export default function DishCard({ item, index = 0 }) {
    const whatsappMsg = `${restaurant.whatsappMessage}I'd like to order: *${item.name}* (₦${item.price.toLocaleString()})`;
    const whatsappHref = `https://wa.me/${restaurant.whatsapp}?text=${encodeURIComponent(whatsappMsg)}`;

    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: (index % 4) * 0.1 }}
            whileHover={{ y: -6 }}
            className="group bg-brand-brown rounded-2xl overflow-hidden shadow-lg shadow-black/30 hover:shadow-xl hover:shadow-black/40 transition-shadow duration-300 flex flex-col"
        >
            {/* Image */}
            <div className="relative overflow-hidden h-52">
                <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-brown/80 via-transparent to-transparent" />
                <div className="absolute top-3 right-3 bg-brand-red text-brand-cream text-xs font-bold px-3 py-1 rounded-full">
                    ₦{item.price.toLocaleString()}
                </div>
                {item.featured && (
                    <div className="absolute top-3 left-3 bg-brand-gold text-brand-black text-xs font-bold px-3 py-1 rounded-full">
                        Chef's Pick
                    </div>
                )}
            </div>

            {/* Content */}
            <div className="p-5 flex flex-col flex-1">
                <h3 className="font-heading text-lg font-semibold text-brand-cream mb-2 group-hover:text-brand-gold transition-colors duration-300">
                    {item.name}
                </h3>
                <p className="text-brand-cream/60 text-sm leading-relaxed line-clamp-2 flex-1">
                    {item.description}
                </p>

                <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[#25D366]/10 text-[#25D366] text-sm font-semibold border border-[#25D366]/30 hover:bg-[#25D366] hover:text-white transition-all duration-300"
                >
                    <MessageCircle className="w-4 h-4" />
                    Order via WhatsApp
                </a>
            </div>
        </motion.div>
    );
}
