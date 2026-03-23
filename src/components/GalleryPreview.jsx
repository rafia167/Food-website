import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { SlideUp } from './Hero';
import { containerVariant } from './FoodCard';

const previewImages = [
  'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80',
  'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=80',
  'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&q=80',
  'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&q=80',
];

const GalleryPreview = () => {
  return (
    <section className="container py-16 md:py-24">

      {/* Heading */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-14 place-items-center">

        {/* Left — Image Grid */}
        <motion.div
          variants={containerVariant}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-2 gap-4 w-full"
        >
          {previewImages.map((img, i) => (
            <motion.div
              key={i}
              variants={{
                hidden: { opacity: 0, y: 40, scale: 0.95 },
                show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] } }
              }}
              whileHover={{ scale: 1.04, zIndex: 10 }}
              className="group relative overflow-hidden rounded-2xl shadow-xl h-44 md:h-52 cursor-pointer"
            >
              <img
                src={img}
                alt={`gallery-${i}`}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-dark/0 group-hover:bg-dark/25 transition-all duration-300" />
            </motion.div>
          ))}
        </motion.div>

        {/* Right — Text */}
        <div className="space-y-6 lg:max-w-[400px]">
          <motion.p
            variants={SlideUp(0.2)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="text-darkGreen font-semibold tracking-[0.3em] text-sm"
          >
            ✦ ✦ ✦
          </motion.p>

          <div className="relative">
            <p className="hidden md:block text-dark/10 font-league uppercase text-6xl lg:text-8xl select-none pointer-events-none leading-none">
              GALLERY
            </p>
            <motion.div
              variants={SlideUp(0.3)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="md:absolute md:inset-0 flex flex-col justify-center"
            >
              <p className="text-darkGreen font-semibold uppercase tracking-widest text-sm mb-1">
                Photo Gallery
              </p>
              <h2 className="text-3xl md:text-5xl font-league font-bold leading-tight">
                A Glimpse of <span className="text-darkGreen">Our World</span>
              </h2>
            </motion.div>
          </div>

          <motion.p
            variants={SlideUp(0.5)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="text-dark/60 leading-relaxed"
          >
            Step inside our restaurant and experience the warmth, elegance, and passion
            that goes into every corner of our space — from the kitchen to your table.
          </motion.p>

          <motion.div
            variants={SlideUp(0.7)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            <Link to="/gallery">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary px-10 text-base"
              >
                View Full Gallery
              </motion.button>
            </Link>
          </motion.div>
        </div>

      </div>
    </section>
  );
};

export default GalleryPreview;