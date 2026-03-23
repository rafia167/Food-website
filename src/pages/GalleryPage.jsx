import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { SlideUp } from '../components/Hero';
import { IoClose } from 'react-icons/io5';

const galleryImages = [
  // People / Guests
  { id: 1, src: 'https://plus.unsplash.com/premium_photo-1679434137922-b1f36a087936?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8cGVvcGxlJTIwZWF0aW5nJTIwaW4lMjBhJTIwcmVzdHVyYW50fGVufDB8fDB8fHww', category: 'people' },
  { id: 2, src: 'https://plus.unsplash.com/premium_photo-1738814198409-a8e01d7f89f5?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzN8fHBlb3BsZSUyMGVhdGluZyUyMGluJTIwYSUyMHJlc3R1cmFudHxlbnwwfHwwfHx8MA%3D%3D', category: 'people' },
  { id: 3, src: 'https://images.unsplash.com/photo-1499186024912-c374ac2e9cb2?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDN8fHBlb3BsZSUyMGVhdGluZyUyMGluJTIwYSUyMHJlc3R1cmFudHxlbnwwfHwwfHx8MA%3D%3D', category: 'people' },
  { id: 4, src: 'https://media.istockphoto.com/id/2223221035/photo/couple-dining-at-an-authentic-bangkok-street-food-stall.jpg?s=612x612&w=0&k=20&c=_-h-lrsRkDrWE5DVCaLXbJcFXejroINY58JolXiF5Z4=', category: 'people' },
  { id: 5, src: 'https://media.istockphoto.com/id/2195857475/photo/business-dinner.jpg?s=612x612&w=0&k=20&c=todJpeFSPY9y9QVxErjWx62OPsacQ0s2_dk2XWedpqY=', category: 'people' },
  { id: 6, src: 'https://plus.unsplash.com/premium_photo-1680303989502-39666f0353da?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8ODh8fHBlb3BsZSUyMGVhdGluZyUyMGluJTIwYSUyMHJlc3R1cmFudHxlbnwwfHwwfHx8MA%3D%3D', category: 'people' },

  // Food
  { id: 7, src: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80', category: 'food' },
  { id: 8, src: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=800&q=80', category: 'food' },
  { id: 9, src: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=800&q=80', category: 'food' },
  { id: 10, src: 'https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?w=800&q=80', category: 'food' },
  { id: 11, src: 'https://images.unsplash.com/photo-1498654896293-37aacf113fd9?w=800&q=80', category: 'food' },
  { id: 12, src: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&q=80', category: 'food' },

  // Dining
  { id: 13, src: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80', category: 'dining' },
  { id: 14, src: 'https://images.unsplash.com/photo-1559329007-40df8a9345d8?w=800&q=80', category: 'dining' },
  { id: 15, src: 'https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?w=800&q=80', category: 'dining' },
  { id: 16, src: 'https://images.unsplash.com/photo-1600891964599-f61ba0e24092?w=800&q=80', category: 'dining' },
  { id: 17, src: 'https://images.unsplash.com/photo-1544148103-0773bf10d330?w=800&q=80', category: 'dining' },
  { id: 18, src: 'https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=800&q=80', category: 'dining' },

  // Restaurant
  { id: 19, src: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80', category: 'restaurant' },
  { id: 20, src: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&q=80', category: 'restaurant' },
  { id: 21, src: 'https://images.unsplash.com/photo-1590846406792-0adc7f938f1d?w=800&q=80', category: 'restaurant' },
  { id: 22, src: 'https://images.unsplash.com/photo-1537047902294-62a40c20a6ae?w=800&q=80', category: 'restaurant' },
  { id: 23, src: 'https://images.unsplash.com/photo-1572715376701-98568319fd0b?w=800&q=80', category: 'restaurant' },
  { id: 24, src: 'https://images.unsplash.com/photo-1463797221720-6b07e6426c24?w=800&q=80', category: 'restaurant' },
];

const filters = [
  { id: 'all', label: 'All Photos' },
  { id: 'people', label: 'Our Guests' },
  { id: 'food', label: 'Our Food' },
  { id: 'dining', label: 'Dining' },
  { id: 'restaurant', label: 'Restaurant' },
];

const GalleryPage = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedImg, setSelectedImg] = useState(null);
  const [visibleCount, setVisibleCount] = useState(12);

  const filtered = activeFilter === 'all'
    ? galleryImages
    : galleryImages.filter(img => img.category === activeFilter);

  const visible = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;

  const handleFilter = (id) => {
    setActiveFilter(id);
    setVisibleCount(12);
  };

  return (
    <div className="overflow-x-hidden bg-white2 text-dark min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden py-20">
        <motion.div
          initial={{ opacity: 0, rotate: 60, x: 200, y: 100 }}
          animate={{ opacity: 1, rotate: 40, x: 0, y: 0 }}
          className="w-[1200px] h-[1200px] rounded-3xl bg-lightYellow absolute top-[-40%] left-[60%] z-0"
        />
        <div className="container relative z-10 text-center">
          <motion.p
            variants={SlideUp(0.2)} initial="hidden" animate="show"
            className="text-darkGreen font-semibold tracking-[0.3em] text-sm mb-3"
          >
            ✦ ✦ ✦
          </motion.p>
          <p className="text-dark/10 font-league uppercase text-7xl md:text-9xl select-none pointer-events-none leading-none hidden md:block">
            GALLERY
          </p>
          <motion.h1
            variants={SlideUp(0.4)} initial="hidden" animate="show"
            className="text-5xl md:text-8xl font-league font-bold uppercase md:-mt-14 relative z-10"
          >
            <span className="text-outline text-transparent">Image </span>
            <span>Gallery</span>
          </motion.h1>
          <motion.div
            variants={SlideUp(0.5)} initial="hidden" animate="show"
            className="flex items-center justify-center gap-2 mt-4 text-sm text-dark/50"
          >
            <Link to="/" className="hover:text-darkGreen transition-colors">Home</Link>
            <span>/</span>
            <Link to="/about" className="hover:text-darkGreen transition-colors">About</Link>
            <span>/</span>
            <span className="text-darkGreen">Gallery</span>
          </motion.div>
        </div>
      </section>

      {/* Filter Buttons */}
      <section className="container pb-8 mt-10 mb-5">
        <motion.div
          variants={SlideUp(0.3)} initial="hidden" whileInView="show" viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-3"
        >
          {filters.map(f => (
            <motion.button
              key={f.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleFilter(f.id)}
              className={`px-6 py-2 rounded-full font-semibold text-sm transition-all duration-300 ${
                activeFilter === f.id
                  ? 'bg-darkGreen text-white shadow-lg'
                  : 'bg-white/70 text-dark hover:bg-lightYellow'
              }`}
            >
              {f.label}
            </motion.button>
          ))}
        </motion.div>
      </section>

      {/* Gallery Grid */}
      <section className="container pb-24">
        <motion.div
          layout
          className="grid grid-cols-2 md:grid-cols-3 gap-4"
        >
          <AnimatePresence>
            {visible.map((img) => (
              <motion.div
                key={img.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
                whileHover={{ scale: 1.02, zIndex: 10 }}
                onClick={() => setSelectedImg(img.src)}
                className="group relative overflow-hidden rounded-2xl shadow-lg cursor-pointer h-56 md:h-64"
              >
                <img
                  src={img.src}
                  alt={`gallery-${img.id}`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-dark/0 group-hover:bg-dark/30 transition-all duration-300 flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 transition-all duration-300 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border-2 border-white">
                    <span className="text-white text-2xl font-light">+</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Load More */}
        {hasMore && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setVisibleCount(prev => prev + 6)}
              className="btn-primary px-12"
            >
              Load More
            </motion.button>
          </motion.div>
        )}
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImg(null)}
            className="fixed inset-0 bg-dark/90 z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.7, opacity: 0 }}
              transition={{ type: 'spring', bounce: 0.3 }}
              onClick={e => e.stopPropagation()}
              className="relative max-w-4xl w-full"
            >
              <img
                src={selectedImg}
                alt="preview"
                className="w-full h-full object-contain rounded-2xl shadow-2xl max-h-[85vh]"
              />
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setSelectedImg(null)}
                className="absolute top-3 right-3 w-10 h-10 bg-dark/60 hover:bg-darkGreen text-white rounded-full flex items-center justify-center transition-colors duration-200"
              >
                <IoClose size={20} />
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
};

export default GalleryPage;