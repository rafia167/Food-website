import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { IoCartOutline, IoAddOutline, IoRemoveOutline } from 'react-icons/io5';
import { useCart } from '../context/CartContext';
import { SlideUp } from './Hero';


export const containerVariant = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.05
    }
  }
};

const FoodCard = ({ item, delay }) => {
  const { cartItems, addToCart, updateQuantity } = useCart();
  const cartItem = cartItems.find(i => i.id === item.id);
  const qty = cartItem ? cartItem.quantity : 0;

  return (
    <motion.div
      variants={SlideUp(item.delay)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      className="group bg-white/60 shadow-xl p-4 rounded-2xl hover:scale-105 transition-all duration-300 flex flex-col items-center text-center"
    >
    
      <Link to={`/dish/${item.id}`} className="w-full flex flex-col items-center">
        <div className="relative overflow-hidden rounded-xl mb-3 w-full flex justify-center">
          <img
            src={item.img}
            alt={item.name}
            className="w-24 rounded-full img-shadow group-hover:scale-125 transition-all duration-700 group-hover:rotate-[50deg]"
          />
        </div>
        <h3 className="text-xl font-semibold text-dark">{item.name}</h3>
        <p className="text-xl font-bold text-yellow-500 mb-3">{item.price}</p>
      </Link>

      {/* Cart buttons — not inside Link */}
      {qty === 0 ? (
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => addToCart(item)}
          className="btn-primary flex items-center gap-2 text-sm"
        >
          <IoCartOutline size={18} /> Order Now
        </motion.button>
      ) : (
        <div className="flex items-center gap-3 bg-lightYellow rounded-full px-3 py-1">
          <motion.button
            whileTap={{ scale: 0.8 }}
            onClick={() => updateQuantity(item.id, qty - 1)}
            className="h-7 w-7 bg-dark text-white rounded-full flex items-center justify-center hover:bg-darkGreen transition-colors"
          >
            <IoRemoveOutline size={16} />
          </motion.button>
          <span className="font-bold text-dark w-5 text-center">{qty}</span>
          <motion.button
            whileTap={{ scale: 0.8 }}
            onClick={() => addToCart(item)}
            className="h-7 w-7 bg-darkGreen text-white rounded-full flex items-center justify-center hover:bg-dark transition-colors"
          >
            <IoAddOutline size={16} />
          </motion.button>
        </div>
      )}
    </motion.div>
  );
};

export default FoodCard;