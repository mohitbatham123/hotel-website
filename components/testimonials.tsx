'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Star, Quote, ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';

const testimonials = [
  {
    name: 'Verified Guest',
    location: 'Delhi',
    rating: 5,
    text: 'Wonderful experience! The rooms were spotlessly clean and the staff was incredibly helpful. Perfect location near Ram Mandir. Highly recommended for pilgrims.',
    date: 'Recent Stay',
  },
  {
    name: 'Verified Guest',
    location: 'Mumbai',
    rating: 5,
    text: 'Exceptional value for money. The AC rooms were comfortable, and the proximity to all major temples made our pilgrimage so convenient. Will definitely stay again.',
    date: 'Recent Stay',
  },
  {
    name: 'Verified Guest',
    location: 'Lucknow',
    rating: 5,
    text: 'Very clean and well-maintained property. The family room was spacious and perfect for our group. Excellent hospitality and great location.',
    date: 'Recent Stay',
  },
  {
    name: 'Verified Guest',
    location: 'Varanasi',
    rating: 4,
    text: 'Good budget hotel with all basic amenities. The staff was courteous and helpful. Walking distance to Ram Janmabhoomi was a big plus.',
    date: 'Recent Stay',
  },
  {
    name: 'Verified Guest',
    location: 'Patna',
    rating: 5,
    text: 'Clean rooms, good service, and excellent location. The hotel staff went out of their way to make our stay comfortable. Worth every rupee.',
    date: 'Recent Stay',
  },
  {
    name: 'Verified Guest',
    location: 'Kanpur',
    rating: 5,
    text: 'A great find in Ayodhya! The room was spacious, clean, and had all the amenities we needed. Perfect for families visiting the holy city.',
    date: 'Recent Stay',
  },
];

export default function Testimonials() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [activeSlide, setActiveSlide] = useState(0);

  const nextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setActiveSlide((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section id="testimonials" className="section-padding bg-luxury-darker relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-luxury-pattern" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gold-500/5 rounded-full blur-3xl" />

      <div className="container-luxury relative z-10" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-gold-400 text-sm uppercase tracking-[0.2em] mb-4">Testimonials</p>
          <h2 className="heading-lg text-white mb-6">
            What Our <span className="text-gradient-gold">Guests Say</span>
          </h2>
          <p className="subheading max-w-3xl mx-auto">
            Real experiences from guests who chose Shri Hari Lodge for their stay in Ayodhya
          </p>
        </motion.div>

        {/* Testimonials Grid - Desktop */}
        <div className="hidden lg:grid grid-cols-3 gap-6">
          {testimonials.slice(0, 3).map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 * index }}
              className="luxury-card"
            >
              <Quote className="w-8 h-8 text-gold-500/30 mb-4" />
              <p className="text-gray-300 leading-relaxed mb-6">{testimonial.text}</p>

              <div className="flex items-center gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-gold-400 text-gold-400" />
                ))}
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gold-500 to-gold-600 flex items-center justify-center">
                  <span className="text-luxury-darker font-semibold text-sm">
                    {testimonial.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <p className="text-white font-medium text-sm">{testimonial.name}</p>
                  <p className="text-gray-500 text-xs">{testimonial.location}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Testimonials Slider - Mobile/Tablet */}
        <div className="lg:hidden relative">
          <motion.div
            key={activeSlide}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="luxury-card max-w-lg mx-auto"
          >
            <Quote className="w-8 h-8 text-gold-500/30 mb-4" />
            <p className="text-gray-300 leading-relaxed mb-6">{testimonials[activeSlide].text}</p>

            <div className="flex items-center gap-1 mb-4">
              {[...Array(testimonials[activeSlide].rating)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-gold-400 text-gold-400" />
              ))}
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gold-500 to-gold-600 flex items-center justify-center">
                <span className="text-luxury-darker font-semibold text-sm">
                  {testimonials[activeSlide].name.charAt(0)}
                </span>
              </div>
              <div>
                <p className="text-white font-medium text-sm">{testimonials[activeSlide].name}</p>
                <p className="text-gray-500 text-xs">{testimonials[activeSlide].location}</p>
              </div>
            </div>
          </motion.div>

          {/* Slider Controls */}
          <div className="flex items-center justify-center gap-4 mt-6">
            <button
              onClick={prevSlide}
              className="w-10 h-10 rounded-full glass flex items-center justify-center text-gray-400 hover:text-gold-400 transition-colors"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveSlide(index)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    index === activeSlide ? 'w-6 bg-gold-400' : 'bg-gray-600'
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>
            <button
              onClick={nextSlide}
              className="w-10 h-10 rounded-full glass flex items-center justify-center text-gray-400 hover:text-gold-400 transition-colors"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Google Reviews Link */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <a
            href="https://www.google.com/search?q=shri+hari+lodge+ayodhya"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-gold-400 hover:text-gold-300 transition-colors"
          >
            <span>View more reviews on Google</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
