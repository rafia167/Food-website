import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { SlideUp } from '../components/Hero';

const NotFoundPage = () => {
  return (
    <div className="overflow-x-hidden bg-white2 text-dark min-h-screen">
      <Navbar />

      <section className="relative overflow-hidden py-20 min-h-[80vh] flex items-center">
        {/* Background decoration */}
        <motion.div
          initial={{ opacity: 0, rotate: 60, x: 200, y: 100 }}
          animate={{ opacity: 1, rotate: 40, x: 0, y: 0 }}
          className="w-[1200px] h-[1200px] rounded-3xl bg-lightYellow absolute top-[-40%] left-[60%] z-0"
        />

        <div className="container relative z-10 text-center">

          {/* 404 watermark */}
          <p className="text-dark/10 font-league uppercase text-[120px] md:text-[200px] select-none pointer-events-none leading-none hidden md:block">
            404
          </p>

          {/* Main content */}
          <motion.div
            variants={SlideUp(0.3)}
            initial="hidden"
            animate="show"
            className="md:-mt-24 relative z-10 space-y-6"
          >
            <motion.p
              variants={SlideUp(0.2)}
              initial="hidden"
              animate="show"
              className="text-darkGreen font-semibold tracking-[0.3em] text-sm"
            >
              ✦ ✦ ✦
            </motion.p>

            <motion.h1
              variants={SlideUp(0.4)}
              initial="hidden"
              animate="show"
              className="text-5xl md:text-7xl font-league font-bold uppercase"
            >
              <span className="text-outline text-transparent">Oops! </span>
              <span>Page Not Found</span>
            </motion.h1>

            <motion.p
              variants={SlideUp(0.6)}
              initial="hidden"
              animate="show"
              className="text-dark/60 max-w-lg mx-auto leading-relaxed text-lg"
            >
              Looks like this page took a wrong turn in the kitchen! 🍽️
              The page you are looking for does not exist or has been moved.
            </motion.p>

            {/* Emoji plate */}
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.5, type: 'spring', bounce: 0.5, duration: 0.8 }}
              className="text-7xl md:text-8xl my-6"
            >
              🍽️
            </motion.div>

            {/* Buttons */}
            <motion.div
              variants={SlideUp(0.8)}
              initial="hidden"
              animate="show"
              className="flex flex-wrap items-center justify-center gap-4"
            >
              <Link to="/">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="btn-primary px-10 text-base"
                >
                  Back to Home
                </motion.button>
              </Link>
              <Link to="/menu">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-10 py-3 rounded-full border-2 border-darkGreen text-darkGreen font-semibold hover:bg-darkGreen hover:text-white transition-all duration-300"
                >
                  Browse Menu
                </motion.button>
              </Link>
            </motion.div>

          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default NotFoundPage;