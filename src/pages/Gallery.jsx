import { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import SectionHeader from '../components/SectionHeader';
import Lightbox from '../components/Lightbox';
import PageTransition from '../components/PageTransition';
import restaurant from '../data/restaurant.json';

const galleryImages = [
    { src: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80', alt: 'Gourmet Nigerian Platter' },
    { src: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=800&q=80', alt: 'Egusi Soup Close-up' },
    { src: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&q=80', alt: 'Suya Skewers' },
    { src: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80', alt: 'Restaurant Ambience' },
    { src: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=800&q=80', alt: 'Jollof Rice Perfection' },
    { src: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=800&q=80', alt: 'Peppered Meat' },
    { src: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&q=80', alt: 'Restaurant Interior' },
    { src: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=800&q=80', alt: 'Grilled Tilapia' },
    { src: 'https://images.unsplash.com/photo-1481349518771-20055b2a7b24?w=800&q=80', alt: 'Fried Plantain' },
    { src: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=800&q=80', alt: 'Dessert Special' },
    { src: 'https://images.unsplash.com/photo-1547592180-85f173990554?w=800&q=80', alt: 'Traditional Dish' },
    { src: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=800&q=80', alt: 'Ice Cream Dessert' },
];

export default function Gallery() {
    const [lightboxIndex, setLightboxIndex] = useState(null);

    const openLightbox = useCallback((i) => setLightboxIndex(i), []);
    const closeLightbox = useCallback(() => setLightboxIndex(null), []);
    const prevImage = useCallback(() =>
        setLightboxIndex((i) => (i > 0 ? i - 1 : galleryImages.length - 1)), []);
    const nextImage = useCallback(() =>
        setLightboxIndex((i) => (i < galleryImages.length - 1 ? i + 1 : 0)), []);

    return (
        <PageTransition>
            <title>Gallery — {restaurant.name}</title>

            {/* Page Header */}
            <div className="pt-32 pb-16 bg-brand-brown/40 border-b border-brand-gold/10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <SectionHeader
                        subtitle="Visual Feast"
                        title="Our Gallery"
                        description="A glimpse into the beautiful dishes and warm ambience waiting for you at Saveur Lagos."
                    />
                </div>
            </div>

            {/* Image Grid */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="columns-2 sm:columns-3 lg:columns-4 gap-4 space-y-4">
                    {galleryImages.map((img, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true, margin: '-40px' }}
                            transition={{ duration: 0.4, delay: (i % 6) * 0.05 }}
                            className="break-inside-avoid cursor-pointer group relative overflow-hidden rounded-xl"
                            onClick={() => openLightbox(i)}
                        >
                            <img
                                src={img.src}
                                alt={img.alt}
                                loading="lazy"
                                className="w-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                            <div className="absolute inset-0 bg-brand-black/0 group-hover:bg-brand-black/30 transition-colors duration-300 flex items-center justify-center">
                                <span className="text-brand-cream text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-brand-black/60 px-3 py-1 rounded-full">
                                    View
                                </span>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Lightbox */}
            {lightboxIndex !== null && (
                <Lightbox
                    images={galleryImages}
                    currentIndex={lightboxIndex}
                    onClose={closeLightbox}
                    onPrev={prevImage}
                    onNext={nextImage}
                />
            )}
        </PageTransition>
    );
}
