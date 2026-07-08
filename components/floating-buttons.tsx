'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { Phone, MessageCircle, MapPin, ArrowUp, Calendar } from 'lucide-react';

export default function FloatingButtons() {
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [showStickyBook, setShowStickyBook] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 500);
      setShowStickyBook(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const floatingButtons = [
    {
      icon: MessageCircle,
      label: 'WhatsApp',
      href: 'https://wa.me/919140504671',
      bgColor: 'bg-green-500 hover:bg-green-600',
    },
    {
      icon: Phone,
      label: 'Call',
      href: 'tel:+919140504671',
      bgColor: 'bg-gold-500 hover:bg-gold-600',
    },
    {
      icon: MapPin,
      label: 'Map',
      href: 'https://www.google.com/maps?q=26.804465346292492,82.20519841335108',
      bgColor: 'bg-blue-500 hover:bg-blue-600',
    },
  ];

  return (
    <>
      {/* Sticky Book Now Button - Top Right */}
      <AnimatePresence>
        {showStickyBook && (
          <motion.a
            href="#contact"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-24 right-4 md:right-8 z-40 btn-gold text-sm !py-3 !px-6 flex items-center gap-2 shadow-lg"
          >
            <Calendar className="w-4 h-4" />
            Book Now
          </motion.a>
        )}
      </AnimatePresence>

      {/* Floating Action Buttons - Bottom Right */}
      <div className="fixed bottom-6 right-4 md:right-6 z-40 flex flex-col gap-3">
        {/* Back to Top */}
        <AnimatePresence>
          {showBackToTop && (
            <motion.button
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              onClick={scrollToTop}
              className="w-12 h-12 rounded-full glass flex items-center justify-center text-gray-400 hover:text-gold-400 hover:border-gold-500/30 transition-all shadow-lg"
              aria-label="Back to top"
            >
              <ArrowUp className="w-5 h-5" />
            </motion.button>
          )}
        </AnimatePresence>

        {/* Action Buttons */}
        {floatingButtons.map((button, index) => (
          <motion.a
            key={button.label}
            href={button.href}
            target={button.label === 'Map' ? '_blank' : undefined}
            rel={button.label === 'Map' ? 'noopener noreferrer' : undefined}
            initial={{ opacity: 0, scale: 0.5, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 0.1 * index }}
            className={`w-12 h-12 rounded-full ${button.bgColor} flex items-center justify-center text-white shadow-lg transform hover:scale-110 transition-transform group relative`}
            aria-label={button.label}
          >
            <button.icon className="w-5 h-5" />

            {/* Tooltip */}
            <span className="absolute right-full mr-3 px-3 py-1.5 rounded-lg bg-luxury-dark text-white text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
              {button.label}
            </span>
          </motion.a>
        ))}
      </div>
    </>
  );
}
