import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { SlideUp } from '../components/Hero';
import { containerVariant } from '../components/FoodCard';
import { FaStar } from 'react-icons/fa';

const allTestimonials = [
  {
    id: 1,
    name: 'Theresa Webb',
    role: 'Happy Guest',
    img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&q=80',
    rating: 5,
    title: 'Exceptional Dining Experience!',
    review: 'Absolutely incredible food and service! Every dish was perfectly prepared with the freshest ingredients. The ambiance was warm and inviting, making our evening truly special. Will definitely be coming back again and again!',
  },
  {
    id: 2,
    name: 'Leslie Alexander',
    role: 'Happy Guest',
    img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&q=80',
    rating: 5,
    title: 'Delicious & Memorable!',
    review: 'From the moment we walked in, we were treated like royalty. The food was absolutely divine — every bite was a burst of flavor. The chocolate cake was out of this world! Highly recommend to everyone.',
  },
  {
    id: 3,
    name: 'Ava Miller',
    role: 'Happy Guest',
    img: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=80&q=80',
    rating: 5,
    title: 'Dining Perfection, Every Time!',
    review: 'I have dined here multiple times and the quality never disappoints. The chefs truly put their heart into every dish. The grilled steak was cooked to perfection and the service was impeccable throughout.',
  },
  {
    id: 4,
    name: 'Charlotte Davis',
    role: 'Happy Guest',
    img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=80&q=80',
    rating: 5,
    title: 'Unforgettable Flavors!',
    review: 'The flavors here are unlike anything I have ever tasted. Each dish tells a beautiful story of tradition and passion. The biryani was phenomenal — perfectly spiced and aromatic. A true culinary masterpiece!',
  },
  {
    id: 5,
    name: 'Amelia Taylor',
    role: 'Happy Guest',
    img: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=80&q=80',
    rating: 5,
    title: 'Amazing Taste!',
    review: 'Wonderful experience from start to finish! The staff was incredibly warm and attentive. The food arrived hot and fresh, presented beautifully. The mango pancakes were heavenly — soft, fluffy, and bursting with flavor.',
  },
  {
    id: 6,
    name: 'Mia Anderson',
    role: 'Happy Guest',
    img: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=80&q=80',
    rating: 5,
    title: 'So Delicious!',
    review: 'This place has become our family favorite! The kids love the desserts and we adults cannot get enough of the main dishes. Everything is fresh, flavorful, and made with so much care. Absolutely outstanding!',
  },
  {
    id: 7,
    name: 'Evelyn Thomas',
    role: 'Happy Guest',
    img: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=80&q=80',
    rating: 5,
    title: 'Food Was Amazing!',
    review: 'I ordered the grilled chicken platter and it was simply extraordinary. Juicy, perfectly seasoned, and served with the most amazing sides. The delivery was also super fast. Will be ordering again very soon!',
  },
  {
    id: 8,
    name: 'Harper Martinez',
    role: 'Happy Guest',
    img: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=80&q=80',
    rating: 5,
    title: 'Perfect Taste!',
    review: 'Simply the best restaurant in town! The attention to detail in every dish is remarkable. From the presentation to the last bite, everything exceeded our expectations. The lamb shanks were fall-off-the-bone tender!',
  },
  {
    id: 9,
    name: 'Sofia Johnson',
    role: 'Happy Guest',
    img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&q=80',
    rating: 5,
    title: 'Absolutely Loved It!',
    review: 'A hidden gem that deserves all the recognition it gets! The vegan salad was fresh and vibrant, packed with nutrients and flavor. Even my non-vegan friends were impressed. The staff made us feel so welcome.',
  },
  {
    id: 10,
    name: 'Isabella Brown',
    role: 'Happy Guest',
    img: 'https://images.unsplash.com/photo-1502685104226-ee32379fefbe?w=80&q=80',
    rating: 5,
    title: 'Best Food in Town!',
    review: 'Every single visit has been a wonderful experience. The quality is consistently outstanding and the prices are very reasonable for what you get. The roasted salmon melted in my mouth. Cannot recommend enough!',
  },
];

const INITIAL_COUNT = 6;

const StarRating = ({ rating }) => (
  <div className="flex gap-1">
    {[...Array(5)].map((_, i) => (
      <FaStar key={i} size={14} className={i < rating ? 'text-yellow-400' : 'text-dark/20'} />
    ))}
    <span className="text-xs font-bold text-dark/60 ml-1">{rating}.0</span>
  </div>
);

const TestimonialsPage = () => {
  const [visibleCount, setVisibleCount] = useState(INITIAL_COUNT);
  const visible = allTestimonials.slice(0, visibleCount);
  const hasMore = visibleCount < allTestimonials.length;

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
          <p className="text-dark/10 font-league uppercase text-6xl md:text-8xl select-none pointer-events-none leading-none hidden md:block">
            TESTIMONIALS
          </p>
          <motion.h1
            variants={SlideUp(0.4)} initial="hidden" animate="show"
            className="text-5xl md:text-8xl font-league font-bold uppercase md:-mt-14 relative z-10"
          >
            <span className="text-outline text-transparent">Testimonials </span>
            <span>From Our</span>
          </motion.h1>
          <motion.h2
            variants={SlideUp(0.5)} initial="hidden" animate="show"
            className="text-3xl md:text-5xl font-league font-bold text-darkGreen mt-1"
          >
            Valued Guests
          </motion.h2>
          
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="container py-12 pb-24">
        <motion.div
          variants={containerVariant}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.05 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          <AnimatePresence>
            {visible.map((t) => (
              <motion.div
                key={t.id}
                variants={{
                  hidden: { y: 40, opacity: 0, scale: 0.97 },
                  show: { y: 0, opacity: 1, scale: 1, transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] } }
                }}
                initial="hidden"
                animate="show"
                exit={{ opacity: 0, y: 20 }}
                whileHover={{ y: -4, boxShadow: '0 20px 40px rgba(0,0,0,0.08)' }}
                className="bg-white/70 rounded-2xl p-6 shadow-lg transition-all duration-300"
              >
                {/* Stars + Title */}
                <StarRating rating={t.rating} />
                <h4 className="font-league font-bold text-lg mt-3 mb-2">{t.title}</h4>
                <p className="text-dark/60 text-sm leading-relaxed">{t.review}</p>

                {/* Divider */}
                <div className="h-px bg-lightYellow mt-5 mb-4" />

                {/* Author */}
                <div className="flex items-center gap-3">
                  <img
                    src={t.img}
                    alt={t.name}
                    className="w-11 h-11 rounded-full object-cover border-2 border-lightYellow"
                  />
                  <div>
                    <p className="font-bold text-sm">{t.name}</p>
                    <p className="text-darkGreen text-xs">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Load More Button */}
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
              onClick={() => setVisibleCount(prev => prev + 4)}
              className="btn-primary px-12"
            >
              Load More
            </motion.button>
          </motion.div>
        )}
      </section>

      <Footer />
    </div>
  );
};

export default TestimonialsPage;