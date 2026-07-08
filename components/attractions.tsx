'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { MapPin, Clock, Navigation } from 'lucide-react';

const attractions = [
  {
    name: 'Shri Ram Janmabhoomi Temple',
    image: '/image/tara-mae-miller.jpg',
    description: 'The sacred birthplace of Lord Ram, now home to a magnificent temple. A must-visit for every pilgrim visiting Ayodhya.',
    distance: 'Walking distance',
    time: '5-10 min walk',
  },
  {
    name: 'Hanuman Garhi',
    image: '/image/rishu-bhosal.jpg',
    description: 'A historic temple dedicated to Lord Hanuman, featuring intricate architecture and spiritual significance.',
    distance: '1.5 km',
    time: '10 min drive',
  },
  {
    name: 'Kanak Bhawan',
    image: '/image/kanak.webp',
    description: 'A beautiful temple known for its golden spires and deities of Lord Ram and Sita adorned in royal attire.',
    distance: '2 km',
    time: '12 min drive',
  },
  {
    name: 'Saryu River',
    image: '/image/ayush-srivastav.jpg',
    description: 'The holy river where pilgrims gather for sacred baths and evening aarti ceremonies.',
    distance: '3 km',
    time: '15 min drive',
  },
  {
    name: 'Ayodhya Railway Station',
    image: '/image/Railway.jfif',
    description: 'Well-connected railway station making Ayodhya easily accessible from major cities across India.',
    distance: '2.5 km',
    time: '10 min drive',
  },
];

export default function Attractions() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="attractions" className="section-padding bg-luxury-darker relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-luxury-pattern" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-gold-500/5 rounded-full blur-3xl" />

      <div className="container-luxury relative z-10" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-gold-400 text-sm uppercase tracking-[0.2em] mb-4">Nearby Attractions</p>
          <h2 className="heading-lg text-white mb-6">
            Explore Sacred <span className="text-gradient-gold">Ayodhya</span>
          </h2>
          <p className="subheading max-w-3xl mx-auto">
            Conveniently located near major pilgrimage sites, making Shri Hari Lodge your perfect base for spiritual exploration.
          </p>
        </motion.div>

        {/* Attractions Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {attractions.map((attraction, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * index }}
              className="group"
            >
              <div className="luxury-card !p-0 overflow-hidden h-full">
                {/* Image */}
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={attraction.image}
                    alt={attraction.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-luxury-darker via-transparent to-transparent" />

                  {/* Distance Badge */}
                  <div className="absolute top-4 right-4 glass rounded-lg px-3 py-1.5 flex items-center gap-1.5">
                    <Navigation className="w-3.5 h-3.5 text-gold-400" />
                    <span className="text-white text-sm">{attraction.distance}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="heading-md text-white mb-3">{attraction.name}</h3>
                  <p className="text-gray-400 text-sm mb-4 leading-relaxed">{attraction.description}</p>

                  <div className="flex items-center gap-4 text-sm">
                    <div className="flex items-center gap-2 text-gold-400">
                      <MapPin className="w-4 h-4" />
                      <span>{attraction.distance}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-500">
                      <Clock className="w-4 h-4" />
                      <span>{attraction.time}</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Location Highlight */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 glass-gold rounded-2xl p-6 md:p-8 text-center"
        >
          <p className="text-lg text-white font-medium mb-2">
            Perfectly Positioned Near Ram Mandir
          </p>
          <p className="text-gray-400">
            Shri Hari Lodge offers the most convenient location for pilgrims visiting the Shri Ram Janmabhoomi Temple, just a short walk away.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
