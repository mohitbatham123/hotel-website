'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Wifi, Wind, Tv, Coffee, Bath, Shirt, BedDouble, Sparkles, Phone, ChevronRight } from 'lucide-react';

const rooms = [
  {
    id: 1,
    name: 'Deluxe Room',
    price: 1499,
    image: '/image/Deluxe_Room_(6).jpeg',
    description: 'A well-appointed retreat featuring contemporary furnishings, premium bedding, and thoughtful amenities. Ideal for solo travelers or couples seeking a peaceful sanctuary after exploring the sacred city.',
    features: [
      { icon: Wind, label: 'Air Conditioning' },
      { icon: BedDouble, label: 'Comfortable Bed' },
      { icon: Wifi, label: 'Free WiFi' },
      { icon: Coffee, label: 'Room Service' },
      { icon: Bath, label: 'Modern Bathroom' },
      { icon: Tv, label: 'LED TV' },
      { icon: Shirt, label: 'Wardrobe' },
      { icon: Sparkles, label: 'Clean Linen' },
    ],
    size: '250 sq ft',
    occupancy: '2 Guests',
  },
  {
    id: 2,
    name: 'Family Room',
    price: 2299,
    image: '/image/Family_Room_(2).jpeg',
    description: 'Spacious and elegantly designed for families, this room offers ample space to relax together. Features multiple beds, enhanced amenities, and a welcoming atmosphere perfect for creating precious family memories.',
    features: [
      { icon: Wind, label: 'Air Conditioning' },
      { icon: BedDouble, label: 'Multiple Beds' },
      { icon: Wifi, label: 'Free WiFi' },
      { icon: Coffee, label: 'Room Service' },
      { icon: Bath, label: 'Modern Bathroom' },
      { icon: Tv, label: 'LED TV' },
      { icon: Shirt, label: 'Wardrobe' },
      { icon: Sparkles, label: 'Clean Linen' },
    ],
    size: '350 sq ft',
    occupancy: '4 Guests',
  },
  {
    id: 3,
    name: 'Ultra King Family Room',
    price: 3199,
    image: '/image/UltraKing_Room_(1).jpeg',
    description: 'Our most luxurious offering, featuring a king-size bed and extensive space for the entire family. Premium furnishings, superior comfort, and exclusive amenities create an exceptional stay experience.',
    features: [
      { icon: Wind, label: 'Air Conditioning' },
      { icon: BedDouble, label: 'King Size Bed' },
      { icon: Wifi, label: 'Free WiFi' },
      { icon: Coffee, label: 'Room Service' },
      { icon: Bath, label: 'Modern Bathroom' },
      { icon: Tv, label: 'LED TV' },
      { icon: Shirt, label: 'Wardrobe' },
      { icon: Sparkles, label: 'Clean Linen' },
    ],
    size: '450 sq ft',
    occupancy: '5-6 Guests',
    featured: true,
  },
];

export default function Rooms() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="rooms" className="section-padding bg-luxury-darker relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-luxury-pattern" />
      <div className="absolute top-1/4 left-0 w-80 h-80 bg-gold-500/5 rounded-full blur-3xl" />

      <div className="container-luxury relative z-10" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-gold-400 text-sm uppercase tracking-[0.2em] mb-4">Our Rooms</p>
          <h2 className="heading-lg text-white mb-6">
            Elegant Rooms for <span className="text-gradient-gold">Every Need</span>
          </h2>
          <p className="subheading max-w-3xl mx-auto">
            Choose from our thoughtfully designed accommodations, each crafted to provide comfort and tranquility for your stay in the holy city.
          </p>
        </motion.div>

        {/* Rooms Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {rooms.map((room, index) => (
            <motion.div
              key={room.id}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.15 * index }}
              className={`group ${room.featured ? 'lg:-mt-4 lg:mb-4' : ''}`}
            >
              <div className={`luxury-card !p-0 overflow-hidden h-full flex flex-col ${room.featured ? 'border-gold-500/30' : ''}`}>
                {/* Image */}
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={room.image}
                    alt={room.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-luxury-darker via-transparent to-transparent" />

                  {/* Featured Badge */}
                  {room.featured && (
                    <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-gold-500 text-luxury-darker text-sm font-semibold">
                      Most Popular
                    </div>
                  )}

                  {/* Price Tag */}
                  <div className="absolute bottom-4 right-4 glass-gold rounded-xl px-4 py-2">
                    <p className="text-gold-400 text-xs">Starting From</p>
                    <p className="text-white font-serif text-2xl font-bold">
                      ₹{room.price.toLocaleString()}
                      <span className="text-sm font-normal text-gray-400">/Night</span>
                    </p>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="heading-md text-white">{room.name}</h3>
                    <div className="flex items-center gap-4 text-sm text-gray-400">
                      <span>{room.size}</span>
                      <span>{room.occupancy}</span>
                    </div>
                  </div>

                  <p className="text-gray-400 mb-6 flex-1">{room.description}</p>

                  {/* Features */}
                  <div className="grid grid-cols-4 gap-3 mb-6">
                    {room.features.map((feature, i) => (
                      <div key={i} className="flex flex-col items-center text-center group/item">
                        <div className="w-10 h-10 rounded-lg glass flex items-center justify-center mb-2 group-hover/item:bg-gold-500/20 transition-colors">
                          <feature.icon className="w-5 h-5 text-gold-400" />
                        </div>
                        <span className="text-xs text-gray-500">{feature.label}</span>
                      </div>
                    ))}
                  </div>

                  {/* CTA */}
                  <a
                    href="#contact"
                    className="btn-gold w-full text-center flex items-center justify-center gap-2 group/btn"
                  >
                    <Phone className="w-4 h-4" />
                    Book Now
                    <ChevronRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center text-gray-500 mt-12"
        >
          All rooms include complimentary WiFi, air conditioning, and daily housekeeping. Prices may vary during peak seasons.
        </motion.p>
      </div>
    </section>
  );
}
