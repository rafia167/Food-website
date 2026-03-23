import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useCart } from '../context/CartContext';
import { IoAddOutline, IoRemoveOutline, IoTrashOutline, IoCartOutline, IoCheckmarkCircleOutline } from 'react-icons/io5';
import { SlideUp } from '../components/Hero';

const CartPage = () => {
  const { cartItems, updateQuantity, removeFromCart, totalPrice } = useCart();
  const [showThankYou, setShowThankYou] = useState(false);
  const navigate = useNavigate();

  const handleAdd = (item) => {
    updateQuantity(item.id, item.quantity + 1);
  };

  return (
    <div className="overflow-x-hidden bg-white2 text-dark min-h-screen">
      <Navbar />

      {/* Thank You Popup */}
      <AnimatePresence>
        {showThankYou && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-dark/50 z-50 flex items-center justify-center p-4"
            onClick={() => setShowThankYou(false)}
          >
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.5, opacity: 0 }}
              transition={{ type: 'spring', bounce: 0.4 }}
              onClick={e => e.stopPropagation()}
              className="bg-white2 rounded-3xl p-10 text-center max-w-sm w-full shadow-2xl"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: 'spring', bounce: 0.5 }}
              >
                <IoCheckmarkCircleOutline size={80} className="text-darkGreen mx-auto" />
              </motion.div>
              <h3 className="text-3xl font-league font-bold uppercase mt-4">Thank You! 🎉</h3>
              <p className="text-dark/60 mt-3 text-sm leading-relaxed">
                Your items are in the cart! Proceed to fill in your delivery details and complete your order.
              </p>
              <div className="flex gap-3 mt-6">
                <button
                  onClick={() => setShowThankYou(false)}
                  className="flex-1 py-3 rounded-full border-2 border-darkGreen text-darkGreen font-semibold text-sm hover:bg-darkGreen hover:text-white transition-all"
                >
                  Back to Cart
                </button>
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => { setShowThankYou(false); navigate('/delivery'); }}
                  className="flex-1 btn-primary py-3 text-sm"
                >
                  Checkout →
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <section className="relative overflow-hidden py-16">
        <motion.div
          initial={{ opacity: 0, rotate: 60, x: 200, y: 100 }}
          animate={{ opacity: 1, rotate: 40, x: 0, y: 0 }}
          className="w-[1200px] h-[1200px] rounded-3xl bg-lightYellow absolute top-[-40%] left-[60%] z-0"
        />
       
          <div className="container relative z-10">
  {/* Watermark text */}
  <p className="text-dark/10 font-league uppercase text-7xl md:text-9xl select-none pointer-events-none leading-none hidden md:block text-center">
    YOUR CART
  </p>

  <motion.h1
    variants={SlideUp(0.3)}
    initial="hidden"
    animate="show"
    className="text-5xl md:text-7xl font-league font-bold uppercase text-center md:-mt-14 relative z-10 mb-12"
  >
    Your <span className="text-outline text-transparent">Cart</span>
  </motion.h1>

          {cartItems.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center justify-center py-24 text-center"
            >
              <IoCartOutline size={80} className="text-dark/20 mb-6" />
              <h3 className="text-2xl font-league font-bold text-dark/40">Your cart is empty</h3>
              <p className="text-dark/40 mt-2">Add some delicious dishes from our menu!</p>
              <Link to="/menu">
                <motion.button whileHover={{ scale: 1.05 }} className="btn-primary mt-8">Browse Menu</motion.button>
              </Link>
            </motion.div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Items List */}
              <div className="lg:col-span-2 space-y-4">
                <AnimatePresence>
                  {cartItems.map((item, i) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, x: -50 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 50, height: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className="bg-white/60 shadow-lg rounded-2xl p-4 flex items-center gap-4"
                    >
                      <img src={item.img} alt={item.name} className="w-20 h-20 object-contain img-shadow rounded-xl" />
                      <div className="flex-1 min-w-0">
                        <h4 className="font-league font-bold text-lg truncate">{item.name}</h4>
                        <p className="text-yellow-500 font-bold">{item.price}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="h-8 w-8 bg-dark text-white rounded-full flex items-center justify-center hover:bg-darkGreen transition-colors"
                        >
                          <IoRemoveOutline size={16} />
                        </button>
                        <span className="w-6 text-center font-bold">{item.quantity}</span>
                        <button
                          onClick={() => handleAdd(item)}
                          className="h-8 w-8 bg-darkGreen text-white rounded-full flex items-center justify-center hover:bg-dark transition-colors"
                        >
                          <IoAddOutline size={16} />
                        </button>
                      </div>
                      <p className="font-bold text-lg w-20 text-right">${(parseFloat(item.price.replace('$', '')) * item.quantity).toFixed(2)}</p>
                      <button onClick={() => removeFromCart(item.id)} className="text-red-400 hover:text-red-600 transition-colors">
                        <IoTrashOutline size={20} />
                      </button>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

              {/* Order Summary */}
              <motion.div
                variants={SlideUp(0.4)}
                initial="hidden"
                animate="show"
                className="bg-white/60 shadow-xl rounded-2xl p-6 h-fit sticky top-24"
              >
                <h3 className="text-2xl font-league font-bold mb-6 border-b-2 border-lightYellow pb-3">Order Summary</h3>
                <div className="space-y-3">
                  {cartItems.map(item => (
                    <div key={item.id} className="flex justify-between text-sm">
                      <span className="truncate flex-1 pr-2">{item.name} x{item.quantity}</span>
                      <span className="font-semibold">${(parseFloat(item.price.replace('$', '')) * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>
                <div className="border-t-2 border-lightYellow mt-4 pt-4">
                  <div className="flex justify-between text-sm text-dark/60">
                    <span>Delivery Fee</span>
                    <span>$2.99</span>
                  </div>
                  <div className="flex justify-between font-bold text-xl mt-3">
                    <span>Total</span>
                    <span className="text-darkGreen">${(totalPrice + 2.99).toFixed(2)}</span>
                  </div>
                </div>

                {/* Proceed Button — Link nahi, button hai */}
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setShowThankYou(true)}
                  className="btn-primary w-full mt-6 text-center text-lg"
                >
                  Proceed to Delivery
                </motion.button>

                <Link to="/menu">
                  <button className="w-full mt-3 text-center text-sm text-dark/60 hover:text-darkGreen transition-colors">
                    + Add More Items
                  </button>
                </Link>
              </motion.div>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default CartPage;