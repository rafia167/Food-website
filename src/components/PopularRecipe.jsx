import React from 'react';
import Food from "../assets/food/food.png";
import Radishkabab from "../assets/food/Radish kabab.png";
import banner from "../assets/food/banner.png";
import { motion } from "framer-motion";
import { SlideUp } from './Hero';
import FoodCard from './FoodCard';

const PopularRecipeData = [
  { id: 'pr1', name: "Yellow Goddess Smoothie", img: Food, price: "$11.99", delay: 0.2 },
  { id: 'pr2', name: "Radish kabab", img: Radishkabab, price: "$10.50", delay: 0.4 },
  { id: 'pr3', name: "Grilled Chicken Platter", img: banner, price: "$13.99", delay: 0.8 },
];

const PopularRecipe = () => {
  return (
    <section>
      <div className="container py-4">

        {/* Heading */}
        <motion.h3
          variants={SlideUp(0.5)}
          initial="hidden"
          whileInView="show"
          className='text-4xl text-center font-league font-semibold uppercase py-8'
        >
          Our Popular Recipes
        </motion.h3>

        {/* Grid */}
       <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6'>

          {PopularRecipeData.map((item, i) => (

            // Fixed width wrapper (THIS FIXES WIDTH ISSUE)
           // <div key={item.id} className="w-full max-w-[300px]">

              <FoodCard
                item={item}
                delay={i * 0.2 + 0.4}
              />

            //</div>

          ))}

        </div>

      </div>
    </section>
  );
};

export default PopularRecipe;