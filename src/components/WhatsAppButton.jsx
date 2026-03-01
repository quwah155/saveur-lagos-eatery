import { MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import restaurant from '../data/restaurant.json';

export default function WhatsAppButton() {
    const href = `https://wa.me/${restaurant.whatsapp}?text=${encodeURIComponent(restaurant.whatsappMessage)}`;

    return (
        <motion.a
            href={href}
            target="_blank"
            rel="noreferrer"
            aria-label="Order via WhatsApp"
            className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-[#25D366] text-white px-4 py-3 rounded-full shadow-lg shadow-black/30 hover:shadow-xl hover:shadow-[#25D366]/30 group transition-shadow duration-300"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 1.2, type: 'spring', stiffness: 400, damping: 20 }}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.96 }}
        >
            <MessageCircle className="w-5 h-5 fill-white" />
            <span className="text-sm font-semibold pr-1 max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 whitespace-nowrap">
                Order on WhatsApp
            </span>
        </motion.a>
    );
}
