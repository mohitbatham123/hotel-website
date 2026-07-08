'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Heart, Sparkles, MapPin, Users, Shield, Star } from 'lucide-react';

const features = [
  {
    icon: Heart,
    title: 'Warm Hospitality',
    description: 'Experience personalized care and attention from our dedicated team, ensuring your stay feels like home.',
  },
  {
    icon: Sparkles,
    title: 'Immaculate Cleanliness',
    description: 'We maintain the highest standards of hygiene with thoroughly sanitized rooms and common areas.',
  },
  {
    icon: MapPin,
    title: 'Prime Location',
    description: 'Strategically situated near Shri Ram Janmabhoomi Temple, making your pilgrimage convenient and peaceful.',
  },
  {
    icon: Users,
    title: 'Family Friendly',
    description: 'Spacious accommodations designed to keep families together in comfort and harmony.',
  },
  {
    icon: Shield,
    title: 'Safe & Secure',
    description: '24/7 security and dedicated staff ensure a safe environment for all our guests.',
  },
  {
    icon: Star,
    title: 'Affordable Luxury',
    description: 'Premium amenities at budget-friendly prices, because comfort should be accessible to all.',
  },
];

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="about" className="section-padding bg-luxury-dark relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-luxury-pattern" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-gold-500/5 rounded-full blur-3xl" />

      <div className="container-luxury relative z-10" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-gold-400 text-sm uppercase tracking-[0.2em] mb-4">About Us</p>
          <h2 className="heading-lg text-white mb-6">
            Your Comfort, Our <span className="text-gradient-gold">Priority</span>
          </h2>
          <p className="subheading max-w-3xl mx-auto">
            Nestled in the holy city of Ayodhya, Shri Hari Lodge welcomes pilgrims, tourists, and families with clean rooms, professional service, and a peaceful atmosphere designed for a memorable stay.
          </p>
        </motion.div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-20">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden">
              <img
                src="/image/1_(10).jpeg"
                alt="Shri Hari Lodge Interior"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-luxury-dark/60 to-transparent" />
            </div>
            {/* Floating Card */}
            <div className="absolute -bottom-6 -right-6 md:right-8 glass-gold rounded-2xl p-6 max-w-[280px]">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center">
                  <Star className="w-6 h-6 text-luxury-darker" />
                </div>
                <div>
                  <p className="text-white font-semibold">Trusted Stay</p>
                  <p className="text-gold-300 text-sm">Since serving guests</p>
                </div>
              </div>
              <p className="text-gray-300 text-sm">
                Clean rooms, great location, and warm hospitality
              </p>
            </div>
          </motion.div>

          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <h3 className="heading-md text-white mb-6">
              Experience True Hospitality at Ayodhya&apos;s Premier Budget Hotel
            </h3>
            <div className="space-y-4 text-gray-400 leading-relaxed">
              <p>
                Shri Hari Lodge is a trusted name in Ayodhya&apos;s hospitality landscape, offering comfortable accommodation for pilgrims, tourists, couples, and families visiting the sacred city. Our lodge combines modern amenities with traditional warmth to create an unforgettable experience.
              </p>
              <p>
                Located in the heart of Tulsi Nagar, we are just a short distance from the revered Shri Ram Janmabhoomi Temple, making us the ideal choice for devotees seeking convenient access to the holy shrine. Our proximity to other significant sites like Hanuman Garhi and Saryu River adds to the convenience.
              </p>
              <p>
                Every room at Shri Hari Lodge is designed with your comfort in mind. From air-conditioned spaces to clean linen, modern bathrooms to complimentary WiFi, we ensure that your stay is nothing short of exceptional. Our dedicated staff is committed to maintaining the highest standards of cleanliness and service.
              </p>
            </div>

            {/* Quick Highlights */}
            <div className="grid grid-cols-2 gap-4 mt-8">
              {[
                { label: 'AC Rooms', value: 'Climate Controlled' },
                { label: 'Free WiFi', value: 'High-Speed' },
                { label: 'Parking', value: 'On-Site Available' },
                { label: 'Location', value: 'Near Ram Mandir' },
              ].map((item, index) => (
                <div key={index} className="glass rounded-xl p-4">
                  <p className="text-gold-400 text-sm">{item.label}</p>
                  <p className="text-white font-medium">{item.value}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * index }}
              className="luxury-card group"
            >
              <div className="w-14 h-14 rounded-2xl glass-gold flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                <feature.icon className="w-7 h-7 text-gold-400" />
              </div>
              <h4 className="text-xl font-semibold text-white mb-3">{feature.title}</h4>
              <p className="text-gray-400 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
