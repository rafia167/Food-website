import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { SlideUp } from '../components/Hero';
import { allDishes } from '../data/foodData';
import { useCart } from '../context/CartContext';
import { IoCartOutline, IoAddOutline, IoRemoveOutline, IoTimeOutline, IoFlameOutline, IoPeopleOutline } from 'react-icons/io5';

const DishDetailPage = () => {
  const { id } = useParams();
  const dish = allDishes.find(d => d.id === id);
  const { cartItems, addToCart, updateQuantity } = useCart();
  const cartItem = cartItems.find(i => i.id === dish?.id);
  const qty = cartItem ? cartItem.quantity : 0;

  if (!dish) return (
    <div className="min-h-screen flex items-center justify-center bg-white2">
      <div className="text-center">
        <h2 className="text-3xl font-league font-bold mb-4">Dish Not Found</h2>
        <Link to="/menu" className="btn-primary">Back to Menu</Link>
      </div>
    </div>
  );

  // Related dishes — same category, exclude current
  const related = allDishes.filter(d => d.category === dish.category && d.id !== dish.id).slice(0, 3);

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
            {dish.category === 'sweet' ? 'SWEET DISH' : 'MAIN DISH'}
          </p>
          <motion.h1
            variants={SlideUp(0.4)} initial="hidden" animate="show"
            className="text-5xl md:text-8xl font-league font-bold uppercase md:-mt-14 relative z-10"
          >
            <span className="text-outline text-transparent">{dish.name.split(' ')[0]} </span>
            <span>{dish.name.split(' ').slice(1).join(' ')}</span>
          </motion.h1>
          <motion.p
            variants={SlideUp(0.5)} initial="hidden" animate="show"
            className="text-dark/50 mt-4 text-sm capitalize"
          >
            {dish.category === 'sweet' ? 'Sweet Dish' : 'Main Dish'} · {dish.price}
          </motion.p>
        </div>
      </section>

      {/* Detail Section — Banner style */}
      <section className="container py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-14 place-items-center">

          {/* Left — Image like Banner component */}
         {/* Left — Image */}
<div className="relative flex items-center justify-center">
  <motion.div
    initial={{ opacity: 0 }}
    whileInView={{ opacity: 1 }}
    transition={{ duration: 0.6, delay: 0.3 }}
    className="h-[320px] w-[320px] md:h-[400px] md:w-[400px] bg-lightYellow rounded-full"
  />
  <motion.img
    initial={{ opacity: 0, x: -100, y: 100 }}
    whileInView={{ opacity: 1, x: 0, y: 0 }}
    whileHover={{ scale: 1.2, rotate: 15 }}
    transition={{ duration: 0.8, delay: 0.3, scale: { duration: 0.5 } }}
    src={dish.img}
    alt={dish.name}
    className="absolute w-[280px] md:w-[350px] h-[280px] md:h-[350px] rounded-full object-cover img-shadow"
  />
</div>

          {/* Right — Details */}
          <div className="space-y-6 lg:max-w-[450px]">

            <motion.div variants={SlideUp(0.3)} initial="hidden" whileInView="show" viewport={{ once: true }}>
              <span className={`text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full ${dish.category === 'sweet' ? 'bg-yellow-100 text-yellow-600' : 'bg-green-100 text-darkGreen'}`}>
                {dish.category === 'sweet' ? '🍰 Sweet Dish' : '🍽️ Main Dish'}
              </span>
            </motion.div>

            <motion.h2
              variants={SlideUp(0.4)} initial="hidden" whileInView="show" viewport={{ once: true }}
              className="text-4xl font-league font-bold uppercase"
            >
              {dish.name}
            </motion.h2>

            <motion.p
              variants={SlideUp(0.5)} initial="hidden" whileInView="show" viewport={{ once: true }}
              className="text-dark/60 leading-relaxed"
            >
              {dish.description}
            </motion.p>

            {/* Stats */}
            <motion.div
              variants={SlideUp(0.55)} initial="hidden" whileInView="show" viewport={{ once: true }}
              className="flex gap-6"
            >
              {[
                { icon: IoFlameOutline, label: 'Calories', value: dish.calories },
                { icon: IoTimeOutline, label: 'Prep Time', value: dish.prepTime },
                { icon: IoPeopleOutline, label: 'Servings', value: dish.servings },
              ].map(({ icon: Icon, label, value }, i) => (
                <div key={i} className="text-center">
                  <div className="w-10 h-10 bg-lightYellow rounded-full flex items-center justify-center mx-auto mb-1">
                    <Icon size={18} className="text-dark" />
                  </div>
                  <p className="text-xs text-dark/40">{label}</p>
                  <p className="text-sm font-bold text-dark">{value}</p>
                </div>
              ))}
            </motion.div>

            {/* Ingredients */}
            <motion.div
              variants={SlideUp(0.6)} initial="hidden" whileInView="show" viewport={{ once: true }}
            >
              <p className="text-xs font-semibold uppercase tracking-widest text-dark/40 mb-3">Ingredients</p>
              <div className="flex flex-wrap gap-2">
                {dish.ingredients.map((ing, i) => (
                  <span key={i} className="px-3 py-1 bg-white/80 shadow-sm rounded-full text-xs text-dark/70 border border-lightYellow">
                    {ing}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Price + Cart */}
            <motion.div
              variants={SlideUp(0.7)} initial="hidden" whileInView="show" viewport={{ once: true }}
              className="flex items-center gap-6 pt-2"
            >
              <p className="text-3xl font-bold text-darkGreen">{dish.price}</p>
              {qty === 0 ? (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => addToCart(dish)}
                  className="btn-primary flex items-center gap-2"
                >
                  <IoCartOutline size={20} /> Add to Cart
                </motion.button>
              ) : (
                <div className="flex items-center gap-3 bg-lightYellow rounded-full px-4 py-2">
                  <motion.button whileTap={{ scale: 0.8 }} onClick={() => updateQuantity(dish.id, qty - 1)}
                    className="h-8 w-8 bg-dark text-white rounded-full flex items-center justify-center hover:bg-darkGreen transition-colors"
                  >
                    <IoRemoveOutline size={16} />
                  </motion.button>
                  <span className="font-bold text-dark w-6 text-center">{qty}</span>
                  <motion.button whileTap={{ scale: 0.8 }} onClick={() => addToCart(dish)}
                    className="h-8 w-8 bg-darkGreen text-white rounded-full flex items-center justify-center hover:bg-dark transition-colors"
                  >
                    <IoAddOutline size={16} />
                  </motion.button>
                </div>
              )}
            </motion.div>

            <motion.div variants={SlideUp(0.8)} initial="hidden" whileInView="show" viewport={{ once: true }}>
              <Link to="/menu">
                <motion.button
                  whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                  className="px-8 py-3 rounded-full border-2 border-darkGreen text-darkGreen font-semibold hover:bg-darkGreen hover:text-white transition-all duration-300"
                >
                  ← Back to Menu
                </motion.button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Related Dishes */}
      {related.length > 0 && (
        <section className="container py-16">
          <motion.h2
            variants={SlideUp(0.2)} initial="hidden" whileInView="show" viewport={{ once: true }}
            className="text-4xl font-league font-bold uppercase text-center mb-12"
          >
            You Might <span className="text-darkGreen">Also Like</span>
          </motion.h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {related.map((item, i) => (
              <Link to={`/dish/${item.id}`} key={item.id}>
                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  whileHover={{ y: -6, boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}
                  className="group bg-white/60 shadow-xl rounded-2xl p-6 text-center cursor-pointer"
                >
                 <div className="relative flex items-center justify-center mb-4">
  <div className="w-28 h-28 bg-lightYellow rounded-full" />
  <img
    src={item.img}
    alt={item.name}
    className="absolute w-24 h-24 rounded-full object-cover group-hover:scale-110 group-hover:rotate-12 transition-all duration-500"
  />

                  </div>
                  <h3 className="font-league font-bold text-lg uppercase">{item.name}</h3>
                  <p className="text-darkGreen font-bold mt-1">{item.price}</p>
                </motion.div>
              </Link>
            ))}
          </div>
        </section>
      )}

      <Footer />
    </div>
  );
};

export default DishDetailPage;