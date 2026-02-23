import React from 'react';
import Food from "../assets/food/food.png";
import Mangopanecake from "../assets/food/Mango panecake.png";
import creamyAvocado from "../assets/food/creamy Avocado.jpg";
import { motion } from "framer-motion";
import { SlideUp } from './Hero';
import FoodCard from './FoodCard';

const HotDessertData = [
  {
    id: 1,
    name: "Yellow Goddess Smoothie",
    img: Food,
    price: "$5.99",
    delay: 0.1, 
  },
   {
    id: 2,
    name: "Mango Panecake",
    img: Mangopanecake,
    price: "$5.00",
    delay: 0.4, 
  },
   {
    id: 3,
    name: "Creamy Avocado",
    img: creamyAvocado,
    price: "$5.99",
    delay: 0.8, 
  },

];

const HotDessert = () => {
  return (
    <section>
      <div className='container py-12'>
        <motion.h3
          variants={SlideUp(0)}
          initial="hidden"
          whileInView="show"
          className='text-2xl font-semibold text-darkGreen uppercase py-8'
        >
          Hot Desserts
        </motion.h3>
        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6'>
          {HotDessertData.map((item, i) => (
            <FoodCard key={item.id} item={item} delay={i * 0.2 + 0.3} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default HotDessert;
