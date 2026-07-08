'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';

const galleryImages = [
  {
    src: '/image/1_(43).jpeg',
    alt: 'Luxury Room Interior',
    category: 'Rooms',
  },
  {
    src: '/image/1_(36).jpeg',
    alt: 'Premium Suite',
    category: 'Rooms',
  },
  {
    src: '/image/Deluxe_Room_(8).jpeg',
    alt: 'Family Room',
    category: 'Rooms',
  },
  {
    src: '/image/1_(4).jpeg',
    alt: 'Hotel Lobby',
    category: 'Common Areas',
  },
  {
    src: '/image/1_(24).jpeg',
    alt: 'Modern Bathroom',
    category: 'Amenities',
  },
  {
    src: '/image/1_(6).jpeg',
    alt: 'Hotel Entrance',
    category: 'Exterior',
  },
  {
    src: '/image/1_(7).jpeg',
    alt: 'Room Amenities',
    category: 'Rooms',
  },
  {
    src: '/image/1_(25).jpeg',
    alt: 'Hotel Corridor',
    category: 'Common Areas',
  },
];

export default function Gallery() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const openLightbox = (index: number) => setSelectedImage(index);
  const closeLightbox = () => setSelectedImage(null);

  const goToPrevious = () => {
    if (selectedImage !== null) {
      setSelectedImage(selectedImage === 0 ? galleryImages.length - 1 : selectedImage - 1);
    }
  };

  const goToNext = () => {
    if (selectedImage !== null) {
      setSelectedImage(selectedImage === galleryImages.length - 1 ? 0 : selectedImage + 1);
    }
  };

  return (
    <section id="gallery" className="section-padding bg-luxury-dark relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-luxury-pattern" />

      <div className="container-luxury relative z-10" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-gold-400 text-sm uppercase tracking-[0.2em] mb-4">Photo Gallery</p>
          <h2 className="heading-lg text-white mb-6">
            Glimpses of <span className="text-gradient-gold">Comfort</span>
          </h2>
          <p className="subheading max-w-3xl mx-auto">
            Take a visual tour of Shri Hari Lodge and discover the elegant spaces awaiting you
          </p>
        </motion.div>

        {/* Gallery Grid - Masonry Style */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {galleryImages.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.05 * index }}
              className={`relative group cursor-pointer overflow-hidden rounded-2xl ${
                index === 0 || index === 4 ? 'row-span-2' : ''
              }`}
              onClick={() => openLightbox(index)}
            >
              <div className={`aspect-square ${index === 0 || index === 4 ? 'aspect-auto h-full' : ''}`}>
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
              </div>

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-luxury-darker/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Zoom Icon */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="w-12 h-12 rounded-full glass-gold flex items-center justify-center transform scale-75 group-hover:scale-100 transition-transform duration-300">
                  <ZoomIn className="w-6 h-6 text-gold-400" />
                </div>
              </div>

              {/* Image Info */}
              <div className="absolute bottom-0 left-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <p className="text-gold-400 text-xs uppercase tracking-wide">{image.category}</p>
                <p className="text-white text-sm font-medium">{image.alt}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center"
            onClick={closeLightbox}
          >
            {/* Close Button */}
            <button
              onClick={closeLightbox}
              className="absolute top-6 right-6 w-12 h-12 rounded-full glass flex items-center justify-center text-white hover:text-gold-400 transition-colors z-10"
              aria-label="Close gallery"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Navigation */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                goToPrevious();
              }}
              className="absolute left-4 md:left-8 w-12 h-12 rounded-full glass flex items-center justify-center text-white hover:text-gold-400 transition-colors z-10"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                goToNext();
              }}
              className="absolute right-4 md:right-8 w-12 h-12 rounded-full glass flex items-center justify-center text-white hover:text-gold-400 transition-colors z-10"
              aria-label="Next image"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Image */}
            <motion.div
              key={selectedImage}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className="max-w-6xl max-h-[80vh] px-4"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={galleryImages[selectedImage].src}
                alt={galleryImages[selectedImage].alt}
                className="max-w-full max-h-[80vh] object-contain rounded-lg"
              />
              <div className="text-center mt-4">
                <p className="text-gold-400 text-sm uppercase tracking-wide">{galleryImages[selectedImage].category}</p>
                <p className="text-white text-lg font-serif">{galleryImages[selectedImage].alt}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
