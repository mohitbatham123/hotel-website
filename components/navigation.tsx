'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone, MapPin } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Rooms', href: '#rooms' },
  { name: 'Amenities', href: '#amenities' },
  { name: 'Gallery', href: '#gallery' },
  { name: 'Contact', href: '#contact' },
];

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-luxury-darker/95 backdrop-blur-xl shadow-luxury'
          : 'bg-transparent'
      }`}
    >
      <div className="container-luxury">
        <div className="flex items-center justify-between h-20 px-4 md:px-8">
          {/* Logo */}
          <Link href="#home" className="flex items-center gap-3 group">
            <div className="w-12 h-12 overflow-hidden rounded-full border border-gold-500/30 bg-white">
                          <Image
                          src="/image/logo.png"
                          alt="Shri Hari Lodge"
                          width={100}
                          height={100}
                          className="w-full h-full object-cover"
                            />
                      </div>
            <div className="hidden sm:block">
              <p className="font-serif text-lg text-gold-400 group-hover:text-gold-300 transition-colors">
                Shri Hari Lodge
              </p>
              <p className="text-xs text-gray-500 -mt-1">Ayodhya</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-gray-300 hover:text-gold-400 transition-colors duration-300 text-sm font-medium tracking-wide"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href="tel:+919140504671"
              className="flex items-center gap-2 text-gray-400 hover:text-gold-400 transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span className="text-sm">+91 9140504671</span>
            </a>
            <Link
              href="#contact"
              className="btn-gold text-sm !py-3 !px-6"
            >
              Book Now
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(true)}
            className="lg:hidden p-2 text-white hover:text-gold-400 transition-colors"
            aria-label="Open menu"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 lg:hidden"
          >
            <div
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setIsOpen(false)}
            />
            <motion.nav
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="absolute right-0 top-0 bottom-0 w-80 max-w-[90vw] bg-luxury-darker border-l border-gold-500/10"
            >
              <div className="flex flex-col h-full">
                <div className="flex items-center justify-between p-6 border-b border-white/10">
                  <Link href="#home" className="flex items-center gap-3" onClick={() => setIsOpen(false)}>
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center">
                      <span className="font-serif text-luxury-darker font-bold text-lg">S</span>
                    </div>
                    <div>
                      <p className="font-serif text-lg text-gold-400">Shri Hari Lodge</p>
                      <p className="text-xs text-gray-500">Ayodhya</p>
                    </div>
                  </Link>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="p-2 text-gray-400 hover:text-white transition-colors"
                    aria-label="Close menu"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                <div className="flex-1 overflow-y-auto py-8 px-6">
                  <div className="space-y-2">
                    {navLinks.map((link, index) => (
                      <motion.div
                        key={link.name}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05 }}
                      >
                        <Link
                          href={link.href}
                          onClick={() => setIsOpen(false)}
                          className="block py-3 text-lg text-gray-300 hover:text-gold-400 hover:pl-2 transition-all duration-300"
                        >
                          {link.name}
                        </Link>
                      </motion.div>
                    ))}
                  </div>
                </div>

                <div className="p-6 border-t border-white/10 space-y-4">
                  <a
                    href="tel:+919140504671"
                    className="flex items-center gap-3 text-gray-400 hover:text-gold-400 transition-colors"
                  >
                    <Phone className="w-5 h-5" />
                    <span>+91 9140504671</span>
                  </a>
                  <a
                    href="https://www.google.com/maps?q=26.804465346292492,82.20519841335108"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-gray-400 hover:text-gold-400 transition-colors"
                  >
                    <MapPin className="w-5 h-5" />
                    <span>Ayodhya, Uttar Pradesh</span>
                  </a>
                  <Link
                    href="#contact"
                    onClick={() => setIsOpen(false)}
                    className="btn-gold w-full text-center block"
                  >
                    Book Now
                  </Link>
                </div>
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
