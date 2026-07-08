'use client';

import { motion, AnimatePresence } from 'framer-motion';

import { Phone, MessageCircle, ChevronDown, MapPin } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';
export default function Hero() {

  const heroImages = [
    "/image/back.png",
    "/image/img_1.png",
    "/image/back.png",
    "/image/img_1.png",
    "/image/back.png",
  ];

  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % heroImages.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const scrollToRooms = () => {
    const roomsSection = document.getElementById('rooms');
    if (roomsSection) {
      roomsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 overflow-hidden">

  <AnimatePresence mode="wait">
    <motion.div
      key={currentImage}
      className="absolute inset-0 bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: `url(${heroImages[currentImage]})`,
      }}
      initial={{ opacity: 0, scale: 1.08 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{
        duration: 1.5,
        ease: 'easeInOut',
      }}
    />
  </AnimatePresence>

  <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/35 to-black/55" />

<div className="absolute inset-0 bg-gradient-to-r from-black/25 via-transparent to-black/25" />
</div>

      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-gold-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-gold-500/5 rounded-full blur-3xl" />

      {/* Content */}
      <div className="relative z-10 container-luxury text-center px-4 md:px-8">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-gold mb-8"
        >
          <MapPin className="w-4 h-4 text-gold-400" />
          <span className="text-sm text-gold-300 font-medium">Near Shri Ram Janmabhoomi Temple, Ayodhya</span>
        </motion.div>

        {/* Main Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="heading-xl text-white mb-6"
        >
          Experience{' '}
          <span className="text-gradient-gold">Comfortable</span>
          <br className="hidden sm:block" />
          {' '}& Affordable Stay in{' '}
          <span className="text-gradient-gold">Ayodhya</span>
        </motion.h1>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="subheading max-w-2xl mx-auto mb-10"
        >
          Welcome to Shri Hari Lodge, where comfort, cleanliness and hospitality come together to offer a memorable stay near the sacred Ram Mandir.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <Link href="#contact" className="btn-gold">
            Book Now
          </Link>
          <a href="tel:+919140504671" className="btn-outline-gold flex items-center gap-2">
            <Phone className="w-5 h-5" />
            Call Now
          </a>
          <a
            href="https://wa.me/919140504671"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline-gold flex items-center gap-2"
          >
            <MessageCircle className="w-5 h-5" />
            WhatsApp
          </a>
          <button onClick={scrollToRooms} className="btn-outline-gold">
            Explore Rooms
          </button>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-wrap items-center justify-center gap-8 md:gap-12 mt-16"
        >
          {[
            { value: 'Premium', label: 'Location' },
            { value: 'AC', label: 'Rooms' },
            { value: 'Budget', label: 'Friendly' },
            { value: 'Family', label: 'Welcome' },
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <p className="font-serif text-2xl md:text-3xl text-gold-400 font-semibold">{stat.value}</p>
              <p className="text-gray-400 text-sm">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.8 }}
        onClick={() => {
          const aboutSection = document.getElementById('about');
          if (aboutSection) {
            aboutSection.scrollIntoView({ behavior: 'smooth' });
          }
        }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-gold-400 hover:text-gold-300 transition-colors cursor-pointer"
        aria-label="Scroll down"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown className="w-8 h-8" />
        </motion.div>
      </motion.button>
    </section>
  );
}
