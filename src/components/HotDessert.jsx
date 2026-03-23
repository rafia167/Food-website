import React from 'react';
import Food from "../assets/food/food.png";
import Mangopanecake from "../assets/food/Mango panecake.png";
import creamyAvocado from "../assets/food/creamy Avocado.jpg";
import { motion } from "framer-motion";
import { SlideUp } from './Hero';
import FoodCard from './FoodCard';

const HotDessertData = [
  {
    id: 's1',
    name: "Yellow Goddess Smoothie",
    img: Food,
    price: "$5.99",
    delay: 0.1,
    description: 'A vibrant, refreshing blend of mango, pineapple, and banana, enriched with turmeric and honey. This golden smoothie is packed with antioxidants, vitamins, and natural energy — the perfect healthy start to your day.',
    ingredients: ['Mango', 'Pineapple', 'Banana', 'Turmeric', 'Honey', 'Coconut Milk'],
    calories: '320 kcal', prepTime: '10 min', servings: '1',
    category: 'sweet',
  },
  {
    id: 's7',
    name: "Mango Panecake",
    img: Mangopanecake,
    price: "$4.99",
    delay: 0.4,
    description: 'Light and fluffy pancakes bursting with fresh mango flavor, drizzled with mango coulis and topped with whipped cream. A tropical delight that brings sunshine to every bite.',
    ingredients: ['Fresh Mango', 'Flour', 'Eggs', 'Milk', 'Mango Coulis', 'Whipped Cream'],
    calories: '350 kcal', prepTime: '20 min', servings: '3',
    category: 'sweet',
  },
  {
    id: 's2',
    name: "Creamy Avocado",
    img: creamyAvocado,
    price: "$4.50",
    delay: 0.8,
    description: 'A silky smooth avocado dish topped with fresh cream, herbs, and a drizzle of olive oil. Served chilled, this dish is rich in healthy fats and has a luxuriously creamy texture that melts in your mouth.',
    ingredients: ['Avocado', 'Fresh Cream', 'Olive Oil', 'Herbs', 'Lemon Zest', 'Sea Salt'],
    calories: '280 kcal', prepTime: '15 min', servings: '2',
    category: 'sweet',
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
