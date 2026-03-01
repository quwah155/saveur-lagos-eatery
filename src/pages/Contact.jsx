import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, MessageCircle } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import PageTransition from '../components/PageTransition';
import restaurant from '../data/restaurant.json';

const contactCards = [
    {
        icon: MapPin,
        title: 'Our Location',
        lines: [restaurant.address],
        link: `https://maps.google.com/?q=${encodeURIComponent(restaurant.address)}`,
        linkLabel: 'Get Directions',
    },
    {
        icon: Phone,
        title: 'Phone',
        lines: [restaurant.phone],
        link: `tel:${restaurant.phone}`,
        linkLabel: 'Call Now',
    },
    {
        icon: Mail,
        title: 'Email',
        lines: [restaurant.email],
        link: `mailto:${restaurant.email}`,
        linkLabel: 'Send Email',
    },
    {
        icon: Clock,
        title: 'Opening Hours',
        lines: [restaurant.hours.weekdays, restaurant.hours.weekends],
        link: null,
    },
];

export default function Contact() {
    const waHref = `https://wa.me/${restaurant.whatsapp}?text=${encodeURIComponent(restaurant.whatsappMessage)}`;

    return (
        <PageTransition>
            <title>Contact — {restaurant.name}</title>

            {/* Page Header */}
            <div className="pt-32 pb-16 bg-brand-brown/40 border-b border-brand-gold/10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <SectionHeader
                        subtitle="Get in Touch"
                        title="Contact Us"
                        description="Have questions? Want to place a large order or event booking? Reach out — we'd love to hear from you."
                    />
                </div>
            </div>

            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                {/* Contact Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
                    {contactCards.map((card, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="bg-brand-brown/40 border border-brand-gold/10 rounded-2xl p-6 hover:border-brand-gold/30 transition-colors"
                        >
                            <div className="w-12 h-12 bg-brand-red/10 border border-brand-red/20 rounded-xl flex items-center justify-center mb-4">
                                <card.icon className="w-6 h-6 text-brand-red" />
                            </div>
                            <h3 className="font-heading text-brand-cream font-semibold text-lg mb-2">{card.title}</h3>
                            {card.lines.map((line, j) => (
                                <p key={j} className="text-brand-cream/60 text-sm leading-relaxed">{line}</p>
                            ))}
                            {card.link && (
                                <a
                                    href={card.link}
                                    target={card.link.startsWith('http') ? '_blank' : undefined}
                                    rel="noreferrer"
                                    className="inline-block mt-3 text-brand-gold text-sm font-medium hover:underline"
                                >
                                    {card.linkLabel} →
                                </a>
                            )}
                        </motion.div>
                    ))}
                </div>

                {/* Map */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="rounded-2xl overflow-hidden border border-brand-gold/10 shadow-xl shadow-black/40 mb-16"
                    style={{ height: '420px' }}
                >
                    <iframe
                        src={restaurant.mapEmbedUrl}
                        width="100%"
                        height="100%"
                        style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg)' }}
                        allowFullScreen
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        title="Restaurant Location"
                    />
                </motion.div>

                {/* WhatsApp CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center bg-[#25D366]/5 border border-[#25D366]/20 rounded-2xl p-10"
                >
                    <MessageCircle className="w-12 h-12 text-[#25D366] mx-auto mb-4" />
                    <h3 className="font-heading text-2xl sm:text-3xl font-bold text-brand-cream mb-3">
                        Place Your Order on WhatsApp
                    </h3>
                    <p className="text-brand-cream/60 mb-6 max-w-md mx-auto text-sm">
                        It's the fastest way to order. Send us a message and we'll get your food ready right away.
                    </p>
                    <a
                        href={waHref}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-3 bg-[#25D366] text-white px-8 py-4 rounded-full font-semibold text-base hover:bg-[#20BD5B] transition-colors shadow-lg shadow-[#25D366]/20"
                    >
                        <MessageCircle className="w-5 h-5" />
                        Chat with Us Now
                    </a>
                </motion.div>
            </section>
        </PageTransition>
    );
}
