'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Wifi, Wind, Car, Coffee, Shield, Clock, Zap, Headphones } from 'lucide-react';

const amenities = [
  {
    icon: Wifi,
    title: 'Free WiFi',
    description: 'Stay connected with high-speed wireless internet throughout the property',
  },
  {
    icon: Wind,
    title: 'AC Rooms',
    description: 'Climate-controlled rooms for your comfort in any weather',
  },
  {
    icon: Car,
    title: 'Free Parking',
    description: 'Secure on-site parking available for all our guests',
  },
  {
    icon: Coffee,
    title: 'Room Service',
    description: 'Dedicated room service for a comfortable and convenient stay',
  },
  {
    icon: Shield,
    title: '24/7 Security',
    description: 'Round-the-clock security ensuring your safety and peace of mind',
  },
  {
    icon: Clock,
    title: 'Flexible Check-in',
    description: 'Accommodating check-in and check-out times for your convenience',
  },
  {
    icon: Zap,
    title: 'Power Backup',
    description: 'Uninterrupted power supply for a hassle-free experience',
  },
  {
    icon: Headphones,
    title: 'Front Desk',
    description: 'Helpful staff available to assist you with any needs',
  },
];

export default function Amenities() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="amenities" className="section-padding bg-luxury-dark relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-luxury-dark via-gold-500/5 to-luxury-dark" />
      </div>

      <div className="container-luxury relative z-10" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-gold-400 text-sm uppercase tracking-[0.2em] mb-4">Amenities</p>
          <h2 className="heading-lg text-white mb-6">
            Modern Comforts for <span className="text-gradient-gold">Your Stay</span>
          </h2>
          <p className="subheading max-w-3xl mx-auto">
            Everything you need for a comfortable and convenient stay in Ayodhya
          </p>
        </motion.div>

        {/* Amenities Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {amenities.map((amenity, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.08 * index }}
              className="group"
            >
              <div className="luxury-card text-center h-full">
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="w-16 h-16 rounded-2xl bg-gradient-to-br from-gold-500/20 to-gold-600/10 flex items-center justify-center mx-auto mb-5 border border-gold-500/20"
                >
                  <amenity.icon className="w-8 h-8 text-gold-400" />
                </motion.div>
                <h3 className="text-lg font-semibold text-white mb-2">{amenity.title}</h3>
                <p className="text-gray-400 text-sm">{amenity.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-16 glass-gold rounded-2xl p-8 text-center"
        >
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16">
            <div>
              <p className="text-gold-400 text-sm uppercase tracking-wide mb-1">Check-In</p>
              <p className="font-serif text-3xl text-white">12:00 PM</p>
            </div>
            <div className="w-px h-16 bg-gold-500/20 hidden md:block" />
            <div>
              <p className="text-gold-400 text-sm uppercase tracking-wide mb-1">Check-Out</p>
              <p className="font-serif text-3xl text-white">11:00 AM</p>
            </div>
            <div className="w-px h-16 bg-gold-500/20 hidden md:block" />
            <div>
              <p className="text-gold-400 text-sm uppercase tracking-wide mb-1">Reception</p>
              <p className="font-serif text-3xl text-white">24/7</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
