'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Phone, Mail, MapPin, Instagram, ExternalLink, Heart } from 'lucide-react';

const quickLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Rooms', href: '#rooms' },
  { name: 'Amenities', href: '#amenities' },
  { name: 'Gallery', href: '#gallery' },
  { name: 'Contact', href: '#contact' },
];

const socialLinks = [
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/shri_harilodge',
    icon: Instagram,
  },
  {
    name: 'Google Business',
    href: 'https://www.google.com/search?q=shri+hari+lodge+ayodhya',
    icon: ExternalLink,
  },
];

export default function Footer() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <footer className="bg-luxury-darker relative overflow-hidden" ref={ref}>
      {/* Background */}
      <div className="absolute inset-0 bg-luxury-pattern" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/20 to-transparent" />

      <div className="container-luxury relative z-10">
        {/* Main Footer Content */}
        <div className="py-16 grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            <Link href="#home" className="flex items-center gap-3 mb-6">
             <div className="w-12 h-12 rounded-full overflow-hidden border border-gold-500/30">
            <Image
                src="/image/logo.png"
                alt="Shri Hari Lodge Logo"
                width={48}
                height={48}
                className="w-full h-full object-cover"
                    />
                    </div>
              <div>
                <p className="font-serif text-xl text-gold-400">Shri Hari Lodge</p>
                <p className="text-xs text-gray-500">Ayodhya</p>
              </div>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Experience comfortable and affordable accommodation in the holy city of Ayodhya. Perfect for pilgrims, tourists, and families.
            </p>
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full glass flex items-center justify-center text-gray-400 hover:text-gold-400 hover:border-gold-500/30 transition-all"
                  aria-label={social.name}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h4 className="text-white font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-gold-400 transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h4 className="text-white font-semibold mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-gold-400 mt-0.5 flex-shrink-0" />
                <a
                  href="tel:+919140504671"
                  className="text-gray-400 hover:text-gold-400 transition-colors text-sm"
                >
                  +91 9140504671
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-gold-400 mt-0.5 flex-shrink-0" />
                <a
                  href="mailto:shriharilodgeayodhya@gmail.com"
                  className="text-gray-400 hover:text-gold-400 transition-colors text-sm break-all"
                >
                  shriharilodgeayodhya@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-gold-400 mt-0.5 flex-shrink-0" />
                <span className="text-gray-400 text-sm leading-relaxed">
                  Vishal Nursing Home, 18/2/23,<br />
                  Tulsi Nagar, Ayodhya,<br />
                  Uttar Pradesh 224123
                </span>
              </li>
            </ul>
          </motion.div>

          {/* Book Now CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <h4 className="text-white font-semibold mb-6">Book Your Stay</h4>
            <p className="text-gray-400 text-sm mb-6">
              Ready for a comfortable stay near Ram Mandir? Contact us today for bookings.
            </p>
            <div className="space-y-3">
              <a href="#contact" className="btn-gold w-full text-center block text-sm !py-3">
                Book Now
              </a>
              <a
                href="https://wa.me/919140504671"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-gold w-full text-center block text-sm !py-3"
              >
                WhatsApp Us
              </a>
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/5 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-500 text-sm text-center md:text-left">
              &copy; {new Date().getFullYear()} Shri Hari Lodge. All rights reserved.
            </p>
            <div className="flex items-center gap-6 text-sm">
              <Link href="/privacy" className="text-gray-500 hover:text-gold-400 transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-gray-500 hover:text-gold-400 transition-colors">
                Terms of Service
              </Link>
            </div>
            <p className="text-gray-600 text-sm flex items-center gap-1">
              Made with <Heart className="w-3.5 h-3.5 text-gold-500" /> in Ayodhya
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
