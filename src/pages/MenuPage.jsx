import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import FoodCard from '../components/FoodCard';
import BookTable from '../components/BookTable';

import { sweetDishes, mainDishes, allDishes } from '../data/foodData';
import { SlideUp } from '../components/Hero';

const filters = [
  { id: 'all', label: 'All Dishes' },
  { id: 'main', label: 'Main Dishes' },
  { id: 'sweet', label: 'Sweet Dishes' },
];

const MenuPage = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const getFiltered = () => {
    if (activeFilter === 'main') return mainDishes;
    if (activeFilter === 'sweet') return sweetDishes;
    return allDishes;
  };

  const showMain = activeFilter === 'all' || activeFilter === 'main';
  const showSweet = activeFilter === 'all' || activeFilter === 'sweet';

  return (
    <div className="overflow-x-hidden bg-white2 text-dark min-h-screen">
      <Navbar />

     {/* Hero Banner */}
<section className="relative overflow-hidden py-16">
  <motion.div
    initial={{ opacity: 0, rotate: 60, x: 200, y: 100 }}
    animate={{ opacity: 1, rotate: 40, x: 0, y: 0 }}
    className="w-[1200px] h-[1200px] rounded-3xl bg-lightYellow absolute top-[-40%] left-[60%] z-0"
  />
  <div className="container relative z-10 text-center">

    {/* Watermark text */}
    <p className="text-dark/10 font-league uppercase text-7xl md:text-9xl select-none pointer-events-none leading-none hidden md:block">
      OUR MENU
    </p>

    <motion.h1
      variants={SlideUp(0.3)}
      initial="hidden"
      animate="show"
      className="text-5xl md:text-7xl font-league font-bold uppercase md:-mt-14 relative z-10"
    >
      Our <span className="text-outline text-transparent">Menu</span>
    </motion.h1>

    <motion.p
      variants={SlideUp(0.6)}
      initial="hidden"
      animate="show"
      className="text-center mt-4 text-dark/70 max-w-xl mx-auto"
    >
      Explore our handcrafted dishes made with the finest ingredients and served with love.
    </motion.p>

    {/* Filter Buttons */}
    <motion.div
      variants={SlideUp(0.8)}
      initial="hidden"
      animate="show"
      className="flex flex-wrap justify-center gap-4 mt-10"
    >
      {filters.map((f) => (
        <button
          key={f.id}
          onClick={() => setActiveFilter(f.id)}
          className={`px-6 py-2 rounded-full font-semibold text-sm md:text-base transition-all duration-300 ${
            activeFilter === f.id
              ? 'bg-darkGreen text-white scale-105 shadow-lg'
              : 'bg-white/70 text-dark hover:bg-lightYellow'
          }`}
        >
          {f.label}
        </button>
      ))}
    </motion.div>
  </div>
</section>

      {/* Main Dishes Section */}
      {showMain && (
        <section className="container py-10">
          <motion.h2
            variants={SlideUp(0)}
            initial="hidden"
            whileInView="show"
            className="text-3xl font-league font-bold uppercase text-darkGreen mb-8 border-l-4 border-darkGreen pl-4"
          >
            Main Dishes
          </motion.h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {mainDishes.map((item, i) => (
              <FoodCard key={item.id} item={item} delay={i * 0.1} />
            ))}
          </div>
        </section>
      )}

      {/* Sweet Dishes Section */}
      {showSweet && (
        <section className="container py-10">
          <motion.h2
            variants={SlideUp(0)}
            initial="hidden"
            whileInView="show"
            className="text-3xl font-league font-bold uppercase text-darkGreen mb-8 border-l-4 border-darkGreen pl-4"
          >
            Sweet Dishes
          </motion.h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {sweetDishes.map((item, i) => (
              <FoodCard key={item.id} item={item} delay={i * 0.1} />
            ))}
          </div>
        </section>
      )}
       <BookTable />
      <Footer />
    </div>
  );
};

export default MenuPage;
